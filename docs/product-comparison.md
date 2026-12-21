# 產品比較（2026-12-21 核實）

> 事實與推論分開標示。價格為公開起始價，以官網為準，採購前必須再核實。
> 本項目借鑑模式，不抄任何商業 MDM 品牌、畫面或文案。

## 商業 MDM（事實）

| 產品 | 定位 | 公開起始價（2026-12-21） | 強項 | 缺口（推論） |
|---|---|---|---|---|
| Jamf | Apple 專長 | Jamf for Mobile 約 US$5.75/裝置/月；Jamf Now US$4 起 | Apple 深度、教育市場成熟 | Android 支援弱；價格偏高 |
| Microsoft Intune | 跨平台 | Plan 1 US$8/用戶/月，常包喺 M365 | 與 M365 生態整合、BYOD | 設定複雜；小機構學習成本高 |
| Mosyle | Apple 平價 | 30 台免費；Premium US$1/裝置/月 | 學校平價、Apple 專注 | Android 不支援 |
| Hexnode | 跨平台 | US$2.20/裝置/月起 | 跨平台、kiosk | 進階功能要高階計劃 |
| Scalefusion | Android/kiosk 強 | US$2 起 | Android、kiosk、零售場景 | Apple 深度一般 |
| ManageEngine MDM | 跨平台 | 25 台免費 | 免費額度、功能齊 | 介面較傳統 |

來源（2026-12-21 查閱）：
- Jamf 定價：https://www.jamf.com/pricing/
- Microsoft Intune 定價：https://www.microsoft.com/en-us/security/business/microsoft-intune-pricing
- Mosyle 定價：https://mosyle.com/pricing
- Hexnode 定價：https://www.hexnode.com/pricing/
- Scalefusion 定價：https://scalefusion.com/pricing
- ManageEngine：https://www.manageengine.com/mobile-device-management/

## 開源引擎（事實）

| 項目 | 授權 | 範圍 | 備註 |
|---|---|---|---|
| Fleet (fleetdm) | MIT core（open-core） | 跨平台裝置管理 | 進階功能屬商業版；偏端點可視性 |
| NanoMDM | MIT | Apple MDM protocol core | 冇完整管理台，要自己建上層 |
| Headwind MDM | Apache-2.0（community） | Android only | 無 Google Play／封閉網絡後備 |

來源（2026-12-21 查閱）：
- Fleet：https://github.com/fleetdm/fleet
- NanoMDM：https://github.com/micromdm/nanomdm
- Headwind：https://github.com/h-mdm/hmdm-server

## 我哋定位（推論）

- **強項**：原創統一管理台（繁/簡/英三語、一般+進階雙模式、無障礙大字）、
  四場景範本包（學校/公司/NGO教會/SaaS）、多租戶+RBAC、政策/群組/審計層原創；
  下層引擎可插拔（Apple: NanoMDM MIT；Android: Android Management API 首選，
  Headwind 後備），唔綁死單一供應商；冇廣告、MIT 開源、本地優先私隱。
- **缺口（誠實）**：v0.1 只係本地示範原型，未連真設備；Apple/Google 機構申請、
  APNs 證書、ABM/ASM、Android Enterprise 審批全部未做（見 enrollment-gates.md）；
  真遙距指令、靜默安裝 App、合規回報要 v0.2/v0.3 試點先驗證。
- **價格定位（推論）**：自架開源可近乎零授權費；SaaS 賣俾機構時，
  對比 Mosyle US$1、Hexnode US$2.20/裝置/月，我哋要以香港本地化、三語、
  場景範本同私隱界線取勝，唔係鬥平。
