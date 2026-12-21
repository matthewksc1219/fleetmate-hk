# 智管通 FleetMate HK

Android 與 iPad 統一裝置管理（MDM）本地原型 v0.2.0（示範批）。
支援四類場景：學校/教育、公司、NGO/教會、商業 SaaS（多租戶賣俾機構）。

**免費、冇廣告、MIT 開源，任何人都可以用。**

## 示範模式界線（重要）

- 本原型**未連接任何真設備**，唔可真遙距管理裝置。
- 所有裝置/政策/紀錄係本機示範資料，只存瀏覽器 localStorage，零外部請求。
- 遙距指令（鎖機/遺失模式/清除等）只入本機佇列，**唔會真執行**；
  危險指令有雙重確認（勾選 + 輸入確認字）示範真機版流程。

## 開啟方法

直接用瀏覽器開啟 `index.html` 即可，唔使伺服器、唔使網絡。

功能：儀表板、裝置清單（篩選/搜尋/詳情時間線）、群組、政策範本（考試/課堂/Kiosk/
BYOD/supervised/Wi-Fi/密碼/更新，套用前預覽受影響裝置同衝突）、App 目錄分派、
註冊精靈（ABM/ADE、zero-touch/QR、APNs 證書到期追蹤）、合規檢查、指令佇列、
審計紀錄、CSV/JSON 匯出匯入、四場景範本包切換、多租戶/RBAC 示範。

v0.2.0 示範批新增：Pop-up 提示中心（合併去重、安靜時段、今日不再彈、
低刺激鈴鐺模式）、借機/還機（到期/逾期/損壞回報；QR 只做示範輸入）、
資產保養同標籤列印、排程自動化（考試/課堂/夜間更新/崇拜）、報表中心
（主管一頁紙、合規率、App 授權用量）、四場景工具（Shared iPad/網站過濾/
螢幕時間/家長私隱一頁紙、Wi-Fi/VPN/電郵/證書範本、離職回收、BYOD 私隱
儀表板、崇拜投影、Kiosk 排程、義工交接、租戶開通/配額/支援限時授權）、
真機試點準備清單（SSO/靜默安裝/OS 強制更新/遺失定位/電池健康/備份還原，
逐項標明所需帳戶/證書/後端，未完成）。明示唔做偷睇訊息相片、持續定位、
鍵盤紀錄。
一般模式（大字大掣）+ 進階模式；繁體中文/简体/English 即時切換；
無障礙（鍵盤、螢幕閱讀器、高對比、字體大小、減少動畫）。

## 真機接入前置條件

真管理 iPad/Android 要先完成機構申請，詳見 `docs/enrollment-gates.md`：

- Apple：Apple Business/School Manager、APNs MDM push certificate
  （每年續期要用返同一 Apple Account）、supervised 先有最強限制。
- Android：Android Enterprise 註冊 + Google 審批（2025-11 起必須，
  開發配額 500 台）、Managed Google Play、zero-touch/QR。

架構：原創統一管理台 + 政策/群組/審計層，下層引擎可插拔
（Apple: NanoMDM MIT；Android: Android Management API 首選 / Headwind 後備），
多租戶隔離 + RBAC。見 `docs/architecture.md`。

## 文件

- `docs/product-comparison.md` — 商業/開源 MDM 比較（事實/推論分開，附來源）
- `docs/architecture.md` — 分層、資料模型、API 邊界、安全
- `docs/enrollment-gates.md` — Apple/Google 真實申請清單
- `docs/security-privacy.md` — 分場景私隱界線
- `docs/github-components.md` — GitHub 可用組件、授權同整合邊界
- `docs/roadmap.md` — v0.1 → v1 路線圖同驗收標準

## 名稱

**智管通 FleetMate HK**（Kenny 2026-12-21 定名；商標仍未查冊，正式商業使用前要查）

## 測試

`node tests/run-tests.js`
