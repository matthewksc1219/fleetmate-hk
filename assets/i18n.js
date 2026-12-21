/* FleetMate HK i18n — single string system for UI + dynamic content */
(function (root) {
  "use strict";
  var STRINGS = {
    "zh-Hant": {
      appName: "智管通 FleetMate HK", appTagline: "Android 與 iPad 統一裝置管理（本地原型）",
      demoBanner: "示範模式：未連接真設備，指令只入本機佇列，唔會真執行",
      demoBannerSub: "所有裝置、政策同紀錄均為本機示範資料；真機接入要先完成 Apple／Google 申請（見註冊精靈）。",
      nav_dashboard: "儀表板", nav_devices: "裝置", nav_groups: "群組", nav_policies: "政策",
      nav_apps: "App 目錄", nav_enroll: "註冊精靈", nav_compliance: "合規檢查",
      nav_commands: "指令佇列", nav_audit: "審計紀錄", nav_reports: "報表與設定",
      mode_general: "一般模式", mode_advanced: "進階模式",
      mode_general_hint: "大字大掣、少步驟，只顯示常用功能",
      mode_advanced_hint: "顯示全部專業功能：政策細節、合規、審計、匯出",
      lang_label: "語言", version_label: "版本",
      stat_total: "裝置總數", stat_online: "在線", stat_compliant: "合規", stat_attention: "需要留意",
      dash_title: "今日概覽", dash_attention_title: "需要跟進",
      dash_attention_none: "暫時冇需要即時跟進嘅裝置。",
      dash_by_platform: "按平台分佈", dash_by_group: "按群組分佈",
      dash_quick: "常用操作", quick_devices: "睇全部裝置", quick_enroll: "新增裝置（註冊精靈）",
      quick_compliance: "做合規檢查", quick_reports: "匯出報表",
      devices_title: "裝置清單", search_placeholder: "搜尋裝置名、型號、群組…",
      filter_all: "全部平台", filter_android: "Android", filter_ipad: "iPad", filter_iphone: "iPhone",
      col_device: "裝置", col_platform: "平台", col_os: "系統版本", col_battery: "電量",
      col_status: "狀態", col_compliance: "合規", col_group: "群組", col_last_seen: "最後連線",
      col_owner: "使用方式", col_actions: "操作",
      status_online: "在線", status_offline: "離線", status_lost: "遺失模式（示範）",
      compliance_ok: "合規", compliance_warn: "留意", compliance_fail: "不合規",
      owner_org: "機構擁有", owner_byod: "BYOD（只管工作區）", owner_shared: "共用裝置",
      supervised_yes: "已監督 (Supervised)", supervised_no: "未監督", managed_profile: "工作設定檔",
      battery_unit: "%", last_seen_just: "剛剛", last_seen_min: "{n} 分鐘前",
      last_seen_hour: "{n} 小時前", last_seen_day: "{n} 日前",
      no_results: "搵唔到符合條件嘅裝置。",
      cmd_lock: "鎖機", cmd_lost: "遺失模式", cmd_wipe: "清除資料", cmd_message: "顯示訊息",
      cmd_locate_note: "位置追蹤預設關閉，只喺遺失模式先開啟，並會喺裝置上明示。",
      groups_title: "群組", groups_hint: "按班別、部門或分店分組，政策同 App 以群組為單位派送。",
      group_devices: "{n} 部裝置", group_policy: "套用政策",
      grp_class_1a: "1A 班 iPad 車", grp_class_3b: "3B 班平板", grp_teachers: "教師 BYOD",
      grp_office: "辦公室手機", grp_branch_tst: "尖沙咀分店 Kiosk", grp_church_media: "教會影音組",
      grp_class_1a_desc: "課室共用 iPad，課堂模式＋考試模式切換",
      grp_class_3b_desc: "學生平板，課堂模式，限制安裝",
      grp_teachers_desc: "教師個人手機，只管理學校工作設定檔",
      grp_office_desc: "公司手機，密碼＋Wi-Fi＋更新政策",
      grp_branch_tst_desc: "分店展示機，Kiosk 單一 App",
      grp_church_media_desc: "崇拜投影與直播用平板",
      policies_title: "政策範本", policies_hint: "範本只係示範內容；真機套用前要按平台能力逐項核實（supervised／工作設定檔限制不同）。",
      policy_apply: "套用到群組", policy_applied: "已記錄套用（示範，未真派送）",
      policy_platform: "適用平台", policy_requires: "前置條件",
      pol_exam: "學校考試模式", pol_exam_desc: "鎖定單一考試 App、關閉通知同截圖、考試後自動解除",
      pol_classroom: "課堂模式", pol_classroom_desc: "只開指定學習 App、封鎖遊戲同社交、老師可即時鎖屏",
      pol_kiosk: "Kiosk 單一 App", pol_kiosk_desc: "全屏單一 App、唔可以退出、開機自動啟動",
      pol_byod: "BYOD 工作設定檔", pol_byod_desc: "只管理工作區 App 與資料，唔睇私人相片訊息，可只清除工作區",
      pol_supervised: "Supervised iPad 限制", pol_supervised_desc: "禁止刪除 App、禁止改帳戶、內容過濾、遺失模式（需 supervised）",
      pol_wifi: "Wi-Fi 政策", pol_wifi_desc: "自動連接機構 Wi-Fi，證書驗證，唔顯示密碼",
      pol_password: "密碼政策", pol_password_desc: "最少 6 位、定期更換、多次失敗鎖定",
      pol_update: "系統更新政策", pol_update_desc: "延遲大版本更新至假期、保安更新 14 日內安裝",
      req_supervised: "需要 supervised iPad", req_work_profile: "需要 Android 工作設定檔",
      req_device_owner: "需要 Device Owner／機構擁有", req_none: "一般註冊即可",
      req_apple_mdm: "需要 Apple MDM 註冊", req_android_mgmt: "需要 Android Enterprise 註冊",
      apps_title: "App 目錄與分派", apps_hint: "示範目錄；真分派要經 Apple Business／School Manager 或 Managed Google Play 授權。",
      app_assign: "分派", app_assigned: "已記錄分派（示範）", app_version: "版本 {v}",
      app_cat_learn: "學習", app_cat_office: "辦公", app_cat_media: "影音", app_cat_util: "工具",
      enroll_title: "註冊精靈", enroll_hint: "以下係真機接入嘅真實步驟；本原型唔會申請任何帳戶或證書。",
      enroll_apple: "Apple（iPad／iPhone）", enroll_android: "Android",
      step: "步驟 {n}",
      ap_step1: "機構以 Apple Business Manager／Apple School Manager 註冊（要機構資料驗證）",
      ap_step2: "取得 APNs MDM push certificate：vendor-signed CSR 經 Apple Push Certificates Portal 簽發，每年續期、要用返同一 Apple Account",
      ap_step3: "喺 ABM／ASM 將裝置指派到 MDM 伺服器，開 Automated Device Enrollment",
      ap_step4: "iPad 開機連 Wi-Fi，自動註冊並套用政策；要最強限制需 supervised（ADE 或 Apple Configurator）",
      ap_step5: "經 ABM／ASM 購買／分派 App 授權（VPP），靜默安裝到裝置",
      an_step1: "機構註冊 Android Enterprise，並經 Google 審批使用 Android Management API（2025-11 起必須；開發配額上限 500 台）",
      an_step2: "設定 Managed Google Play，核准要分派嘅 App",
      an_step3: "裝置用 zero-touch（經銷商預載）或 QR code／NFC 註冊做 Device Owner，或個人機加工作設定檔",
      an_step4: "政策經 Android Management API 下發；自製 DPC 喺有 Google Play 嘅裝置要 Android Enterprise verification",
      an_step5: "合規檢查：Play Protect、系統版本、加密狀態回報到管理台",
      cert_title: "APNs 證書到期追蹤（本機記錄）",
      cert_hint: "換證或用錯 Apple Account 續期，會令已註冊裝置要重新註冊。請記錄到期日並提早續期。",
      cert_expiry: "證書到期日", cert_save: "儲存到期日", cert_days: "仲有 {n} 日到期",
      cert_expired: "已到期 {n} 日！裝置將收唔到推送指令。",
      cert_none: "未記錄到期日。", cert_saved: "已儲存（只存本機）",
      compliance_title: "合規檢查", compliance_run: "重新檢查（示範資料）",
      compliance_hint: "按示範資料即時計算；真機版會用裝置回報嘅加密、版本、越獄／root、密碼狀態。",
      rule_encryption: "裝置加密已開啟", rule_os_recent: "系統版本唔舊過兩個大版本",
      rule_password: "已設定密碼／生物辨識", rule_seen_recent: "7 日內有連線",
      rule_battery: "電量唔低過 20%（上堂／開工前提示）",
      pass: "通過", fail: "未通過",
      commands_title: "遙距指令佇列", commands_hint: "危險指令要雙重確認。所有指令只入本機佇列，唔會真執行。",
      queue_empty: "佇列暫時冇指令。喺裝置清單撳操作即可加入（示範）。",
      col_command: "指令", col_target: "目標裝置", col_queued_at: "加入時間", col_queue_status: "佇列狀態",
      queue_status_queued: "已排隊（示範，未執行）", queue_clear: "清空佇列",
      danger_title: "危險操作確認", danger_body: "你即將把「{cmd}」加入「{device}」嘅指令佇列。示範模式唔會真執行，但真機版會即時生效，請確認目標正確。",
      danger_ack: "我明白呢個操作嘅後果，並已核對目標裝置",
      danger_type_label: "請輸入確認字「{word}」", danger_confirm_word: "確認",
      danger_cancel: "取消", danger_confirm: "加入佇列",
      danger_err_ack: "請先勾選確認方格。", danger_err_type: "確認字唔正確，請照上面輸入。",
      queued_ok: "指令已加入本機佇列（示範，未真執行）",
      audit_title: "審計紀錄", audit_hint: "本機記錄所有操作；真機版要寫入不可篡改嘅伺服器審計日誌，連管理員身分同 MFA。",
      audit_empty: "暫時冇紀錄。", col_time: "時間", col_actor: "操作者", col_action: "動作", col_detail: "詳情",
      actor_admin: "管理員（示範）",
      act_queue_command: "加入指令佇列", act_apply_policy: "套用政策範本", act_assign_app: "分派 App",
      act_export: "匯出資料", act_import: "匯入資料", act_cert_save: "記錄證書到期日",
      act_clear_queue: "清空指令佇列", act_compliance_run: "執行合規檢查",
      reports_title: "報表與設定", export_csv: "匯出裝置 CSV", export_json: "匯出全部 JSON",
      import_json: "匯入 JSON", import_hint: "匯入會取代本機示範資料（指令佇列與審計除外可揀）。檔案只喺本機處理，唔上傳。",
      import_ok: "匯入完成。", import_err: "匯入失敗：檔案格式唔正確。",
      reset_demo: "還原示範資料", reset_ok: "已還原示範資料。",
      settings_title: "無障礙與私隱設定",
      set_font: "字體大小", font_normal: "標準", font_large: "大", font_xlarge: "特大",
      set_contrast: "高對比", set_motion: "減少動畫", set_location: "位置追蹤",
      set_location_hint: "預設關閉。只喺遺失模式先開啟，並喺裝置上明示；唔收集私人內容，BYOD 只管工作區。",
      on: "開", off: "關",
      privacy_note: "私隱原則：唔收集相片、訊息、瀏覽紀錄等個人內容；BYOD 只管理及清除工作區；所有示範資料只存呢部裝置嘅瀏覽器。",
      footer_note: "免費、冇廣告、MIT 開源。商標仍未查冊。真機管理要先完成 Apple／Google 機構申請。",
      scenario_label: "場景範本包", scenario_all: "全部場景",
      sc_school: "學校／教育", sc_company: "公司", sc_ngo: "NGO／教會", sc_saas: "商業 SaaS（賣俾機構）",
      sc_school_desc: "班別群組、考試模式、課堂模式、Shared iPad 共用登入",
      sc_company_desc: "部門群組、BYOD 工作設定檔、合規基線、離職只清工作區",
      sc_ngo_desc: "義工裝置、投影平板、接待 Kiosk、低成本舊機再用",
      sc_saas_desc: "多租戶開通、裝置配額、證書到期追蹤、支援視圖（唔可跨租戶睇裝置內容）",
      tenant_title: "多租戶與角色（RBAC）示範",
      tenant_hint: "每個機構一個租戶，資料完全隔離；超級管理員只睇租戶層面狀態，唔可跨租戶睇裝置內容。",
      tenant_demo: "示範租戶", tenant_quota: "裝置配額", tenant_used: "已用 {n} / {q} 部",
      role_super: "超級管理員", role_super_desc: "開通租戶、配額、平台設定；唔睇租戶裝置內容",
      role_org_admin: "機構管理員", role_org_admin_desc: "本租戶全部裝置、政策、帳戶管理",
      role_it: "IT 管理員", role_it_desc: "註冊、政策、App 分派、指令（危險指令雙重確認）",
      role_teacher: "教師／部門主管", role_teacher_desc: "只管自己班別／部門群組：鎖屏、課堂模式、睇狀態",
      role_auditor: "只讀審計", role_auditor_desc: "只睇報表同審計紀錄，唔可改任何設定",
      privacy_school: "學生私隱：唔追蹤位置、唔睇私人內容，家長可查管理範圍",
      privacy_company: "員工 BYOD：只管工作區，私人相片訊息唔收集，離職只清工作區",
      privacy_ngo: "受助者／義工：裝置唔記錄受助者個人資料，義工離隊即回收權限",
      privacy_saas: "SaaS 租戶：租戶間完全隔離，支援人員要租戶授權先可入支援視圖並留審計",
      skip_to_content: "跳到主要內容", main_nav_label: "主要功能",
      select_group_label: "選擇群組", close_label: "關閉"
    },
    "zh-Hans": {
      appName: "智管通 FleetMate HK", appTagline: "Android 与 iPad 统一装置管理（本地原型）",
      demoBanner: "示范模式：未连接真设备，指令只入本机队列，不会真执行",
      demoBannerSub: "所有装置、政策与纪录均为本机示范资料；真机接入要先完成 Apple／Google 申请（见注册精灵）。",
      nav_dashboard: "仪表板", nav_devices: "装置", nav_groups: "群组", nav_policies: "政策",
      nav_apps: "App 目录", nav_enroll: "注册精灵", nav_compliance: "合规检查",
      nav_commands: "指令队列", nav_audit: "审计纪录", nav_reports: "报表与设定",
      mode_general: "一般模式", mode_advanced: "进阶模式",
      mode_general_hint: "大字大按钮、少步骤，只显示常用功能",
      mode_advanced_hint: "显示全部专业功能：政策细节、合规、审计、汇出",
      lang_label: "语言", version_label: "版本",
      stat_total: "装置总数", stat_online: "在线", stat_compliant: "合规", stat_attention: "需要留意",
      dash_title: "今日概览", dash_attention_title: "需要跟进",
      dash_attention_none: "暂时没有需要即时跟进的装置。",
      dash_by_platform: "按平台分布", dash_by_group: "按群组分布",
      dash_quick: "常用操作", quick_devices: "看全部装置", quick_enroll: "新增装置（注册精灵）",
      quick_compliance: "做合规检查", quick_reports: "汇出报表",
      devices_title: "装置清单", search_placeholder: "搜寻装置名、型号、群组…",
      filter_all: "全部平台", filter_android: "Android", filter_ipad: "iPad", filter_iphone: "iPhone",
      col_device: "装置", col_platform: "平台", col_os: "系统版本", col_battery: "电量",
      col_status: "状态", col_compliance: "合规", col_group: "群组", col_last_seen: "最后连线",
      col_owner: "使用方式", col_actions: "操作",
      status_online: "在线", status_offline: "离线", status_lost: "遗失模式（示范）",
      compliance_ok: "合规", compliance_warn: "留意", compliance_fail: "不合规",
      owner_org: "机构拥有", owner_byod: "BYOD（只管工作区）", owner_shared: "共用装置",
      supervised_yes: "已监督 (Supervised)", supervised_no: "未监督", managed_profile: "工作设定档",
      battery_unit: "%", last_seen_just: "刚刚", last_seen_min: "{n} 分钟前",
      last_seen_hour: "{n} 小时前", last_seen_day: "{n} 日前",
      no_results: "找不到符合条件的装置。",
      cmd_lock: "锁机", cmd_lost: "遗失模式", cmd_wipe: "清除资料", cmd_message: "显示讯息",
      cmd_locate_note: "位置追踪预设关闭，只在遗失模式才开启，并会在装置上明示。",
      groups_title: "群组", groups_hint: "按班别、部门或分店分组，政策与 App 以群组为单位派送。",
      group_devices: "{n} 部装置", group_policy: "套用政策",
      grp_class_1a: "1A 班 iPad 车", grp_class_3b: "3B 班平板", grp_teachers: "教师 BYOD",
      grp_office: "办公室手机", grp_branch_tst: "尖沙咀分店 Kiosk", grp_church_media: "教会影音组",
      grp_class_1a_desc: "课室共用 iPad，课堂模式与考试模式切换",
      grp_class_3b_desc: "学生平板，课堂模式，限制安装",
      grp_teachers_desc: "教师个人手机，只管理学校工作设定档",
      grp_office_desc: "公司手机，密码＋Wi-Fi＋更新政策",
      grp_branch_tst_desc: "分店展示机，Kiosk 单一 App",
      grp_church_media_desc: "崇拜投影与直播用平板",
      policies_title: "政策范本", policies_hint: "范本只是示范内容；真机套用前要按平台能力逐项核实（supervised／工作设定档限制不同）。",
      policy_apply: "套用到群组", policy_applied: "已记录套用（示范，未真派送）",
      policy_platform: "适用平台", policy_requires: "前置条件",
      pol_exam: "学校考试模式", pol_exam_desc: "锁定单一考试 App、关闭通知与截图、考试后自动解除",
      pol_classroom: "课堂模式", pol_classroom_desc: "只开指定学习 App、封锁游戏与社交、老师可即时锁屏",
      pol_kiosk: "Kiosk 单一 App", pol_kiosk_desc: "全屏单一 App、不可退出、开机自动启动",
      pol_byod: "BYOD 工作设定档", pol_byod_desc: "只管理工作区 App 与资料，不看私人相片讯息，可只清除工作区",
      pol_supervised: "Supervised iPad 限制", pol_supervised_desc: "禁止删除 App、禁止改帐户、内容过滤、遗失模式（需 supervised）",
      pol_wifi: "Wi-Fi 政策", pol_wifi_desc: "自动连接机构 Wi-Fi，证书验证，不显示密码",
      pol_password: "密码政策", pol_password_desc: "最少 6 位、定期更换、多次失败锁定",
      pol_update: "系统更新政策", pol_update_desc: "延迟大版本更新至假期、保安更新 14 日内安装",
      req_supervised: "需要 supervised iPad", req_work_profile: "需要 Android 工作设定档",
      req_device_owner: "需要 Device Owner／机构拥有", req_none: "一般注册即可",
      req_apple_mdm: "需要 Apple MDM 注册", req_android_mgmt: "需要 Android Enterprise 注册",
      apps_title: "App 目录与分派", apps_hint: "示范目录；真分派要经 Apple Business／School Manager 或 Managed Google Play 授权。",
      app_assign: "分派", app_assigned: "已记录分派（示范）", app_version: "版本 {v}",
      app_cat_learn: "学习", app_cat_office: "办公", app_cat_media: "影音", app_cat_util: "工具",
      enroll_title: "注册精灵", enroll_hint: "以下是真机接入的真实步骤；本原型不会申请任何帐户或证书。",
      enroll_apple: "Apple（iPad／iPhone）", enroll_android: "Android",
      step: "步骤 {n}",
      ap_step1: "机构以 Apple Business Manager／Apple School Manager 注册（要机构资料验证）",
      ap_step2: "取得 APNs MDM push certificate：vendor-signed CSR 经 Apple Push Certificates Portal 签发，每年续期、要用回同一 Apple Account",
      ap_step3: "在 ABM／ASM 将装置指派到 MDM 服务器，开 Automated Device Enrollment",
      ap_step4: "iPad 开机连 Wi-Fi，自动注册并套用政策；要最强限制需 supervised（ADE 或 Apple Configurator）",
      ap_step5: "经 ABM／ASM 购买／分派 App 授权（VPP），静默安装到装置",
      an_step1: "机构注册 Android Enterprise，并经 Google 审批使用 Android Management API（2025-11 起必须；开发配额上限 500 台）",
      an_step2: "设定 Managed Google Play，核准要分派的 App",
      an_step3: "装置用 zero-touch（经销商预载）或 QR code／NFC 注册做 Device Owner，或个人机加工作设定档",
      an_step4: "政策经 Android Management API 下发；自制 DPC 在有 Google Play 的装置要 Android Enterprise verification",
      an_step5: "合规检查：Play Protect、系统版本、加密状态回报到管理台",
      cert_title: "APNs 证书到期追踪（本机记录）",
      cert_hint: "换证或用错 Apple Account 续期，会令已注册装置要重新注册。请记录到期日并提早续期。",
      cert_expiry: "证书到期日", cert_save: "储存到期日", cert_days: "还有 {n} 日到期",
      cert_expired: "已到期 {n} 日！装置将收不到推送指令。",
      cert_none: "未记录到期日。", cert_saved: "已储存（只存本机）",
      compliance_title: "合规检查", compliance_run: "重新检查（示范资料）",
      compliance_hint: "按示范资料即时计算；真机版会用装置回报的加密、版本、越狱／root、密码状态。",
      rule_encryption: "装置加密已开启", rule_os_recent: "系统版本不旧过两个大版本",
      rule_password: "已设定密码／生物辨识", rule_seen_recent: "7 日内有连线",
      rule_battery: "电量不低过 20%（上课／开工前提示）",
      pass: "通过", fail: "未通过",
      commands_title: "遥距指令队列", commands_hint: "危险指令要双重确认。所有指令只入本机队列，不会真执行。",
      queue_empty: "队列暂时没有指令。在装置清单按操作即可加入（示范）。",
      col_command: "指令", col_target: "目标装置", col_queued_at: "加入时间", col_queue_status: "队列状态",
      queue_status_queued: "已排队（示范，未执行）", queue_clear: "清空队列",
      danger_title: "危险操作确认", danger_body: "你即将把「{cmd}」加入「{device}」的指令队列。示范模式不会真执行，但真机版会即时生效，请确认目标正确。",
      danger_ack: "我明白这个操作的后果，并已核对目标装置",
      danger_type_label: "请输入确认字「{word}」", danger_confirm_word: "确认",
      danger_cancel: "取消", danger_confirm: "加入队列",
      danger_err_ack: "请先勾选确认方格。", danger_err_type: "确认字不正确，请照上面输入。",
      queued_ok: "指令已加入本机队列（示范，未真执行）",
      audit_title: "审计纪录", audit_hint: "本机记录所有操作；真机版要写入不可篡改的服务器审计日志，连管理员身分与 MFA。",
      audit_empty: "暂时没有纪录。", col_time: "时间", col_actor: "操作者", col_action: "动作", col_detail: "详情",
      actor_admin: "管理员（示范）",
      act_queue_command: "加入指令队列", act_apply_policy: "套用政策范本", act_assign_app: "分派 App",
      act_export: "汇出资料", act_import: "汇入资料", act_cert_save: "记录证书到期日",
      act_clear_queue: "清空指令队列", act_compliance_run: "执行合规检查",
      reports_title: "报表与设定", export_csv: "汇出装置 CSV", export_json: "汇出全部 JSON",
      import_json: "汇入 JSON", import_hint: "汇入会取代本机示范资料。档案只在本机处理，不上传。",
      import_ok: "汇入完成。", import_err: "汇入失败：档案格式不正确。",
      reset_demo: "还原示范资料", reset_ok: "已还原示范资料。",
      settings_title: "无障碍与私隐设定",
      set_font: "字体大小", font_normal: "标准", font_large: "大", font_xlarge: "特大",
      set_contrast: "高对比", set_motion: "减少动画", set_location: "位置追踪",
      set_location_hint: "预设关闭。只在遗失模式才开启，并在装置上明示；不收集私人内容，BYOD 只管工作区。",
      on: "开", off: "关",
      privacy_note: "私隐原则：不收集相片、讯息、浏览纪录等个人内容；BYOD 只管理及清除工作区；所有示范资料只存这部装置的浏览器。",
      footer_note: "免费、无广告、MIT 开源。商标仍未查册。真机管理要先完成 Apple／Google 机构申请。",
      scenario_label: "场景范本包", scenario_all: "全部场景",
      sc_school: "学校／教育", sc_company: "公司", sc_ngo: "NGO／教会", sc_saas: "商业 SaaS（卖给机构）",
      sc_school_desc: "班别群组、考试模式、课堂模式、Shared iPad 共用登入",
      sc_company_desc: "部门群组、BYOD 工作设定档、合规基线、离职只清工作区",
      sc_ngo_desc: "义工装置、投影平板、接待 Kiosk、低成本旧机再用",
      sc_saas_desc: "多租户开通、装置配额、证书到期追踪、支援视图（不可跨租户看装置内容）",
      tenant_title: "多租户与角色（RBAC）示范",
      tenant_hint: "每个机构一个租户，资料完全隔离；超级管理员只看租户层面状态，不可跨租户看装置内容。",
      tenant_demo: "示范租户", tenant_quota: "装置配额", tenant_used: "已用 {n} / {q} 部",
      role_super: "超级管理员", role_super_desc: "开通租户、配额、平台设定；不看租户装置内容",
      role_org_admin: "机构管理员", role_org_admin_desc: "本租户全部装置、政策、帐户管理",
      role_it: "IT 管理员", role_it_desc: "注册、政策、App 分派、指令（危险指令双重确认）",
      role_teacher: "教师／部门主管", role_teacher_desc: "只管自己班别／部门群组：锁屏、课堂模式、看状态",
      role_auditor: "只读审计", role_auditor_desc: "只看报表与审计纪录，不可改任何设定",
      privacy_school: "学生私隐：不追踪位置、不看私人内容，家长可查管理范围",
      privacy_company: "员工 BYOD：只管工作区，私人相片讯息不收集，离职只清工作区",
      privacy_ngo: "受助者／义工：装置不记录受助者个人资料，义工离队即回收权限",
      privacy_saas: "SaaS 租户：租户间完全隔离，支援人员要租户授权才可入支援视图并留审计",
      skip_to_content: "跳到主要内容", main_nav_label: "主要功能",
      select_group_label: "选择群组", close_label: "关闭"
    },
    "en": {
      appName: "FleetMate HK", appTagline: "Unified Android & iPad device management (local prototype)",
      demoBanner: "Demo mode: no real devices connected — commands only enter the local queue and are never executed",
      demoBannerSub: "All devices, policies and records are local demo data. Real-device enrolment requires Apple/Google applications first (see Enrolment Wizard).",
      nav_dashboard: "Dashboard", nav_devices: "Devices", nav_groups: "Groups", nav_policies: "Policies",
      nav_apps: "App Catalogue", nav_enroll: "Enrolment Wizard", nav_compliance: "Compliance",
      nav_commands: "Command Queue", nav_audit: "Audit Log", nav_reports: "Reports & Settings",
      mode_general: "General mode", mode_advanced: "Advanced mode",
      mode_general_hint: "Large text and buttons, fewer steps, common features only",
      mode_advanced_hint: "All professional features: policy details, compliance, audit, export",
      lang_label: "Language", version_label: "Version",
      stat_total: "Total devices", stat_online: "Online", stat_compliant: "Compliant", stat_attention: "Needs attention",
      dash_title: "Today at a glance", dash_attention_title: "Needs follow-up",
      dash_attention_none: "No devices need immediate follow-up.",
      dash_by_platform: "By platform", dash_by_group: "By group",
      dash_quick: "Quick actions", quick_devices: "View all devices", quick_enroll: "Add a device (wizard)",
      quick_compliance: "Run compliance check", quick_reports: "Export reports",
      devices_title: "Device list", search_placeholder: "Search device name, model, group…",
      filter_all: "All platforms", filter_android: "Android", filter_ipad: "iPad", filter_iphone: "iPhone",
      col_device: "Device", col_platform: "Platform", col_os: "OS version", col_battery: "Battery",
      col_status: "Status", col_compliance: "Compliance", col_group: "Group", col_last_seen: "Last seen",
      col_owner: "Ownership", col_actions: "Actions",
      status_online: "Online", status_offline: "Offline", status_lost: "Lost mode (demo)",
      compliance_ok: "Compliant", compliance_warn: "Attention", compliance_fail: "Non-compliant",
      owner_org: "Organisation-owned", owner_byod: "BYOD (work profile only)", owner_shared: "Shared device",
      supervised_yes: "Supervised", supervised_no: "Not supervised", managed_profile: "Work profile",
      battery_unit: "%", last_seen_just: "Just now", last_seen_min: "{n} min ago",
      last_seen_hour: "{n} hr ago", last_seen_day: "{n} days ago",
      no_results: "No devices match your filters.",
      cmd_lock: "Lock", cmd_lost: "Lost mode", cmd_wipe: "Wipe data", cmd_message: "Show message",
      cmd_locate_note: "Location tracking is off by default and only turns on in Lost Mode, shown clearly on the device.",
      groups_title: "Groups", groups_hint: "Group by class, department or branch; policies and apps are delivered per group.",
      group_devices: "{n} devices", group_policy: "Applied policy",
      grp_class_1a: "Class 1A iPad cart", grp_class_3b: "Class 3B tablets", grp_teachers: "Teacher BYOD",
      grp_office: "Office phones", grp_branch_tst: "TST branch kiosk", grp_church_media: "Church media team",
      grp_class_1a_desc: "Shared classroom iPads; classroom/exam mode switching",
      grp_class_3b_desc: "Student tablets; classroom mode, install restrictions",
      grp_teachers_desc: "Teachers' personal phones; school work profile only",
      grp_office_desc: "Company phones; password + Wi-Fi + update policy",
      grp_branch_tst_desc: "Branch display devices; single-app kiosk",
      grp_church_media_desc: "Tablets for worship projection and streaming",
      policies_title: "Policy templates", policies_hint: "Templates are demo content. Before real use, verify each item against platform capability (supervised vs work-profile limits differ).",
      policy_apply: "Apply to group", policy_applied: "Application recorded (demo, not delivered)",
      policy_platform: "Platforms", policy_requires: "Requirement",
      pol_exam: "School exam mode", pol_exam_desc: "Lock to one exam app, block notifications and screenshots, auto-release after the exam",
      pol_classroom: "Classroom mode", pol_classroom_desc: "Only approved learning apps, block games and social, teacher can lock screens instantly",
      pol_kiosk: "Kiosk single app", pol_kiosk_desc: "Full-screen single app, cannot exit, auto-launch on boot",
      pol_byod: "BYOD work profile", pol_byod_desc: "Manage only work apps and data, never personal photos/messages; wipe work profile only",
      pol_supervised: "Supervised iPad restrictions", pol_supervised_desc: "Block app deletion and account changes, content filtering, Lost Mode (requires supervised)",
      pol_wifi: "Wi-Fi policy", pol_wifi_desc: "Auto-join organisation Wi-Fi with certificate auth; password never shown",
      pol_password: "Password policy", pol_password_desc: "Minimum 6 characters, periodic change, lock after repeated failures",
      pol_update: "OS update policy", pol_update_desc: "Defer major updates to holidays; security updates within 14 days",
      req_supervised: "Requires supervised iPad", req_work_profile: "Requires Android work profile",
      req_device_owner: "Requires Device Owner / organisation-owned", req_none: "Standard enrolment",
      req_apple_mdm: "Requires Apple MDM enrolment", req_android_mgmt: "Requires Android Enterprise enrolment",
      apps_title: "App catalogue & assignment", apps_hint: "Demo catalogue. Real assignment needs Apple Business/School Manager or Managed Google Play licensing.",
      app_assign: "Assign", app_assigned: "Assignment recorded (demo)", app_version: "Version {v}",
      app_cat_learn: "Learning", app_cat_office: "Office", app_cat_media: "Media", app_cat_util: "Utilities",
      enroll_title: "Enrolment wizard", enroll_hint: "These are the real steps for real devices. This prototype applies for no accounts or certificates.",
      enroll_apple: "Apple (iPad/iPhone)", enroll_android: "Android",
      step: "Step {n}",
      ap_step1: "Enrol the organisation in Apple Business Manager / Apple School Manager (organisation verification required)",
      ap_step2: "Obtain the APNs MDM push certificate: vendor-signed CSR via the Apple Push Certificates Portal; renew yearly with the same Apple Account",
      ap_step3: "Assign devices to the MDM server in ABM/ASM and enable Automated Device Enrollment",
      ap_step4: "iPad powers on, joins Wi-Fi, enrols automatically and receives policies; strongest restrictions need supervised (ADE or Apple Configurator)",
      ap_step5: "Buy/assign app licences via ABM/ASM (VPP) for silent installation",
      an_step1: "Register for Android Enterprise and get Google approval for the Android Management API (required since Nov 2025; development quota up to 500 devices)",
      an_step2: "Set up Managed Google Play and approve apps for distribution",
      an_step3: "Enrol via zero-touch (reseller preload) or QR/NFC as Device Owner, or add a work profile on personal devices",
      an_step4: "Policies are delivered via the Android Management API; a custom DPC on Google Play devices needs Android Enterprise verification",
      an_step5: "Compliance reporting: Play Protect, OS version and encryption state reported to the console",
      cert_title: "APNs certificate expiry tracking (local record)",
      cert_hint: "Replacing the certificate or renewing with a different Apple Account forces every enrolled device to re-enrol. Record the expiry date and renew early.",
      cert_expiry: "Certificate expiry date", cert_save: "Save expiry date", cert_days: "{n} days until expiry",
      cert_expired: "Expired {n} days ago! Devices will not receive push commands.",
      cert_none: "No expiry date recorded.", cert_saved: "Saved (local only)",
      compliance_title: "Compliance check", compliance_run: "Re-run check (demo data)",
      compliance_hint: "Computed live from demo data. The real version uses device-reported encryption, version, jailbreak/root and passcode state.",
      rule_encryption: "Device encryption on", rule_os_recent: "OS no more than two major versions behind",
      rule_password: "Passcode / biometrics set", rule_seen_recent: "Seen within 7 days",
      rule_battery: "Battery at least 20% (pre-class / pre-shift prompt)",
      pass: "Pass", fail: "Fail",
      commands_title: "Remote command queue", commands_hint: "Dangerous commands need double confirmation. All commands only enter the local queue and are never executed.",
      queue_empty: "The queue is empty. Use the actions in the device list to add one (demo).",
      col_command: "Command", col_target: "Target device", col_queued_at: "Queued at", col_queue_status: "Queue status",
      queue_status_queued: "Queued (demo, not executed)", queue_clear: "Clear queue",
      danger_title: "Confirm dangerous action", danger_body: "You are about to queue “{cmd}” for “{device}”. Demo mode never executes it, but on real devices it takes effect immediately — check the target.",
      danger_ack: "I understand the consequences and have checked the target device",
      danger_type_label: "Type the confirmation word “{word}”", danger_confirm_word: "CONFIRM",
      danger_cancel: "Cancel", danger_confirm: "Add to queue",
      danger_err_ack: "Please tick the acknowledgement box first.", danger_err_type: "Confirmation word does not match — type it exactly as shown.",
      queued_ok: "Command added to the local queue (demo, not executed)",
      audit_title: "Audit log", audit_hint: "Local record of every action. The real version writes to a tamper-evident server audit log with admin identity and MFA.",
      audit_empty: "No records yet.", col_time: "Time", col_actor: "Actor", col_action: "Action", col_detail: "Detail",
      actor_admin: "Admin (demo)",
      act_queue_command: "Queue command", act_apply_policy: "Apply policy template", act_assign_app: "Assign app",
      act_export: "Export data", act_import: "Import data", act_cert_save: "Record certificate expiry",
      act_clear_queue: "Clear command queue", act_compliance_run: "Run compliance check",
      reports_title: "Reports & settings", export_csv: "Export devices CSV", export_json: "Export all JSON",
      import_json: "Import JSON", import_hint: "Import replaces local demo data. Files are processed locally only, never uploaded.",
      import_ok: "Import complete.", import_err: "Import failed: invalid file format.",
      reset_demo: "Reset demo data", reset_ok: "Demo data restored.",
      settings_title: "Accessibility & privacy settings",
      set_font: "Font size", font_normal: "Standard", font_large: "Large", font_xlarge: "Extra large",
      set_contrast: "High contrast", set_motion: "Reduce motion", set_location: "Location tracking",
      set_location_hint: "Off by default. Only on in Lost Mode and shown on the device; no personal content collected, BYOD work profile only.",
      on: "On", off: "Off",
      privacy_note: "Privacy principles: no collection of photos, messages or browsing history; BYOD manages and wipes the work profile only; all demo data stays in this browser.",
      footer_note: "Free, no ads, MIT open source. Trademark not yet checked. Real-device management requires Apple/Google organisation applications first.",
      scenario_label: "Scenario pack", scenario_all: "All scenarios",
      sc_school: "School / Education", sc_company: "Company", sc_ngo: "NGO / Church", sc_saas: "Commercial SaaS (for organisations)",
      sc_school_desc: "Class groups, exam mode, classroom mode, Shared iPad",
      sc_company_desc: "Department groups, BYOD work profile, compliance baseline, wipe work data only on exit",
      sc_ngo_desc: "Volunteer devices, projection tablets, reception kiosk, low-cost reuse of older devices",
      sc_saas_desc: "Multi-tenant provisioning, device quotas, certificate expiry tracking, support view (no cross-tenant device content)",
      tenant_title: "Multi-tenancy & roles (RBAC) demo",
      tenant_hint: "One tenant per organisation with full data isolation; super admins see tenant-level status only, never device content across tenants.",
      tenant_demo: "Demo tenant", tenant_quota: "Device quota", tenant_used: "{n} / {q} devices used",
      role_super: "Super admin", role_super_desc: "Provision tenants, quotas, platform settings; no access to tenant device content",
      role_org_admin: "Organisation admin", role_org_admin_desc: "All devices, policies and accounts within own tenant",
      role_it: "IT admin", role_it_desc: "Enrolment, policies, app assignment, commands (double confirmation for dangerous ones)",
      role_teacher: "Teacher / Dept head", role_teacher_desc: "Own class/department group only: lock screen, classroom mode, view status",
      role_auditor: "Read-only auditor", role_auditor_desc: "Reports and audit log only; cannot change any settings",
      privacy_school: "Student privacy: no location tracking, no personal content access, parents can see the management scope",
      privacy_company: "Employee BYOD: work profile only, personal photos/messages never collected, exit wipes work data only",
      privacy_ngo: "Beneficiaries/volunteers: no beneficiary personal data on devices; access revoked when volunteers leave",
      privacy_saas: "SaaS tenants: full isolation between tenants; support view needs tenant authorisation and is audited",
      skip_to_content: "Skip to main content", main_nav_label: "Main features",
      select_group_label: "Select group", close_label: "Close"
    }
  };

  /* v0.2 strings merged into all three languages */
  var EXTRA = {
  "nav_ops": {
    "zh-Hant": "借還・資產・排程",
    "zh-Hans": "借还・资产・排程",
    "en": "Loans · Assets · Schedules"
  },
  "nav_scenarios": {
    "zh-Hant": "場景工具",
    "zh-Hans": "场景工具",
    "en": "Scenario Tools"
  },
  "nav_pilot": {
    "zh-Hant": "真機試點準備",
    "zh-Hans": "真机试点准备",
    "en": "Real-Device Pilot"
  },
  "nav_notifications": {
    "zh-Hant": "通知中心",
    "zh-Hans": "通知中心",
    "en": "Notifications"
  },
  "bell_label": {
    "zh-Hant": "通知，{n} 項需要留意",
    "zh-Hans": "通知，{n} 项需要留意",
    "en": "Notifications, {n} items need attention"
  },
  "notif_title": {
    "zh-Hant": "通知中心",
    "zh-Hans": "通知中心",
    "en": "Notification centre"
  },
  "notif_hint": {
    "zh-Hant": "證書到期、失聯、唔合規、更新、借機逾期同保養到期會合併去重，只彈一次；隨時可以喺呢度重睇。",
    "zh-Hans": "证书到期、失联、不合规、更新、借机逾期与保养到期会合并去重，只弹一次；随时可在此重看。",
    "en": "Certificate expiry, offline, non-compliance, updates, overdue loans and warranty expiry are merged and de-duplicated, shown once, and can be reviewed here anytime."
  },
  "notif_empty": {
    "zh-Hant": "暫時冇通知。",
    "zh-Hans": "暂时没有通知。",
    "en": "No notifications right now."
  },
  "notif_popup_title": {
    "zh-Hant": "有 {n} 項需要留意",
    "zh-Hans": "有 {n} 项需要留意",
    "en": "{n} items need attention"
  },
  "notif_view": {
    "zh-Hant": "睇通知中心",
    "zh-Hans": "看通知中心",
    "en": "View notifications"
  },
  "notif_snooze_today": {
    "zh-Hant": "今日不再彈",
    "zh-Hans": "今日不再弹",
    "en": "Don't show again today"
  },
  "notif_quiet": {
    "zh-Hant": "安靜時段（唔彈 pop-up）",
    "zh-Hans": "安静时段（不弹 pop-up）",
    "en": "Quiet hours (no pop-ups)"
  },
  "notif_quiet_start": {
    "zh-Hant": "由（時）",
    "zh-Hans": "由（时）",
    "en": "From (hour)"
  },
  "notif_quiet_end": {
    "zh-Hant": "至（時）",
    "zh-Hans": "至（时）",
    "en": "To (hour)"
  },
  "notif_low_stimulus": {
    "zh-Hant": "低刺激模式：只顯示鈴鐺數字，唔彈 pop-up",
    "zh-Hans": "低刺激模式：只显示铃铛数字，不弹 pop-up",
    "en": "Low-stimulus mode: bell badge only, no pop-ups"
  },
  "notif_low_hint": {
    "zh-Hant": "一般模式預設開啟，照顧 SEN 同長者管理員；可隨時關閉改用 pop-up。",
    "zh-Hans": "一般模式预设开启，照顾 SEN 与长者管理员；可随时关闭改用 pop-up。",
    "en": "On by default in General mode for SEN and older admins; switch off anytime to use pop-ups."
  },
  "notif_cert_expiring": {
    "zh-Hant": "APNs 證書就快到期（剩 {n} 日）",
    "zh-Hans": "APNs 证书快到期（剩 {n} 日）",
    "en": "APNs certificate expiring ({n} days left)"
  },
  "notif_cert_expired": {
    "zh-Hant": "APNs 證書已到期（{n} 日）",
    "zh-Hans": "APNs 证书已到期（{n} 日）",
    "en": "APNs certificate expired ({n} days ago)"
  },
  "notif_offline": {
    "zh-Hant": "裝置失聯／離線",
    "zh-Hans": "装置失联／离线",
    "en": "Device offline / not seen"
  },
  "notif_noncompliant": {
    "zh-Hant": "裝置唔合規",
    "zh-Hans": "装置不合规",
    "en": "Device non-compliant"
  },
  "notif_update": {
    "zh-Hant": "系統版本較舊，建議更新",
    "zh-Hans": "系统版本较旧，建议更新",
    "en": "OS version is old — update recommended"
  },
  "notif_warranty_expired": {
    "zh-Hant": "保養已到期",
    "zh-Hans": "保养已到期",
    "en": "Warranty expired"
  },
  "notif_warranty_expiring": {
    "zh-Hant": "保養就快到期（90 日內）",
    "zh-Hans": "保养快到期（90 日内）",
    "en": "Warranty expiring within 90 days"
  },
  "notif_loan_overdue": {
    "zh-Hant": "借機逾期未還",
    "zh-Hans": "借机逾期未还",
    "en": "Loan overdue"
  },
  "ops_title": {
    "zh-Hant": "借還・資產・排程",
    "zh-Hans": "借还・资产・排程",
    "en": "Loans, assets & schedules"
  },
  "ops_hint": {
    "zh-Hant": "日常營運三件事：借機還機、資產保養、排程自動化。全部本機示範資料。",
    "zh-Hans": "日常营运三件事：借机还机、资产保养、排程自动化。全部本机示范资料。",
    "en": "Three daily operations: loans, assets & warranty, schedules. All local demo data."
  },
  "loan_title": {
    "zh-Hant": "借機／還機",
    "zh-Hans": "借机／还机",
    "en": "Borrow / return"
  },
  "loan_hint": {
    "zh-Hant": "借出要填借用人同到期日；逾期會入通知中心。QR 掃碼喺示範版只係輸入裝置編號，相機掃碼要真機版先做，唔會扮掃到。",
    "zh-Hans": "借出要填借用人与到期日；逾期会入通知中心。QR 扫码在示范版只是输入装置编号，相机扫码要真机版才做，不会假装扫到。",
    "en": "Borrowing needs a borrower and due date; overdue loans appear in notifications. QR scanning in this demo is manual device-code entry only — camera scanning needs the real version."
  },
  "loan_device": {
    "zh-Hant": "裝置",
    "zh-Hans": "装置",
    "en": "Device"
  },
  "loan_borrower": {
    "zh-Hant": "借用人",
    "zh-Hans": "借用人",
    "en": "Borrower"
  },
  "loan_due": {
    "zh-Hant": "到期日",
    "zh-Hans": "到期日",
    "en": "Due date"
  },
  "loan_borrow_btn": {
    "zh-Hant": "借出（示範）",
    "zh-Hans": "借出（示范）",
    "en": "Borrow (demo)"
  },
  "loan_return_btn": {
    "zh-Hant": "歸還",
    "zh-Hans": "归还",
    "en": "Return"
  },
  "loan_qr_label": {
    "zh-Hant": "QR 示範輸入（打裝置編號，例如 d01）",
    "zh-Hans": "QR 示范输入（打装置编号，例如 d01）",
    "en": "QR demo entry (type a device code, e.g. d01)"
  },
  "loan_qr_btn": {
    "zh-Hant": "用編號揀裝置",
    "zh-Hans": "用编号选装置",
    "en": "Select by code"
  },
  "loan_qr_note": {
    "zh-Hant": "示範版唔會開相機、唔會要求相機權限；真掃碼要喺真機 App 先做。",
    "zh-Hans": "示范版不会开相机、不会要求相机权限；真扫码要在真机 App 才做。",
    "en": "The demo never opens the camera or asks for camera permission; real scanning belongs in the real app."
  },
  "loan_overdue_title": {
    "zh-Hant": "逾期名單",
    "zh-Hans": "逾期名单",
    "en": "Overdue list"
  },
  "loan_overdue_none": {
    "zh-Hant": "冇逾期，全部準時。",
    "zh-Hans": "没有逾期，全部准时。",
    "en": "Nothing overdue."
  },
  "loan_active": {
    "zh-Hant": "借出中",
    "zh-Hans": "借出中",
    "en": "On loan"
  },
  "loan_returned": {
    "zh-Hant": "已歸還",
    "zh-Hans": "已归还",
    "en": "Returned"
  },
  "loan_damage": {
    "zh-Hant": "損壞回報（還機時填，可留空）",
    "zh-Hans": "损坏回报（还机时填，可留空）",
    "en": "Damage report (on return, optional)"
  },
  "loan_damage_label": {
    "zh-Hant": "損壞紀錄",
    "zh-Hans": "损坏纪录",
    "en": "Damage record"
  },
  "loan_ok": {
    "zh-Hant": "已記錄借出（示範）",
    "zh-Hans": "已记录借出（示范）",
    "en": "Loan recorded (demo)"
  },
  "loan_return_ok": {
    "zh-Hant": "已記錄歸還（示範）",
    "zh-Hans": "已记录归还（示范）",
    "en": "Return recorded (demo)"
  },
  "loan_err_borrower": {
    "zh-Hant": "請填借用人。",
    "zh-Hans": "请填借用人。",
    "en": "Please enter a borrower."
  },
  "loan_err_due": {
    "zh-Hant": "請揀到期日。",
    "zh-Hans": "请选到期日。",
    "en": "Please pick a due date."
  },
  "loan_err_onloan": {
    "zh-Hant": "呢部機已經借出緊，要先歸還。",
    "zh-Hans": "这部机已借出，要先归还。",
    "en": "This device is already on loan; return it first."
  },
  "loan_err_qr": {
    "zh-Hant": "搵唔到呢個編號嘅裝置。",
    "zh-Hans": "找不到这个编号的装置。",
    "en": "No device with that code."
  },
  "asset_title": {
    "zh-Hant": "資產同保養",
    "zh-Hans": "资产与保养",
    "en": "Assets & warranty"
  },
  "asset_hint": {
    "zh-Hant": "購買、保養到期、維修紀錄、退役／轉贈；BYOD 私人機唔記錄購買資料。",
    "zh-Hans": "购买、保养到期、维修纪录、退役／转赠；BYOD 私人机不记录购买资料。",
    "en": "Purchase, warranty expiry, repair history, retirement/donation. BYOD personal devices record no purchase data."
  },
  "asset_purchase": {
    "zh-Hant": "購買日期",
    "zh-Hans": "购买日期",
    "en": "Purchased"
  },
  "asset_warranty": {
    "zh-Hant": "保養到期",
    "zh-Hans": "保养到期",
    "en": "Warranty until"
  },
  "asset_serial": {
    "zh-Hant": "資產編號",
    "zh-Hans": "资产编号",
    "en": "Asset code"
  },
  "warranty_ok": {
    "zh-Hant": "保養內",
    "zh-Hans": "保养内",
    "en": "In warranty"
  },
  "warranty_expiring": {
    "zh-Hant": "就快到期",
    "zh-Hans": "快到期",
    "en": "Expiring soon"
  },
  "warranty_expired": {
    "zh-Hant": "已過保養",
    "zh-Hans": "已过保养",
    "en": "Out of warranty"
  },
  "warranty_none": {
    "zh-Hant": "唔適用（BYOD）",
    "zh-Hans": "不适用（BYOD）",
    "en": "N/A (BYOD)"
  },
  "repair_title": {
    "zh-Hant": "維修紀錄",
    "zh-Hans": "维修纪录",
    "en": "Repair history"
  },
  "repair_battery": {
    "zh-Hant": "電池更換",
    "zh-Hans": "电池更换",
    "en": "Battery replaced"
  },
  "repair_screen": {
    "zh-Hant": "螢幕維修中",
    "zh-Hans": "屏幕维修中",
    "en": "Screen repair in progress"
  },
  "repair_done": {
    "zh-Hant": "已完成",
    "zh-Hans": "已完成",
    "en": "Done"
  },
  "repair_in_progress": {
    "zh-Hant": "進行中",
    "zh-Hans": "进行中",
    "en": "In progress"
  },
  "asset_retire_btn": {
    "zh-Hant": "標記退役／轉贈（示範）",
    "zh-Hans": "标记退役／转赠（示范）",
    "en": "Mark retired / donated (demo)"
  },
  "asset_retired": {
    "zh-Hant": "已退役／轉贈",
    "zh-Hans": "已退役／转赠",
    "en": "Retired / donated"
  },
  "asset_retire_ok": {
    "zh-Hant": "已標記退役（示範，唔會真清除資料）",
    "zh-Hans": "已标记退役（示范，不会真清除资料）",
    "en": "Marked retired (demo; no data is really wiped)"
  },
  "label_title": {
    "zh-Hant": "裝置標籤（列印檢視）",
    "zh-Hans": "装置标签（列印检视）",
    "en": "Device label (print view)"
  },
  "label_btn": {
    "zh-Hant": "睇標籤",
    "zh-Hans": "看标签",
    "en": "View label"
  },
  "label_print": {
    "zh-Hant": "列印呢張標籤",
    "zh-Hans": "列印这张标签",
    "en": "Print this label"
  },
  "label_note": {
    "zh-Hant": "標籤只顯示裝置名同資產編號，唔印學生／員工個人資料。",
    "zh-Hans": "标签只显示装置名与资产编号，不印学生／员工个人资料。",
    "en": "Labels show only the device name and asset code — never student/staff personal data."
  },
  "sched_title": {
    "zh-Hant": "排程自動化",
    "zh-Hans": "排程自动化",
    "en": "Schedules"
  },
  "sched_hint": {
    "zh-Hant": "考試／課堂跟時間表自動開關、更新只喺夜間窗口。示範版只記錄排程，唔會真執行。",
    "zh-Hans": "考试／课堂跟时间表自动开关、更新只在夜间窗口。示范版只记录排程，不会真执行。",
    "en": "Exam/classroom modes follow the timetable; updates only in the night window. The demo records schedules only."
  },
  "sch_exam": {
    "zh-Hant": "考試模式（上課日朝早）",
    "zh-Hans": "考试模式（上课日早上）",
    "en": "Exam mode (school mornings)"
  },
  "sch_classroom": {
    "zh-Hant": "課堂模式（上課時間）",
    "zh-Hans": "课堂模式（上课时间）",
    "en": "Classroom mode (school hours)"
  },
  "sch_update_night": {
    "zh-Hant": "系統更新夜間窗口",
    "zh-Hans": "系统更新夜间窗口",
    "en": "OS update night window"
  },
  "sch_worship": {
    "zh-Hant": "崇拜投影模式（星期日朝早）",
    "zh-Hans": "崇拜投影模式（星期日早上）",
    "en": "Worship projection (Sunday morning)"
  },
  "sched_days": {
    "zh-Hant": "日子",
    "zh-Hans": "日子",
    "en": "Days"
  },
  "sched_time": {
    "zh-Hant": "時間",
    "zh-Hans": "时间",
    "en": "Time"
  },
  "sched_active_now": {
    "zh-Hant": "而家生效中（按本機時間示範）",
    "zh-Hans": "现在生效中（按本机时间示范）",
    "en": "Active now (by local time, demo)"
  },
  "sched_inactive": {
    "zh-Hant": "而家未生效",
    "zh-Hans": "现在未生效",
    "en": "Not active now"
  },
  "day_0": {
    "zh-Hant": "日",
    "zh-Hans": "日",
    "en": "Sun"
  },
  "day_1": {
    "zh-Hant": "一",
    "zh-Hans": "一",
    "en": "Mon"
  },
  "day_2": {
    "zh-Hant": "二",
    "zh-Hans": "二",
    "en": "Tue"
  },
  "day_3": {
    "zh-Hant": "三",
    "zh-Hans": "三",
    "en": "Wed"
  },
  "day_4": {
    "zh-Hant": "四",
    "zh-Hans": "四",
    "en": "Thu"
  },
  "day_5": {
    "zh-Hant": "五",
    "zh-Hans": "五",
    "en": "Fri"
  },
  "day_6": {
    "zh-Hant": "六",
    "zh-Hans": "六",
    "en": "Sat"
  },
  "policy_preview_title": {
    "zh-Hant": "套用前預覽",
    "zh-Hans": "套用前预览",
    "en": "Preview before applying"
  },
  "policy_preview_affected": {
    "zh-Hant": "受影響裝置：{n} 部",
    "zh-Hans": "受影响装置：{n} 部",
    "en": "Affected devices: {n}"
  },
  "policy_preview_conflicts": {
    "zh-Hant": "衝突／提醒",
    "zh-Hans": "冲突／提醒",
    "en": "Conflicts / warnings"
  },
  "policy_preview_none": {
    "zh-Hant": "冇衝突，可以套用。",
    "zh-Hans": "没有冲突，可以套用。",
    "en": "No conflicts — safe to apply."
  },
  "policy_preview_confirm": {
    "zh-Hant": "確認套用（入本機佇列）",
    "zh-Hans": "确认套用（入本机队列）",
    "en": "Confirm apply (local queue)"
  },
  "policy_preview_blocking": {
    "zh-Hant": "有 {n} 項衝突要先處理，唔建議直接套用。",
    "zh-Hans": "有 {n} 项冲突要先处理，不建议直接套用。",
    "en": "{n} conflicts need attention first; applying directly is not recommended."
  },
  "conflict_platform_unsupported": {
    "zh-Hant": "平台唔支援呢個政策",
    "zh-Hans": "平台不支持这个政策",
    "en": "Platform does not support this policy"
  },
  "conflict_needs_supervised": {
    "zh-Hant": "需要 supervised 先做到",
    "zh-Hans": "需要 supervised 才做到",
    "en": "Requires supervised device"
  },
  "conflict_byod_not_device_owner": {
    "zh-Hant": "BYOD 唔可以做 Device Owner 政策",
    "zh-Hans": "BYOD 不可做 Device Owner 政策",
    "en": "BYOD cannot take a Device Owner policy"
  },
  "conflict_not_byod": {
    "zh-Hant": "呢個政策只啱 BYOD 工作設定檔",
    "zh-Hans": "这个政策只适合 BYOD 工作设定档",
    "en": "This policy is for BYOD work profiles only"
  },
  "conflict_device_offline": {
    "zh-Hant": "裝置離線，上線先收到",
    "zh-Hans": "装置离线，上线才收到",
    "en": "Device offline — applies when back online"
  },
  "conflict_replaces_existing": {
    "zh-Hant": "會取代群組現有政策",
    "zh-Hans": "会取代群组现有政策",
    "en": "Replaces the group's current policy"
  },
  "detail_btn": {
    "zh-Hant": "詳情",
    "zh-Hans": "详情",
    "en": "Details"
  },
  "detail_title": {
    "zh-Hant": "裝置詳情",
    "zh-Hans": "装置详情",
    "en": "Device details"
  },
  "timeline_title": {
    "zh-Hant": "時間線（註冊／政策／指令／借還／維修）",
    "zh-Hans": "时间线（注册／政策／指令／借还／维修）",
    "en": "Timeline (enrolment / policy / commands / loans / repairs)"
  },
  "tl_enroll_ade": {
    "zh-Hant": "經 Automated Device Enrollment 註冊（示範）",
    "zh-Hans": "经 Automated Device Enrollment 注册（示范）",
    "en": "Enrolled via Automated Device Enrollment (demo)"
  },
  "tl_policy_classroom": {
    "zh-Hant": "套用課堂模式（示範）",
    "zh-Hans": "套用课堂模式（示范）",
    "en": "Classroom mode applied (demo)"
  },
  "tl_loan_out": {
    "zh-Hant": "借出（示範）",
    "zh-Hans": "借出（示范）",
    "en": "Loaned out (demo)"
  },
  "tl_loan_back": {
    "zh-Hant": "歸還（示範）",
    "zh-Hans": "归还（示范）",
    "en": "Returned (demo)"
  },
  "tl_kind_enroll": {
    "zh-Hant": "註冊",
    "zh-Hans": "注册",
    "en": "Enrolment"
  },
  "tl_kind_policy": {
    "zh-Hant": "政策",
    "zh-Hans": "政策",
    "en": "Policy"
  },
  "tl_kind_command": {
    "zh-Hant": "指令",
    "zh-Hans": "指令",
    "en": "Command"
  },
  "tl_kind_loan": {
    "zh-Hant": "借還",
    "zh-Hans": "借还",
    "en": "Loan"
  },
  "tl_kind_repair": {
    "zh-Hant": "維修",
    "zh-Hans": "维修",
    "en": "Repair"
  },
  "report_center_title": {
    "zh-Hant": "報表中心",
    "zh-Hans": "报表中心",
    "en": "Report centre"
  },
  "report_onepage": {
    "zh-Hant": "主管一頁紙（列印檢視）",
    "zh-Hans": "主管一页纸（列印检视）",
    "en": "Manager one-pager (print view)"
  },
  "report_print": {
    "zh-Hant": "列印一頁紙",
    "zh-Hans": "列印一页纸",
    "en": "Print one-pager"
  },
  "report_compliance_rate": {
    "zh-Hant": "合規率",
    "zh-Hans": "合规率",
    "en": "Compliance rate"
  },
  "report_offline": {
    "zh-Hant": "離線／失聯",
    "zh-Hans": "离线／失联",
    "en": "Offline / not seen"
  },
  "report_on_loan": {
    "zh-Hant": "借出中",
    "zh-Hans": "借出中",
    "en": "On loan"
  },
  "report_overdue": {
    "zh-Hant": "逾期未還",
    "zh-Hans": "逾期未还",
    "en": "Overdue loans"
  },
  "report_app_licenses": {
    "zh-Hant": "App 授權用量",
    "zh-Hans": "App 授权用量",
    "en": "App licence usage"
  },
  "report_seats": {
    "zh-Hant": "已用 {u} / {s} 個授權（{p}%）",
    "zh-Hans": "已用 {u} / {s} 个授权（{p}%）",
    "en": "{u} / {s} licences used ({p}%)"
  },
  "report_csv_summary": {
    "zh-Hant": "匯出摘要 CSV",
    "zh-Hans": "汇出摘要 CSV",
    "en": "Export summary CSV"
  },
  "scen_title": {
    "zh-Hant": "四場景工具",
    "zh-Hans": "四场景工具",
    "en": "Scenario tools"
  },
  "scen_hint": {
    "zh-Hant": "每個場景一組工具，全部示範設定；真套用要真機接入後先做到。",
    "zh-Hans": "每个场景一组工具，全部示范设定；真套用要真机接入后才做到。",
    "en": "One toolset per scenario, all demo settings; real application needs real-device enrolment."
  },
  "school_shared": {
    "zh-Hant": "Shared iPad 用戶",
    "zh-Hans": "Shared iPad 用户",
    "en": "Shared iPad users"
  },
  "school_shared_desc": {
    "zh-Hant": "共用 iPad 每個學生自己登入、自己檔案，落堂自動登出。示範用戶：學生 A／B／C（唔用真實學生資料）。",
    "zh-Hans": "共用 iPad 每个学生自己登入、自己档案，下课自动登出。示范用户：学生 A／B／C（不用真实学生资料）。",
    "en": "Each student signs in with their own files on shared iPads and signs out after class. Demo users: Student A/B/C (no real student data)."
  },
  "school_webfilter": {
    "zh-Hant": "網站分類過濾",
    "zh-Hans": "网站分类过滤",
    "en": "Web category filtering"
  },
  "school_webfilter_desc": {
    "zh-Hant": "封鎖遊戲、社交、賭博分類；學習網站白名單。真過濾要 supervised 內容過濾或 DNS 服務。",
    "zh-Hans": "封锁游戏、社交、赌博分类；学习网站白名单。真过滤要 supervised 内容过滤或 DNS 服务。",
    "en": "Block games, social and gambling categories; allowlist learning sites. Real filtering needs supervised content filtering or a DNS service."
  },
  "school_screentime": {
    "zh-Hant": "螢幕使用時間",
    "zh-Hans": "屏幕使用时间",
    "en": "Screen time"
  },
  "school_screentime_desc": {
    "zh-Hant": "上課時段只開學習 App；休息時間放寬。唔記錄學生睇過乜內容。",
    "zh-Hans": "上课时段只开学习 App；休息时间放宽。不记录学生看过什么内容。",
    "en": "Learning apps only in class; relaxed at break. What students view is never recorded."
  },
  "school_parent_sheet": {
    "zh-Hant": "家長私隱一頁紙",
    "zh-Hans": "家长私隐一页纸",
    "en": "Parent privacy one-pager"
  },
  "school_parent_desc": {
    "zh-Hant": "自動生成俾家長睇：學校管到乜、管唔到乜、位置點處理、查詢方法。",
    "zh-Hans": "自动生成给家长看：学校管到什么、管不到什么、位置如何处理、查询方法。",
    "en": "Auto-generated for parents: what the school can and cannot manage, how location is handled, and how to ask questions."
  },
  "school_parent_body": {
    "zh-Hant": "學校只管理學習 App 同課堂設定；唔睇相片、訊息、瀏覽紀錄；唔持續追蹤位置，只喺遺失模式先定位並明示；家長可向校務處查詢管理範圍。",
    "zh-Hans": "学校只管理学习 App 与课堂设定；不看相片、讯息、浏览纪录；不持续追踪位置，只在遗失模式才定位并明示；家长可向校务处查询管理范围。",
    "en": "The school manages learning apps and classroom settings only; it never views photos, messages or browsing history; location is never tracked continuously and is used only in Lost Mode, shown on the device; parents may ask the school office about the management scope."
  },
  "company_templates": {
    "zh-Hant": "Wi-Fi／VPN／電郵／證書派送範本",
    "zh-Hans": "Wi-Fi／VPN／电邮／证书派送范本",
    "en": "Wi-Fi / VPN / email / certificate templates"
  },
  "company_templates_desc": {
    "zh-Hant": "一鍵派送機構 Wi-Fi（證書驗證）、VPN、公司電郵同用戶證書，密碼唔經人手。真派送要 MDM 後端同證書服務（SCEP/ACME）。",
    "zh-Hans": "一键派送机构 Wi-Fi（证书验证）、VPN、公司电邮与用户证书，密码不经人手。真派送要 MDM 后端与证书服务（SCEP/ACME）。",
    "en": "One-tap delivery of organisation Wi-Fi (certificate auth), VPN, work email and user certificates — no passwords handled by people. Real delivery needs an MDM backend and certificate service (SCEP/ACME)."
  },
  "company_offboard": {
    "zh-Hant": "離職回收清單",
    "zh-Hans": "离职回收清单",
    "en": "Offboarding checklist"
  },
  "company_offboard_desc": {
    "zh-Hant": "收回機構機、只清 BYOD 工作區、撤銷 VPN／電郵權限、確認審計紀錄。逐項剔，唔漏。",
    "zh-Hans": "收回机构机、只清 BYOD 工作区、撤销 VPN／电邮权限、确认审计纪录。逐项剔，不漏。",
    "en": "Collect organisation devices, wipe only the BYOD work profile, revoke VPN/email access, confirm audit records. Tick each item, miss none."
  },
  "offboard_1": {
    "zh-Hant": "收回機構裝置同配件",
    "zh-Hans": "收回机构装置与配件",
    "en": "Collect organisation device and accessories"
  },
  "offboard_2": {
    "zh-Hant": "BYOD 只清除工作區（唔掂私人資料）",
    "zh-Hans": "BYOD 只清除工作区（不碰私人资料）",
    "en": "Wipe BYOD work profile only (personal data untouched)"
  },
  "offboard_3": {
    "zh-Hant": "撤銷 VPN、電郵、Wi-Fi 證書",
    "zh-Hans": "撤销 VPN、电邮、Wi-Fi 证书",
    "en": "Revoke VPN, email and Wi-Fi certificates"
  },
  "offboard_4": {
    "zh-Hant": "確認審計紀錄完整",
    "zh-Hans": "确认审计纪录完整",
    "en": "Confirm audit records are complete"
  },
  "company_byod_dash": {
    "zh-Hant": "BYOD 私隱儀表板",
    "zh-Hans": "BYOD 私隐仪表板",
    "en": "BYOD privacy dashboard"
  },
  "company_byod_desc": {
    "zh-Hant": "員工一眼睇到公司睇到乜（工作 App 版本、合規狀態）、睇唔到乜（相片、訊息、位置、瀏覽紀錄）。",
    "zh-Hans": "员工一眼看到公司看得到什么（工作 App 版本、合规状态）、看不到什么（相片、讯息、位置、浏览纪录）。",
    "en": "Employees see at a glance what the company can see (work app versions, compliance) and cannot see (photos, messages, location, browsing history)."
  },
  "ngo_worship": {
    "zh-Hant": "崇拜投影模式",
    "zh-Hans": "崇拜投影模式",
    "en": "Worship projection mode"
  },
  "ngo_worship_desc": {
    "zh-Hant": "星期日朝早自動鎖定投影／歌詞 App、關通知、唔俾彈更新；崇拜完自動解除（見排程）。",
    "zh-Hans": "星期日早上自动锁定投影／歌词 App、关通知、不弹更新；崇拜完自动解除（见排程）。",
    "en": "Sunday mornings auto-lock to projection/lyrics apps, silence notifications and updates; auto-release after the service (see Schedules)."
  },
  "ngo_kiosk_sched": {
    "zh-Hant": "Kiosk 內容排程",
    "zh-Hans": "Kiosk 内容排程",
    "en": "Kiosk content schedule"
  },
  "ngo_kiosk_desc": {
    "zh-Hant": "接待螢幕按時段播唔同內容：平日活動資訊、星期日崇拜時間、特別聚會海報。",
    "zh-Hans": "接待屏幕按时段播不同内容：平日活动资讯、星期日崇拜时间、特别聚会海报。",
    "en": "Reception screens show different content by time: weekday activities, Sunday service times, special event posters."
  },
  "ngo_handover": {
    "zh-Hant": "義工交接",
    "zh-Hans": "义工交接",
    "en": "Volunteer handover"
  },
  "ngo_handover_desc": {
    "zh-Hant": "義工離隊即回收權限、裝置交俾下一位前清除上一位資料、交接清單逐項確認。",
    "zh-Hans": "义工离队即回收权限、装置交给下一位前清除上一位资料、交接清单逐项确认。",
    "en": "Access revoked when volunteers leave; device data cleared before handover; checklist confirmed item by item."
  },
  "saas_wizard": {
    "zh-Hant": "租戶開通精靈",
    "zh-Hans": "租户开通精灵",
    "en": "Tenant provisioning wizard"
  },
  "saas_wizard_desc": {
    "zh-Hant": "開新機構租戶：揀場景範本、定配額、開管理員、派註冊指引。示範流程，唔會真開戶。",
    "zh-Hans": "开新机构租户：选场景范本、定配额、开管理员、派注册指引。示范流程，不会真开户。",
    "en": "Provision a new organisation tenant: pick a scenario pack, set quota, create admins, send enrolment guide. Demo flow — no real account is created."
  },
  "saas_quota": {
    "zh-Hant": "配額用量",
    "zh-Hans": "配额用量",
    "en": "Quota usage"
  },
  "saas_support": {
    "zh-Hant": "支援限時授權",
    "zh-Hans": "支援限时授权",
    "en": "Time-limited support access"
  },
  "saas_support_desc": {
    "zh-Hant": "支援人員要入租戶視圖，必須經租戶管理員批准、限時（例如 2 小時）、全程留審計；唔批准就入唔到。",
    "zh-Hans": "支援人员要入租户视图，必须经租户管理员批准、限时（例如 2 小时）、全程留审计；不批准就进不到。",
    "en": "Support staff entering a tenant view need tenant-admin approval, a time limit (e.g. 2 hours) and full audit; without approval there is no access."
  },
  "support_request_btn": {
    "zh-Hant": "申請支援授權（示範）",
    "zh-Hans": "申请支援授权（示范）",
    "en": "Request support access (demo)"
  },
  "support_approve_btn": {
    "zh-Hant": "批准 2 小時（示範）",
    "zh-Hans": "批准 2 小时（示范）",
    "en": "Approve 2 hours (demo)"
  },
  "support_pending": {
    "zh-Hant": "待租戶管理員批准",
    "zh-Hans": "待租户管理员批准",
    "en": "Awaiting tenant admin approval"
  },
  "support_approved": {
    "zh-Hant": "已批准（示範，2 小時後自動失效）",
    "zh-Hans": "已批准（示范，2 小时后自动失效）",
    "en": "Approved (demo, expires automatically in 2 hours)"
  },
  "support_none": {
    "zh-Hant": "暫時冇支援申請。",
    "zh-Hans": "暂时没有支援申请。",
    "en": "No support requests."
  },
  "tenant_school": {
    "zh-Hant": "示範學校租戶",
    "zh-Hans": "示范学校租户",
    "en": "Demo school tenant"
  },
  "tenant_ngo": {
    "zh-Hant": "示範 NGO 租戶",
    "zh-Hans": "示范 NGO 租户",
    "en": "Demo NGO tenant"
  },
  "plan_standard": {
    "zh-Hant": "標準計劃",
    "zh-Hans": "标准计划",
    "en": "Standard plan"
  },
  "plan_education": {
    "zh-Hant": "教育計劃",
    "zh-Hans": "教育计划",
    "en": "Education plan"
  },
  "plan_community": {
    "zh-Hant": "社區計劃",
    "zh-Hans": "社区计划",
    "en": "Community plan"
  },
  "pilot_title": {
    "zh-Hant": "真機試點準備（未完成，誠實清單）",
    "zh-Hans": "真机试点准备（未完成，诚实清单）",
    "en": "Real-device pilot readiness (not done — honest checklist)"
  },
  "pilot_hint": {
    "zh-Hant": "以下功能要真機接入先做到，而家全部未完成。逐項寫明需要邊個帳戶／證書／後端，唔會扮已完成。",
    "zh-Hans": "以下功能要真机接入才做到，现在全部未完成。逐项写明需要哪个帐户／证书／后端，不会假装已完成。",
    "en": "The features below need real-device enrolment and are all not done yet. Each item states the account/certificate/backend required."
  },
  "pilot_status_pending": {
    "zh-Hant": "未開始（等申請）",
    "zh-Hans": "未开始（等申请）",
    "en": "Not started (awaiting applications)"
  },
  "pilot_sso": {
    "zh-Hant": "SSO／目錄同步（Google／Microsoft）",
    "zh-Hans": "SSO／目录同步（Google／Microsoft）",
    "en": "SSO / directory sync (Google / Microsoft)"
  },
  "pilot_sso_need": {
    "zh-Hant": "需要：機構 Google Workspace／Microsoft 365 管理員授權 OAuth、後端伺服器保管 token。",
    "zh-Hans": "需要：机构 Google Workspace／Microsoft 365 管理员授权 OAuth、后端服务器保管 token。",
    "en": "Needs: organisation Google Workspace / Microsoft 365 admin OAuth consent, backend server to hold tokens."
  },
  "pilot_silent": {
    "zh-Hant": "App 靜默安裝",
    "zh-Hans": "App 静默安装",
    "en": "Silent app installation"
  },
  "pilot_silent_need": {
    "zh-Hant": "需要：Apple Business／School Manager VPP 授權或 Managed Google Play、supervised／Device Owner 裝置、MDM 後端。",
    "zh-Hans": "需要：Apple Business／School Manager VPP 授权或 Managed Google Play、supervised／Device Owner 装置、MDM 后端。",
    "en": "Needs: Apple Business/School Manager VPP licences or Managed Google Play, supervised/Device Owner devices, MDM backend."
  },
  "pilot_osupdate": {
    "zh-Hant": "OS 強制更新",
    "zh-Hans": "OS 强制更新",
    "en": "Enforced OS updates"
  },
  "pilot_osupdate_need": {
    "zh-Hant": "需要：APNs 證書同 NanoMDM 後端（Apple）、Android Enterprise 批准（Android）、真機試點驗證。",
    "zh-Hans": "需要：APNs 证书与 NanoMDM 后端（Apple）、Android Enterprise 批准（Android）、真机试点验证。",
    "en": "Needs: APNs certificate and NanoMDM backend (Apple), Android Enterprise approval (Android), real-device pilot verification."
  },
  "pilot_lost": {
    "zh-Hant": "遺失模式定位",
    "zh-Hans": "遗失模式定位",
    "en": "Lost Mode location"
  },
  "pilot_lost_need": {
    "zh-Hant": "需要：supervised iPad／Device Owner Android、MDM 後端；只喺遺失模式開，裝置上明示，唔持續追蹤。",
    "zh-Hans": "需要：supervised iPad／Device Owner Android、MDM 后端；只在遗失模式开，装置上明示，不持续追踪。",
    "en": "Needs: supervised iPad / Device Owner Android, MDM backend; Lost Mode only, shown on device, never continuous tracking."
  },
  "pilot_battery": {
    "zh-Hant": "電池健康回報",
    "zh-Hans": "电池健康回报",
    "en": "Battery health reporting"
  },
  "pilot_battery_need": {
    "zh-Hant": "需要：真機 MDM 回報（Apple 裝置資訊／Android Management API）、後端儲存同告警。",
    "zh-Hans": "需要：真机 MDM 回报（Apple 装置资讯／Android Management API）、后端储存与告警。",
    "en": "Needs: real MDM device reporting (Apple device info / Android Management API), backend storage and alerting."
  },
  "pilot_backup": {
    "zh-Hant": "伺服器備份還原演練",
    "zh-Hans": "服务器备份还原演练",
    "en": "Server backup & restore drill"
  },
  "pilot_backup_need": {
    "zh-Hant": "需要：後端部署、加密備份儲存、還原演練環境；證書私鑰要用專用密鑰管理，唔入 GitHub。",
    "zh-Hans": "需要：后端部署、加密备份储存、还原演练环境；证书私钥要用专用密钥管理，不入 GitHub。",
    "en": "Needs: backend deployment, encrypted backup storage, restore-drill environment; certificate private keys in dedicated key management, never in GitHub."
  },
  "never_title": {
    "zh-Hant": "我哋唔會做嘅功能",
    "zh-Hans": "我们不会做的功能",
    "en": "Features we will never build"
  },
  "never_body": {
    "zh-Hant": "唔偷睇訊息相片、唔持續追蹤位置、唔做鍵盤紀錄。私隱界線係賣點，唔係缺點。",
    "zh-Hans": "不偷看讯息相片、不持续追踪位置、不做键盘纪录。私隐界线是卖点，不是缺点。",
    "en": "No reading messages or photos, no continuous location tracking, no keylogging. The privacy boundary is a feature, not a gap."
  },
  "act_borrow": {
    "zh-Hant": "借出裝置",
    "zh-Hans": "借出装置",
    "en": "Borrow device"
  },
  "act_return": {
    "zh-Hant": "歸還裝置",
    "zh-Hans": "归还装置",
    "en": "Return device"
  },
  "act_retire": {
    "zh-Hant": "標記退役",
    "zh-Hans": "标记退役",
    "en": "Mark retired"
  },
  "act_schedule_toggle": {
    "zh-Hant": "開關排程",
    "zh-Hans": "开关排程",
    "en": "Toggle schedule"
  },
  "act_support_request": {
    "zh-Hant": "申請支援授權",
    "zh-Hans": "申请支援授权",
    "en": "Request support access"
  },
  "act_support_approve": {
    "zh-Hant": "批准支援授權",
    "zh-Hans": "批准支援授权",
    "en": "Approve support access"
  },
  "quick_ops": {
    "zh-Hant": "借機／還機",
    "zh-Hans": "借机／还机",
    "en": "Borrow / return"
  },
  "quick_scenarios": {
    "zh-Hant": "場景工具",
    "zh-Hans": "场景工具",
    "en": "Scenario tools"
  },
  "quick_pilot": {
    "zh-Hant": "真機試點準備",
    "zh-Hans": "真机试点准备",
    "en": "Pilot readiness"
  },
  "close_btn": {
    "zh-Hant": "關閉",
    "zh-Hans": "关闭",
    "en": "Close"
  }
};
  Object.keys(EXTRA).forEach(function (k) { ["zh-Hant","zh-Hans","en"].forEach(function (l) { STRINGS[l][k] = EXTRA[k][l]; }); });
  function t(lang, key, params) {
    var dict = STRINGS[lang] || STRINGS["zh-Hant"];
    var s = dict[key] != null ? dict[key] : (STRINGS["zh-Hant"][key] != null ? STRINGS["zh-Hant"][key] : key);
    if (params) Object.keys(params).forEach(function (k) { s = s.split("{" + k + "}").join(String(params[k])); });
    return s;
  }
  var api = { STRINGS: STRINGS, t: t, LANGS: ["zh-Hant", "zh-Hans", "en"] };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.FleetI18n = api;
})(typeof window !== "undefined" ? window : globalThis);
