# 真機接入門檻（誠實清單）

> v0.1 係本地示範原型，**未連接任何真設備，唔可真遙距管理**。
> 以下申請全部未做，唔會喺未經 Kenny/機構批准下自行申請。

## Apple（iPad / iPhone）

| 項目 | 邊個做 | 要點 |
|---|---|---|
| Apple Business Manager / Apple School Manager | 機構本人（要機構資料驗證、D-U-N-S 等） | Automated Device Enrollment 同 App 分派（VPP）嘅前提 |
| APNs MDM push certificate | MDM vendor 簽 CSR，機構經 Apple Push Certificates Portal 取得 | 每年續期；**必須用返同一 Apple Account**；換證/用錯帳戶續期會令全部已註冊裝置要重新註冊 |
| Supervised 模式 | ADE 自動或 Apple Configurator 手動 | 最強限制（禁刪 App、遺失模式、內容過濾）只限 supervised |
| 公開 HTTPS MDM 端點 | 我哋部署（v0.2） | 裝置要經互聯網連到 MDM 伺服器；證書要有效 CA 簽發 |

參考：https://developer.apple.com/documentation/devicemanagement （2026-12-21 查閱）

## Android

| 項目 | 邊個做 | 要點 |
|---|---|---|
| Android Enterprise 註冊 + Google 審批 | 機構/開發者向 Google 申請 | 自 2025-11 起，Android Management API 要註冊 + Google approval 先可註冊裝置；開發配額上限 500 台，之後要再申請 |
| Managed Google Play | 機構帳戶 | App 核准同分派 |
| Zero-touch | 經銷商預載 | 機構購買裝置時由經銷商登記；或用 QR/NFC 手動註冊 |
| 自製 DPC verification | 開發者向 Google 申請 | 喺有 Google Play 嘅裝置用自製 DPC 要 Android Enterprise verification；無 Play/封閉網絡可用 Headwind 後備 |

參考：https://developers.google.com/android/management （2026-12-21 查閱）

## 預計步驟（要 Kenny/機構拍板先開始）

1. 決定試點場景同機構身分（邊個機構名義申請 ABM/ASM、Android Enterprise）。
2. 機構本人完成 ABM/ASM 註冊同身分驗證；我哋提供逐步清單陪做，唔代填機構資料。
3. 取得 APNs 證書（vendor CSR 流程），記錄到期日入管理台追蹤。
4. Google 審批 Android Management API（時間唔由我哋控制，要預留）。
5. v0.2：部署後端 + NanoMDM，1 部 iPad 試點註冊、政策、指令全流程驗證。
6. v0.3：Android 試點（1 部 Device Owner + 1 部 BYOD 工作設定檔）。

## 唔可假裝嘅事

- 未有 APNs 證書同 ABM/ASM，iPad 唔會自動註冊、唔會收到推送指令。
- 未經 Google 審批，Android Management API 唔可註冊真裝置。
- BYOD 永遠只管工作區；supervised 先有最強限制，普通註冊做唔到。
