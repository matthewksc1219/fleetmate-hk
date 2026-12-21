/* FleetMate HK core: demo data + pure logic (browser + Node testable) */
(function (root) {
  "use strict";
  var VERSION = "0.2.0";
  var DANGEROUS_COMMANDS = ["lock", "lost", "wipe"];
  var COMMANDS = ["lock", "lost", "wipe", "message"];

  function demoData() {
    var data = {
      devices: [
        { id: "d01", name: "iPad-1A-01", model: "iPad (10th gen)", platform: "ipad", os: "iPadOS 18.2", battery: 86, status: "online", compliance: "ok", groupId: "g1", owner: "shared", supervised: true, lastSeenMin: 4, encrypted: true, passcode: true, osAgeMajor: 0 },
        { id: "d02", name: "iPad-1A-02", model: "iPad (10th gen)", platform: "ipad", os: "iPadOS 18.2", battery: 72, status: "online", compliance: "ok", groupId: "g1", owner: "shared", supervised: true, lastSeenMin: 9, encrypted: true, passcode: true, osAgeMajor: 0 },
        { id: "d03", name: "iPad-1A-03", model: "iPad (9th gen)", platform: "ipad", os: "iPadOS 16.7", battery: 18, status: "offline", compliance: "warn", groupId: "g1", owner: "shared", supervised: true, lastSeenMin: 1560, encrypted: true, passcode: true, osAgeMajor: 2 },
        { id: "d04", name: "Tab-3B-01", model: "Galaxy Tab A9", platform: "android", os: "Android 14", battery: 64, status: "online", compliance: "ok", groupId: "g2", owner: "org", supervised: false, lastSeenMin: 15, encrypted: true, passcode: true, osAgeMajor: 1 },
        { id: "d05", name: "Tab-3B-02", model: "Galaxy Tab A9", platform: "android", os: "Android 13", battery: 41, status: "online", compliance: "warn", groupId: "g2", owner: "org", supervised: false, lastSeenMin: 32, encrypted: true, passcode: false, osAgeMajor: 2 },
        { id: "d06", name: "Tab-3B-03", model: "Lenovo Tab M11", platform: "android", os: "Android 14", battery: 93, status: "online", compliance: "ok", groupId: "g2", owner: "org", supervised: false, lastSeenMin: 6, encrypted: true, passcode: true, osAgeMajor: 1 },
        { id: "d07", name: "Teacher-BYOD-01", model: "iPhone 15", platform: "iphone", os: "iOS 18.2", battery: 58, status: "online", compliance: "ok", groupId: "g3", owner: "byod", supervised: false, lastSeenMin: 21, encrypted: true, passcode: true, osAgeMajor: 0 },
        { id: "d08", name: "Teacher-BYOD-02", model: "Pixel 8", platform: "android", os: "Android 15", battery: 77, status: "online", compliance: "ok", groupId: "g3", owner: "byod", supervised: false, lastSeenMin: 12, encrypted: true, passcode: true, osAgeMajor: 0 },
        { id: "d09", name: "Office-Phone-01", model: "Galaxy S24", platform: "android", os: "Android 14", battery: 49, status: "offline", compliance: "fail", groupId: "g4", owner: "org", supervised: false, lastSeenMin: 11520, encrypted: false, passcode: false, osAgeMajor: 3 },
        { id: "d10", name: "Kiosk-TST-01", model: "Galaxy Tab A9+", platform: "android", os: "Android 14", battery: 100, status: "online", compliance: "ok", groupId: "g5", owner: "org", supervised: false, lastSeenMin: 2, encrypted: true, passcode: true, osAgeMajor: 1 },
        { id: "d11", name: "Kiosk-TST-02", model: "iPad (10th gen)", platform: "ipad", os: "iPadOS 18.1", battery: 88, status: "online", compliance: "ok", groupId: "g5", owner: "org", supervised: true, lastSeenMin: 7, encrypted: true, passcode: true, osAgeMajor: 0 },
        { id: "d12", name: "Media-iPad-01", model: "iPad Air (M2)", platform: "ipad", os: "iPadOS 18.2", battery: 66, status: "online", compliance: "ok", groupId: "g6", owner: "shared", supervised: true, lastSeenMin: 18, encrypted: true, passcode: true, osAgeMajor: 0 }
      ],
      groups: [
        { id: "g1", scenarios: ["school"], nameKey: "grp_class_1a", descKey: "grp_class_1a_desc", policyId: "pol_classroom" },
        { id: "g2", scenarios: ["school"], nameKey: "grp_class_3b", descKey: "grp_class_3b_desc", policyId: "pol_classroom" },
        { id: "g3", scenarios: ["school","company"], nameKey: "grp_teachers", descKey: "grp_teachers_desc", policyId: "pol_byod" },
        { id: "g4", scenarios: ["company","saas"], nameKey: "grp_office", descKey: "grp_office_desc", policyId: "pol_password" },
        { id: "g5", scenarios: ["company","ngo","saas"], nameKey: "grp_branch_tst", descKey: "grp_branch_tst_desc", policyId: "pol_kiosk" },
        { id: "g6", scenarios: ["ngo"], nameKey: "grp_church_media", descKey: "grp_church_media_desc", policyId: "pol_wifi" }
      ],
      policies: [
        { id: "pol_exam", scenarios: ["school"], nameKey: "pol_exam", descKey: "pol_exam_desc", platforms: ["ipad", "android"], reqKey: "req_supervised" },
        { id: "pol_classroom", scenarios: ["school","ngo"], nameKey: "pol_classroom", descKey: "pol_classroom_desc", platforms: ["ipad", "android"], reqKey: "req_apple_mdm" },
        { id: "pol_kiosk", scenarios: ["company","ngo","saas"], nameKey: "pol_kiosk", descKey: "pol_kiosk_desc", platforms: ["android", "ipad"], reqKey: "req_device_owner" },
        { id: "pol_byod", scenarios: ["company","school"], nameKey: "pol_byod", descKey: "pol_byod_desc", platforms: ["android", "iphone"], reqKey: "req_work_profile" },
        { id: "pol_supervised", scenarios: ["school","ngo"], nameKey: "pol_supervised", descKey: "pol_supervised_desc", platforms: ["ipad", "iphone"], reqKey: "req_supervised" },
        { id: "pol_wifi", scenarios: ["school","company","ngo","saas"], nameKey: "pol_wifi", descKey: "pol_wifi_desc", platforms: ["ipad", "iphone", "android"], reqKey: "req_none" },
        { id: "pol_password", scenarios: ["company","saas","school"], nameKey: "pol_password", descKey: "pol_password_desc", platforms: ["ipad", "iphone", "android"], reqKey: "req_none" },
        { id: "pol_update", scenarios: ["school","company","ngo","saas"], nameKey: "pol_update", descKey: "pol_update_desc", platforms: ["ipad", "iphone", "android"], reqKey: "req_android_mgmt" }
      ],
      apps: [
        { id: "a1", name: "Classroom Reader", version: "3.2.1", catKey: "app_cat_learn", platforms: ["ipad", "android"] },
        { id: "a2", name: "Exam Paper Viewer", version: "1.8.0", catKey: "app_cat_learn", platforms: ["ipad"] },
        { id: "a3", name: "Office Docs", version: "7.4.2", catKey: "app_cat_office", platforms: ["android", "iphone", "ipad"] },
        { id: "a4", name: "Worship Slides Remote", version: "2.0.5", catKey: "app_cat_media", platforms: ["ipad"] },
        { id: "a5", name: "Branch Menu Kiosk", version: "4.1.0", catKey: "app_cat_util", platforms: ["android", "ipad"] },
        { id: "a6", name: "Secure Mail (Work)", version: "5.9.3", catKey: "app_cat_office", platforms: ["android", "iphone"] }
      ],
      queue: [], audit: [], certExpiry: "",
      tenants: [
        { id: "tenant-demo", nameKey: "tenant_demo", quota: 50, planKey: "plan_standard" },
        { id: "tenant-school", nameKey: "tenant_school", quota: 120, planKey: "plan_education" },
        { id: "tenant-ngo", nameKey: "tenant_ngo", quota: 30, planKey: "plan_community" }
      ],
      loans: [
        { id: "loan1", deviceId: "d01", borrower: "陳老師", due: "2026-12-23", returned: false, damage: "" },
        { id: "loan2", deviceId: "d04", borrower: "3B 班代表", due: "2026-12-18", returned: false, damage: "" },
        { id: "loan3", deviceId: "d12", borrower: "影音組阿明", due: "2026-12-20", returned: true, damage: "保護套邊角輕微磨損" }
      ],
      repairs: [
        { id: "rep1", deviceId: "d03", date: "2026-11-28", noteKey: "repair_battery", status: "done" },
        { id: "rep2", deviceId: "d05", date: "2026-12-10", noteKey: "repair_screen", status: "in_progress" }
      ],
      schedules: [
        { id: "sch1", nameKey: "sch_exam", type: "exam", groupId: "g1", days: [1,2,3,4,5], start: "08:30", end: "10:30", enabled: true },
        { id: "sch2", nameKey: "sch_classroom", type: "classroom", groupId: "g2", days: [1,2,3,4,5], start: "09:00", end: "15:30", enabled: true },
        { id: "sch3", nameKey: "sch_update_night", type: "update", groupId: "g4", days: [0,1,2,3,4,5,6], start: "23:00", end: "05:00", enabled: true },
        { id: "sch4", nameKey: "sch_worship", type: "worship", groupId: "g6", days: [0], start: "09:00", end: "12:30", enabled: false }
      ],
      supportAccess: [],
      timeline: [
        { deviceId: "d01", time: "2026-09-01T09:00:00", kind: "enroll", detailKey: "tl_enroll_ade" },
        { deviceId: "d01", time: "2026-09-01T09:05:00", kind: "policy", detailKey: "tl_policy_classroom" },
        { deviceId: "d01", time: "2026-12-21T08:00:00", kind: "loan", detailKey: "tl_loan_out" },
        { deviceId: "d03", time: "2026-11-28T14:00:00", kind: "repair", detailKey: "repair_battery" },
        { deviceId: "d12", time: "2026-12-20T13:00:00", kind: "loan", detailKey: "tl_loan_back" }
      ]
    };
    var assets = {
      d01:["2025-08-15","2028-08-15","FM-DEMO-0001"], d02:["2025-08-15","2028-08-15","FM-DEMO-0002"],
      d03:["2022-09-01","2025-09-01","FM-DEMO-0003"], d04:["2025-02-10","2027-02-10","FM-DEMO-0004"],
      d05:["2024-06-20","2026-06-20","FM-DEMO-0005"], d06:["2025-03-01","2027-03-01","FM-DEMO-0006"],
      d07:["","","BYOD-PRIVATE"], d08:["","","BYOD-PRIVATE"],
      d09:["2021-11-05","2024-11-05","FM-DEMO-0009"], d10:["2025-05-12","2027-05-12","FM-DEMO-0010"],
      d11:["2025-05-12","2028-05-12","FM-DEMO-0011"], d12:["2025-01-18","2028-01-18","FM-DEMO-0012"]
    };
    data.devices.forEach(function (d) {
      var a = assets[d.id] || ["","",""];
      d.asset = { purchase: a[0], warranty: a[1], serial: a[2], retired: false };
    });
    var seats = { a1:[40,32], a2:[30,18], a3:[25,21], a4:[5,3], a5:[10,2], a6:[25,9] };
    data.apps.forEach(function (a) { var v = seats[a.id] || [0,0]; a.seats = v[0]; a.used = v[1]; });
    return data;
  }

  var APPLE_STEPS = ["ap_step1", "ap_step2", "ap_step3", "ap_step4", "ap_step5"];
  var ANDROID_STEPS = ["an_step1", "an_step2", "an_step3", "an_step4", "an_step5"];

  function isDangerous(cmd) { return DANGEROUS_COMMANDS.indexOf(cmd) !== -1; }

  /* Double confirmation for dangerous commands: acknowledgement + typed word.
     Non-dangerous commands pass without either. */
  function validateCommand(input) {
    if (!input || COMMANDS.indexOf(input.command) === -1) return { ok: false, reason: "unknown_command" };
    if (!input.deviceId) return { ok: false, reason: "no_device" };
    if (isDangerous(input.command)) {
      if (!input.acknowledged) return { ok: false, reason: "ack_required" };
      var typed = String(input.typed || "").trim();
      var word = String(input.confirmWord || "").trim();
      if (!word || typed !== word) return { ok: false, reason: "confirm_word_mismatch" };
    }
    return { ok: true, reason: "" };
  }

  function queueCommand(state, input, nowIso) {
    var v = validateCommand(input);
    if (!v.ok) return v;
    var entry = {
      id: "q" + (state.queue.length + 1) + "-" + Date.parse(nowIso || new Date().toISOString()),
      command: input.command, deviceId: input.deviceId,
      queuedAt: nowIso || new Date().toISOString(), status: "queued_demo"
    };
    state.queue.push(entry);
    return { ok: true, entry: entry };
  }

  var COMPLIANCE_RULES = [
    { id: "encryption", labelKey: "rule_encryption", test: function (d) { return d.encrypted === true; } },
    { id: "os_recent", labelKey: "rule_os_recent", test: function (d) { return d.osAgeMajor <= 2; } },
    { id: "password", labelKey: "rule_password", test: function (d) { return d.passcode === true; } },
    { id: "seen_recent", labelKey: "rule_seen_recent", test: function (d) { return d.lastSeenMin <= 7 * 24 * 60; } },
    { id: "battery", labelKey: "rule_battery", test: function (d) { return d.battery >= 20; } }
  ];

  function complianceFor(device) {
    return COMPLIANCE_RULES.map(function (r) { return { ruleId: r.id, labelKey: r.labelKey, pass: r.test(device) }; });
  }
  function complianceSummary(devices) {
    return COMPLIANCE_RULES.map(function (r) {
      var pass = devices.filter(function (d) { return r.test(d); }).length;
      return { ruleId: r.id, labelKey: r.labelKey, pass: pass, total: devices.length };
    });
  }
  function needsAttention(d) {
    return d.compliance !== "ok" || d.battery < 20 || d.lastSeenMin > 7 * 24 * 60;
  }
  function filterDevices(devices, opts) {
    opts = opts || {};
    var q = String(opts.query || "").toLowerCase();
    return devices.filter(function (d) {
      if (opts.platform && opts.platform !== "all" && d.platform !== opts.platform) return false;
      if (!q) return true;
      return (d.name + " " + d.model + " " + d.os).toLowerCase().indexOf(q) !== -1;
    });
  }
  function certDaysRemaining(expiryIso, todayIso) {
    if (!expiryIso) return null;
    var exp = Date.parse(expiryIso + "T00:00:00Z");
    var today = Date.parse((todayIso || new Date().toISOString().slice(0, 10)) + "T00:00:00Z");
    if (isNaN(exp) || isNaN(today)) return null;
    return Math.round((exp - today) / 86400000);
  }
  function csvEscape(v) {
    var s = String(v == null ? "" : v);
    if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }
  function devicesToCsv(devices, headers) {
    var cols = ["id", "name", "model", "platform", "os", "battery", "status", "compliance", "groupId", "owner", "supervised", "lastSeenMin"];
    var lines = [(headers || cols).map(csvEscape).join(",")];
    devices.forEach(function (d) { lines.push(cols.map(function (c) { return csvEscape(d[c]); }).join(",")); });
    return lines.join("\n") + "\n";
  }
  function exportJson(state) {
    return JSON.stringify({ app: "fleetmate-hk", version: VERSION, exportedAt: new Date().toISOString(), data: state }, null, 2);
  }
  function parseImport(text) {
    try {
      var obj = JSON.parse(text);
      var data = obj && obj.data ? obj.data : obj;
      if (!data || !Array.isArray(data.devices) || !Array.isArray(data.groups) || !Array.isArray(data.policies)) return null;
      if (!Array.isArray(data.apps)) data.apps = [];
      if (!Array.isArray(data.queue)) data.queue = [];
      if (!Array.isArray(data.audit)) data.audit = [];
      if (typeof data.certExpiry !== "string") data.certExpiry = "";
      ["loans","repairs","schedules","supportAccess","timeline","tenants"].forEach(function (k) {
        if (!Array.isArray(data[k])) data[k] = [];
      });
      return data;
    } catch (e) { return null; }
  }
  function addAudit(state, actionKey, detail, nowIso) {
    state.audit.unshift({ time: nowIso || new Date().toISOString(), actorKey: "actor_admin", actionKey: actionKey, detail: String(detail || "") });
    if (state.audit.length > 200) state.audit.length = 200;
  }


  var SCENARIOS = ["school", "company", "ngo", "saas"];
  var ROLES = [
    { id: "super", nameKey: "role_super", descKey: "role_super_desc", scope: "platform" },
    { id: "org_admin", nameKey: "role_org_admin", descKey: "role_org_admin_desc", scope: "tenant" },
    { id: "it", nameKey: "role_it", descKey: "role_it_desc", scope: "tenant" },
    { id: "teacher", nameKey: "role_teacher", descKey: "role_teacher_desc", scope: "group" },
    { id: "auditor", nameKey: "role_auditor", descKey: "role_auditor_desc", scope: "tenant_readonly" }
  ];
  function inScenario(item, scenario) {
    if (!scenario || scenario === "all") return true;
    return Array.isArray(item.scenarios) && item.scenarios.indexOf(scenario) !== -1;
  }
  function devicesInScenario(state, scenario) {
    if (!scenario || scenario === "all") return state.devices;
    var gids = state.groups.filter(function (g) { return inScenario(g, scenario); }).map(function (g) { return g.id; });
    return state.devices.filter(function (d) { return gids.indexOf(d.groupId) !== -1; });
  }

  /* ---- v0.2 operations logic (pure, testable) ---- */
  function dateOnly(iso) { return String(iso || "").slice(0, 10); }
  function daysBetween(fromIso, toIso) {
    var a = Date.parse(dateOnly(fromIso) + "T00:00:00Z"), b = Date.parse(dateOnly(toIso) + "T00:00:00Z");
    if (isNaN(a) || isNaN(b)) return null;
    return Math.round((b - a) / 86400000);
  }
  function overdueLoans(loans, todayIso) {
    var today = dateOnly(todayIso || new Date().toISOString());
    return (loans || []).filter(function (l) { return !l.returned && l.due && l.due < today; });
  }
  function activeLoanFor(loans, deviceId) {
    return (loans || []).find(function (l) { return l.deviceId === deviceId && !l.returned; }) || null;
  }
  function borrowDevice(state, input) {
    if (!input || !input.deviceId) return { ok: false, reason: "no_device" };
    if (!String(input.borrower || "").trim()) return { ok: false, reason: "no_borrower" };
    if (!input.due || isNaN(Date.parse(input.due))) return { ok: false, reason: "no_due" };
    if (activeLoanFor(state.loans, input.deviceId)) return { ok: false, reason: "already_on_loan" };
    var loan = { id: "loan" + (state.loans.length + 1) + "-" + Date.now(), deviceId: input.deviceId,
      borrower: String(input.borrower).trim(), due: dateOnly(input.due), returned: false, damage: "" };
    state.loans.push(loan);
    return { ok: true, loan: loan };
  }
  function returnDevice(state, loanId, damage) {
    var loan = (state.loans || []).find(function (l) { return l.id === loanId; });
    if (!loan || loan.returned) return { ok: false, reason: "not_on_loan" };
    loan.returned = true; loan.damage = String(damage || "").trim();
    return { ok: true, loan: loan };
  }
  function warrantyStatus(device, todayIso) {
    if (!device.asset || !device.asset.warranty) return { state: "none", days: null };
    var days = daysBetween(todayIso || new Date().toISOString(), device.asset.warranty);
    if (days === null) return { state: "none", days: null };
    if (days < 0) return { state: "expired", days: days };
    if (days <= 90) return { state: "expiring", days: days };
    return { state: "ok", days: days };
  }
  /* Policy preview: affected devices + conflicts, before anything is queued */
  function policyPreview(state, policyId, groupId) {
    var policy = state.policies.find(function (p) { return p.id === policyId; });
    var group = state.groups.find(function (g) { return g.id === groupId; });
    if (!policy || !group) return null;
    var affected = state.devices.filter(function (d) { return d.groupId === groupId; });
    var conflicts = [];
    affected.forEach(function (d) {
      if (policy.platforms.indexOf(d.platform) === -1)
        conflicts.push({ deviceId: d.id, deviceName: d.name, kind: "platform_unsupported" });
      if (policy.reqKey === "req_supervised" && d.platform !== "android" && !d.supervised)
        conflicts.push({ deviceId: d.id, deviceName: d.name, kind: "needs_supervised" });
      if (policy.reqKey === "req_device_owner" && d.owner === "byod")
        conflicts.push({ deviceId: d.id, deviceName: d.name, kind: "byod_not_device_owner" });
      if (policy.reqKey === "req_work_profile" && d.owner !== "byod")
        conflicts.push({ deviceId: d.id, deviceName: d.name, kind: "not_byod" });
      if (d.status === "offline")
        conflicts.push({ deviceId: d.id, deviceName: d.name, kind: "device_offline" });
    });
    if (group.policyId && group.policyId !== policyId)
      conflicts.push({ deviceId: "", deviceName: "", kind: "replaces_existing", existingPolicyId: group.policyId });
    return { policy: policy, group: group, affected: affected, conflicts: conflicts,
      blocking: conflicts.filter(function (c) { return c.kind !== "device_offline" && c.kind !== "replaces_existing"; }).length };
  }
  function scheduleActiveAt(schedule, dayOfWeek, hhmm) {
    if (!schedule || !schedule.enabled) return false;
    if (schedule.days.indexOf(dayOfWeek) === -1 && !(schedule.start > schedule.end && schedule.days.indexOf((dayOfWeek + 6) % 7) !== -1)) return false;
    if (schedule.start <= schedule.end) return hhmm >= schedule.start && hhmm < schedule.end;
    return hhmm >= schedule.start || hhmm < schedule.end; /* overnight window */
  }
  function isQuietHour(hour, start, end) {
    if (start === end) return false;
    if (start < end) return hour >= start && hour < end;
    return hour >= start || hour < end;
  }
  /* Notifications: merged + de-duplicated by stable key */
  function buildNotifications(state, todayIso) {
    var today = dateOnly(todayIso || new Date().toISOString());
    var map = {};
    function add(key, type, level, titleKey, detail) {
      if (map[key]) return; /* dedupe */
      map[key] = { key: key, type: type, level: level, titleKey: titleKey, detail: detail || "" };
    }
    var certDays = certDaysRemaining(state.certExpiry, today);
    if (certDays !== null && certDays <= 30)
      add("cert-expiry", "cert", certDays < 0 ? "fail" : "warn", certDays < 0 ? "notif_cert_expired" : "notif_cert_expiring", String(Math.abs(certDays)));
    state.devices.forEach(function (d) {
      if (d.lastSeenMin > 7 * 24 * 60) add("offline-" + d.id, "offline", "fail", "notif_offline", d.name);
      else if (d.status === "offline") add("offline-" + d.id, "offline", "warn", "notif_offline", d.name);
      if (d.compliance === "fail") add("noncompliant-" + d.id, "compliance", "fail", "notif_noncompliant", d.name);
      if (d.osAgeMajor >= 2) add("update-" + d.id, "update", "warn", "notif_update", d.name + " · " + d.os);
      var w = warrantyStatus(d, today);
      if (w.state === "expired") add("warranty-" + d.id, "warranty", "warn", "notif_warranty_expired", d.name);
      else if (w.state === "expiring") add("warranty-" + d.id, "warranty", "warn", "notif_warranty_expiring", d.name);
    });
    overdueLoans(state.loans, today).forEach(function (l) {
      var d = state.devices.find(function (x) { return x.id === l.deviceId; });
      add("overdue-" + l.id, "loan", "warn", "notif_loan_overdue", (d ? d.name : l.deviceId) + " · " + l.borrower);
    });
    return Object.keys(map).map(function (k) { return map[k]; });
  }
  function shouldPopup(notifications, opts) {
    opts = opts || {};
    if (!notifications || !notifications.length) return false;
    if (opts.lowStimulus) return false; /* bell badge only */
    if (opts.snoozedDate && opts.snoozedDate === opts.today) return false;
    if (isQuietHour(opts.hour, opts.quietStart, opts.quietEnd)) return false;
    return true;
  }
  function reportSummary(state, todayIso) {
    var devs = state.devices, total = devs.length || 1;
    var compliant = devs.filter(function (d) { return d.compliance === "ok"; }).length;
    return {
      total: devs.length,
      online: devs.filter(function (d) { return d.status === "online"; }).length,
      offline: devs.filter(function (d) { return d.status === "offline"; }).length,
      compliant: compliant,
      complianceRate: Math.round(compliant / total * 100),
      attention: devs.filter(needsAttention).length,
      overdueLoans: overdueLoans(state.loans, todayIso).length,
      onLoan: (state.loans || []).filter(function (l) { return !l.returned; }).length,
      appLicenses: (state.apps || []).map(function (a) {
        return { id: a.id, name: a.name, seats: a.seats || 0, used: a.used || 0,
          pct: a.seats ? Math.round((a.used || 0) / a.seats * 100) : 0 };
      })
    };
  }
  function deviceTimeline(state, deviceId) {
    var events = (state.timeline || []).filter(function (e) { return e.deviceId === deviceId; }).slice();
    (state.queue || []).filter(function (q) { return q.deviceId === deviceId; }).forEach(function (q) {
      events.push({ deviceId: deviceId, time: q.queuedAt, kind: "command", detailKey: "cmd_" + q.command });
    });
    (state.repairs || []).filter(function (r) { return r.deviceId === deviceId; }).forEach(function (r) {
      events.push({ deviceId: deviceId, time: r.date + "T00:00:00", kind: "repair", detailKey: r.noteKey });
    });
    return events.sort(function (a, b) { return String(b.time).localeCompare(String(a.time)); });
  }
  var PILOT_ITEMS = [
    { id: "sso", nameKey: "pilot_sso", needKey: "pilot_sso_need" },
    { id: "silent_install", nameKey: "pilot_silent", needKey: "pilot_silent_need" },
    { id: "os_update", nameKey: "pilot_osupdate", needKey: "pilot_osupdate_need" },
    { id: "lost_location", nameKey: "pilot_lost", needKey: "pilot_lost_need" },
    { id: "battery_health", nameKey: "pilot_battery", needKey: "pilot_battery_need" },
    { id: "backup_restore", nameKey: "pilot_backup", needKey: "pilot_backup_need" }
  ];

  var api = {
    VERSION: VERSION, COMMANDS: COMMANDS, DANGEROUS_COMMANDS: DANGEROUS_COMMANDS,
    APPLE_STEPS: APPLE_STEPS, SCENARIOS: SCENARIOS, ROLES: ROLES, inScenario: inScenario, devicesInScenario: devicesInScenario, ANDROID_STEPS: ANDROID_STEPS, COMPLIANCE_RULES: COMPLIANCE_RULES,
    demoData: demoData, isDangerous: isDangerous, validateCommand: validateCommand,
    queueCommand: queueCommand, complianceFor: complianceFor, complianceSummary: complianceSummary,
    needsAttention: needsAttention, filterDevices: filterDevices, certDaysRemaining: certDaysRemaining,
    csvEscape: csvEscape, devicesToCsv: devicesToCsv, exportJson: exportJson,
    parseImport: parseImport, addAudit: addAudit, PILOT_ITEMS: PILOT_ITEMS,
    daysBetween: daysBetween, overdueLoans: overdueLoans, activeLoanFor: activeLoanFor,
    borrowDevice: borrowDevice, returnDevice: returnDevice, warrantyStatus: warrantyStatus,
    policyPreview: policyPreview, scheduleActiveAt: scheduleActiveAt, isQuietHour: isQuietHour,
    buildNotifications: buildNotifications, shouldPopup: shouldPopup, reportSummary: reportSummary,
    deviceTimeline: deviceTimeline
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.FleetCore = api;
})(typeof window !== "undefined" ? window : globalThis);
