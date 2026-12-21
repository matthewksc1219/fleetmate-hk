# 架構

## 分層

```
┌─────────────────────────────────────────────┐
│ 原創統一管理台（本 repo v0.1 本地原型）        │
│ 儀表板/裝置/群組/政策/App/註冊/合規/指令/審計 │
├─────────────────────────────────────────────┤
│ 政策・群組・審計層（原創，v0.2 起後端）        │
│ 多租戶隔離、RBAC、政策範本、指令佇列、審計日誌 │
├──────────────────┬──────────────────────────┤
│ Apple 引擎        │ Android 引擎              │
│ NanoMDM (MIT)    │ Android Management API   │
│ + APNs push      │ （首選）/ Headwind (後備)  │
├──────────────────┼──────────────────────────┤
│ iPad / iPhone    │ Android 手機 / 平板       │
│ ABM/ASM ADE      │ zero-touch / QR / BYOD    │
└──────────────────┴──────────────────────────┘
```

管理台唔直接同裝置講 MDM protocol；所有指令經政策層入佇列、
審計、雙重確認（危險指令）後，先交引擎下發。引擎可插拔，
換引擎唔使重寫管理台。

## 多租戶（四場景共用）

Kenny 2026-12-21 拍板：學校/教育、公司、NGO/教會、商業 SaaS 全部支援。
架構由第一日按多租戶設計：

- 每個機構一個租戶（tenant）；裝置、群組、政策、App、審計、證書
  全部帶 `tenant_id`，查詢強制租戶範圍，跨租戶讀寫一律拒絕。
- SaaS 支援視圖：平台支援人員預設只睇租戶層面狀態（配額、證書到期、
  裝置數量）；要入租戶支援視圖必須經租戶授權、限時、全程審計，
  唔可跨租戶睇裝置內容。
- 配額：每租戶裝置上限、註冊速率限制；超額只阻止新增，唔影響現有裝置。
- 證書按租戶分開保管（APNs 每租戶一張，見 enrollment-gates.md）。

## RBAC 角色

| 角色 | 範圍 | 權限 |
|---|---|---|
| 超級管理員 | 平台 | 開通租戶、配額、平台設定；唔睇租戶裝置內容 |
| 機構管理員 | 本租戶 | 全部裝置、政策、帳戶管理 |
| IT 管理員 | 本租戶 | 註冊、政策、App 分派、指令（危險指令雙重確認） |
| 教師/部門主管 | 自己群組 | 鎖屏、課堂模式、睇自己班別/部門狀態 |
| 只讀審計 | 本租戶（唯讀） | 報表、審計紀錄；唔可改設定 |

## 四類場景範本包

- **學校/教育**：班別群組、考試模式、課堂模式、Shared iPad 共用登入、
  supervised 限制、家長可查管理範圍。
- **公司**：部門群組、BYOD 工作設定檔、合規基線（加密/密碼/版本）、
  離職只清工作區。
- **NGO/教會**：義工裝置、投影平板、接待 kiosk、低成本舊機再用、
  義工離隊即回收權限。
- **商業 SaaS**：租戶開通流程、配額、證書到期追蹤、支援視圖授權、
  租戶隔離測試。

## 資料模型（核心實體）

`tenant → (user/role, group, device, policy, app_assignment, command, audit_log, certificate)`

- device：平台、型號、OS、電量、狀態、合規、群組、擁有方式
  （機構/BYOD/共用）、supervised/work-profile、最後連線。
- policy：範本 + 平台能力要求（supervised、Device Owner、work profile）。
- command：目標、類型、佇列狀態、確認紀錄（邊個、幾時、雙重確認）。
- audit_log：不可篡改、連管理員身分同 MFA 事件。

## API 邊界

- 管理台 ↔ 政策層：REST/JSON，全部請求帶租戶上下文同角色檢查。
- 政策層 ↔ Apple 引擎：NanoMDM API（enqueue command、裝置清單回報）；
  APNs 只負責喚醒裝置，指令內容經 MDM channel。
- 政策層 ↔ Android：Android Management API（enterprise、policy、device）；
  Headwind 後備走佢嘅 REST API。兩者政策格式唔同，政策層做轉譯，
  轉譯唔到嘅項目要明示「此平台不支援」，唔可假裝已套用。

## 部署拓撲（v0.2 起，v0.1 只係本地原型）

- 管理台靜態檔 + 後端 API + 資料庫（每租戶邏輯隔離）+ NanoMDM 服務。
- Apple MDM 要求公開 HTTPS 端點（裝置要連到）；Android Management API
  係 Google 雲端服務，我哋後端用 service account 呼叫。
- 備份：資料庫 + 證書 + 審計日誌分開備份；證書遺失影響見 enrollment-gates。

## 安全

- 管理員 MFA 強制、RBAC 最小權限、session 逾時、登入審計。
- 危險指令（鎖機/遺失/清除）雙重確認：勾選理解後果 + 輸入確認字，
  並記錄操作者；清除 BYOD 只清工作區。
- 證書保管：APNs 私鑰只存伺服器 HSM/加密儲存，唔入 repo、唔入前端；
  到期前 60/30/7 日提醒，續期要用返同一 Apple Account。
- 位置追蹤預設關，只遺失模式開啟並喺裝置明示；唔收集個人內容。

## GitHub 組件整合邊界

Apple 引擎用 micromdm/nanomdm（MIT），ADE 用 nanodep（MIT），
DDM 評估 kmfddm（MIT），nanohub（MIT）新項目先評估成熟度；
Android 首選官方 Android Management API（範例 Apache-2.0），
Headwind（Apache-2.0）作封閉網絡後備。fleetdm/fleet 係 open-core
（`ee/` 商業授權），只參考唔直接用。GitHub Pages 只放示範台，
唔做真 MDM 後端；APNs 私鑰唔入 Actions secrets。
詳見 `docs/github-components.md`。
