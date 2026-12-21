# 路線圖

## v0.1 本地原型（本批）
- 統一管理台示範：儀表板、裝置、群組、政策範本、App 目錄、註冊精靈、
  合規、指令佇列（雙重確認）、審計、報表匯出、四場景切換、多租戶/RBAC 示範。
- 三語（繁/簡/英）、一般+進階雙模式、無障礙、零外部請求、冇廣告、MIT。
- **驗收**：Node 測試全過、三尺寸無橫向溢出、截圖目視、密鑰掃描零命中。
- **未驗**：真 iPad/Android、APNs、ABM/ASM、Google 審批、商標。

## v0.2 後端 + NanoMDM 試點（1 部 iPad）
- 前置：機構 ABM/ASM 註冊、APNs 證書、公開 HTTPS 端點、Kenny 批准部署。
- 後端 API + 資料庫（多租戶隔離、RBAC、MFA、審計）、NanoMDM 接入。
- **驗收**：1 部 supervised iPad 經 ADE 自動註冊；政策（Wi-Fi/限制）真套用；
  鎖機指令真執行並有審計；證書到期追蹤生效。
- **未驗**：批量註冊、Shared iPad、App 靜默安裝規模。

## v0.3 Android Management API 試點
- 前置：Android Enterprise 註冊 + Google 審批、Managed Google Play。
- 1 部 Device Owner（kiosk）+ 1 部 BYOD 工作設定檔試點；
  Headwind 後備路徑文件化（無 Play/封閉網絡）。
- **驗收**：QR/zero-touch 註冊、政策下發、合規回報、BYOD 只清工作區實測。
- **未驗**：500 台配額以上申請、多品牌 Android 差異。

## v1 機構版（四場景）
- 學校/公司/NGO教會/SaaS 範本包完整版；租戶開通、配額、支援視圖授權；
  報表、告警（證書到期、裝置失聯）、備份還原演練。
- **驗收**：每場景至少一個真實試點機構回饋；租戶隔離滲透測試；
  私隱界線逐場景核對（學生/BYOD/受助者/租戶）。
- **未驗**：商標正式查冊、SaaS 收費合規、規模負載。
