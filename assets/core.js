/* FleetMate HK core: demo data + pure logic (browser + Node testable) */
(function (root) {
  "use strict";
  var VERSION = "0.1.0";
  var DANGEROUS_COMMANDS = ["lock", "lost", "wipe"];
  var COMMANDS = ["lock", "lost", "wipe", "message"];

  function demoData() {
    return {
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
      queue: [], audit: [], certExpiry: "", tenants: [{ id: "tenant-demo", nameKey: "tenant_demo", quota: 50 }]
    };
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
  var api = {
    VERSION: VERSION, COMMANDS: COMMANDS, DANGEROUS_COMMANDS: DANGEROUS_COMMANDS,
    APPLE_STEPS: APPLE_STEPS, SCENARIOS: SCENARIOS, ROLES: ROLES, inScenario: inScenario, devicesInScenario: devicesInScenario, ANDROID_STEPS: ANDROID_STEPS, COMPLIANCE_RULES: COMPLIANCE_RULES,
    demoData: demoData, isDangerous: isDangerous, validateCommand: validateCommand,
    queueCommand: queueCommand, complianceFor: complianceFor, complianceSummary: complianceSummary,
    needsAttention: needsAttention, filterDevices: filterDevices, certDaysRemaining: certDaysRemaining,
    csvEscape: csvEscape, devicesToCsv: devicesToCsv, exportJson: exportJson,
    parseImport: parseImport, addAudit: addAudit
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.FleetCore = api;
})(typeof window !== "undefined" ? window : globalThis);
