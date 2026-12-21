# GitHub 可用組件（2026-12-21 核實）

> 只列整合邊界同授權，**唔直接複製第三方程式碼入原型**。
> 整合前要再核實版本、授權全文同維護狀態；star 數只作參考，唔代表成熟度保證。

## Apple 引擎（可整合）

| 項目 | 授權 | 用途 | 備註 |
|---|---|---|---|
| micromdm/nanomdm | MIT | Apple MDM protocol core（752 stars，2026-12-21 仍更新） | 我哋 Apple 引擎首選；冇完整管理台，上層原創 |
| micromdm/nanohub | MIT | 統一 NanoMDM + NanoCMD + KMFDDM | 新項目，整合前要評估成熟度同 API 穩定性 |
| micromdm/nanodep | MIT | Apple DEP/ADE API（ABM/ASM 裝置指派） | v0.2 ADE 試點用 |
| jessepeterson/kmfddm | MIT | Declarative Device Management (DDM) | 新式宣告式管理，逐步取代傳統 profile |
| micromdm/nanocmd | 見 repo | MDM command workflows | 指令工作流參考/整合，授權整合前核實 |
| jessepeterson/mdmb | 見 repo | 模擬 Apple 裝置測試 MDM | 啱 CI/試點前驗證，唔使真 iPad 先測流程 |

來源：https://github.com/micromdm/nanomdm 、https://github.com/micromdm/nanohub 、
https://github.com/micromdm/nanodep 、https://github.com/jessepeterson/kmfddm 、
https://github.com/micromdm/nanocmd 、https://github.com/jessepeterson/mdmb
（2026-12-21 查閱）

## Android（可整合/後備）

| 項目 | 授權 | 用途 | 備註 |
|---|---|---|---|
| google/android-management-api-samples | Apache-2.0 | Android Management API 官方範例 | 首選路徑嘅官方參考實作 |
| h-mdm/hmdm-server | Apache-2.0 | Headwind MDM 伺服器 | 無 Google Play/封閉網絡後備 |
| h-mdm/hmdm-docker | Apache-2.0 | Headwind Docker 部署 | 後備路徑部署參考 |

來源：https://github.com/google/android-management-api-samples 、
https://github.com/h-mdm/hmdm-server 、https://github.com/h-mdm/hmdm-docker
（2026-12-21 查閱）

## 只參考、唔直接用

| 項目 | 原因 |
|---|---|
| fleetdm/fleet | open-core：`ee/` 目錄屬商業授權，**唔可當全 MIT 用**；只借鑑設計概念 |
| micromdm/micromdm | maintenance mode；新項目用 NanoMDM，舊版只作參考 |

## GitHub 平台功能（啱用）

- **Actions CI**：Node 測試、三尺寸溢出檢查、密鑰掃描（本 repo 已備
  `.github/workflows/ci.yml` 本地檔案，未上載）。
- **Dependabot**：依賴更新提醒（v0.2 後端引入依賴後開啟）。
- **CodeQL**：程式碼保安掃描。
- **Secret scanning / push protection**：阻止誤推密鑰。
- **GHCR**：後端/NanoMDM 容器映像存放（v0.2 起）。
- **Releases**：版本發布（公開與否按 Kenny 批准界線）。
- **OIDC 部署**：CI 免長期密鑰部署到雲端（v0.2 起評估）。
- **Branch protection**：主分支保護、必需檢查通過先合併。

## GitHub 唔可做嘅事（誠實界線）

- **GitHub Pages 只可放示範管理台**（靜態檔），唔可做真 MDM 後端：
  無後端運算、無證書保管、無裝置通訊通道。
- **Actions secrets 唔可放 APNs 私鑰**等長期生產證書；生產證書要用
  專用密鑰管理（HSM/雲端 KMS/加密儲存），CI 只用短期 OIDC 憑證。
- 真 MDM 後端要部署喺有公開 HTTPS、證書保管同審計嘅伺服器環境（v0.2）。
