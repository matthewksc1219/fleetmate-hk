/* FleetMate HK app — local demo only, zero external requests */
(function () {
  "use strict";
  var I = window.FleetI18n, C = window.FleetCore;
  var LS_KEY = "fleetmate-hk-v1", PREF_KEY = "fleetmate-hk-prefs-v1";
  var VIEWS = ["dashboard", "devices", "groups", "policies", "apps", "enroll", "compliance", "commands", "audit", "reports"];
  var ADV_VIEWS = { compliance: 1, audit: 1 };
  var prefs = loadPrefs();
  var state = loadState();
  var view = "dashboard";
  var deviceFilter = { platform: "all", query: "" };

  function loadPrefs() {
    try {
      var p = JSON.parse(localStorage.getItem(PREF_KEY) || "{}");
      return {
        lang: I.LANGS.indexOf(p.lang) !== -1 ? p.lang : "zh-Hant",
        mode: p.mode === "advanced" ? "advanced" : "general",
        font: ["normal", "large", "xlarge"].indexOf(p.font) !== -1 ? p.font : "normal",
        contrast: p.contrast === "high" ? "high" : "normal",
        motion: p.motion === "reduce" ? "reduce" : "normal",
        location: false,
        scenario: ["all","school","company","ngo","saas"].indexOf(p.scenario) !== -1 ? p.scenario : "all"
      };
    } catch (e) { return { lang: "zh-Hant", mode: "general", font: "normal", contrast: "normal", motion: "normal", location: false, scenario: "all" }; }
  }
  function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) {} }
  function loadState() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) { var s = C.parseImport(raw); if (s) return s; }
    } catch (e) {}
    return C.demoData();
  }
  function saveState() { try { localStorage.setItem(LS_KEY, C.exportJson(state)); } catch (e) {} }
  function t(key, params) { return I.t(prefs.lang, key, params); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function groupName(gid) { var g = state.groups.find(function (x) { return x.id === gid; }); return g ? t(g.nameKey) : gid; }
  function scenarioDevices() { return C.devicesInScenario(state, prefs.scenario); }
  function scenarioBar() {
    var opts = ["all"].concat(C.SCENARIOS).map(function (sc) {
      return '<option value="' + sc + '"' + (prefs.scenario === sc ? " selected" : "") + ">" + esc(sc === "all" ? t("scenario_all") : t("sc_" + sc)) + "</option>";
    }).join("");
    var desc = prefs.scenario === "all" ? "" : '<p class="hint">' + esc(t("sc_" + prefs.scenario + "_desc")) + "<br>" + esc(t("privacy_" + prefs.scenario)) + "</p>";
    return '<div class="toolbar"><label for="scenarioSelect"><strong>' + esc(t("scenario_label")) + '</strong></label>' +
      '<select id="scenarioSelect">' + opts + "</select></div>" + desc;
  }
  function tenantCard() {
    var tenant = (state.tenants && state.tenants[0]) || { nameKey: "tenant_demo", quota: 50 };
    return '<div class="card" style="margin-top:.8rem"><h3>' + esc(t("tenant_title")) + '</h3><p class="hint">' + esc(t("tenant_hint")) + "</p>" +
      "<p><strong>" + esc(t(tenant.nameKey)) + "</strong> · " + esc(t("tenant_quota")) + ": " +
      esc(t("tenant_used", { n: state.devices.length, q: tenant.quota })) + "</p><ul>" +
      C.ROLES.map(function (r) { return "<li><strong>" + esc(t(r.nameKey)) + "</strong> — " + esc(t(r.descKey)) + "</li>"; }).join("") +
      "</ul></div>";
  }
  function policyName(pid) { var p = state.policies.find(function (x) { return x.id === pid; }); return p ? t(p.nameKey) : pid; }
  function lastSeen(d) {
    if (d.lastSeenMin < 2) return t("last_seen_just");
    if (d.lastSeenMin < 60) return t("last_seen_min", { n: d.lastSeenMin });
    if (d.lastSeenMin < 1440) return t("last_seen_hour", { n: Math.round(d.lastSeenMin / 60) });
    return t("last_seen_day", { n: Math.round(d.lastSeenMin / 1440) });
  }
  function toast(msg) {
    var root = document.getElementById("toastRoot");
    root.innerHTML = '<div class="toast" role="status">' + esc(msg) + "</div>";
    setTimeout(function () { root.innerHTML = ""; }, 4200);
  }
  function audit(actionKey, detail) { C.addAudit(state, actionKey, detail); saveState(); }

  function applyPrefs() {
    var h = document.documentElement;
    h.lang = prefs.lang; h.dataset.mode = prefs.mode; h.dataset.font = prefs.font;
    h.dataset.contrast = prefs.contrast; h.dataset.motion = prefs.motion;
    document.title = t("appName");
    document.getElementById("langSelect").value = prefs.lang;
    document.getElementById("modeSelect").value = prefs.mode;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelector("nav.tabs").setAttribute("aria-label", t("main_nav_label"));
    if (prefs.mode === "general" && ADV_VIEWS[view]) view = "dashboard";
  }

  function renderTabs() {
    var bar = document.getElementById("tabBar");
    bar.innerHTML = VIEWS.map(function (v) {
      var adv = ADV_VIEWS[v] ? ' class="adv-only"' : "";
      return '<button role="tab" data-view="' + v + '"' + adv + ' aria-selected="' + (view === v) + '">' + esc(t("nav_" + v)) + "</button>";
    }).join("");
    bar.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () { view = b.dataset.view; render(); });
    });
  }

  function statCards() {
    var devs = scenarioDevices(); var total = devs.length;
    var online = devs.filter(function (d) { return d.status === "online"; }).length;
    var ok = devs.filter(function (d) { return d.compliance === "ok"; }).length;
    var att = devs.filter(C.needsAttention).length;
    return '<div class="cards">' +
      [["stat_total", total], ["stat_online", online], ["stat_compliant", ok], ["stat_attention", att]].map(function (s) {
        return '<div class="card"><div class="stat-num">' + s[1] + '</div><div class="stat-label">' + esc(t(s[0])) + "</div></div>";
      }).join("") + "</div>";
  }

  function viewDashboard() {
    var att = scenarioDevices().filter(C.needsAttention);
    var platforms = ["ipad", "android", "iphone"].map(function (p) {
      return "<li>" + esc(t("filter_" + p)) + ": " + state.devices.filter(function (d) { return d.platform === p; }).length + "</li>";
    }).join("");
    var groups = state.groups.map(function (g) {
      return "<li>" + esc(t(g.nameKey)) + ": " + state.devices.filter(function (d) { return d.groupId === g.id; }).length + "</li>";
    }).join("");
    return "<h2>" + esc(t("dash_title")) + "</h2>" + scenarioBar() + statCards() +
      '<h3>' + esc(t("dash_quick")) + '</h3><div class="btn-row">' +
      '<button class="btn" data-go="devices">' + esc(t("quick_devices")) + "</button>" +
      '<button class="btn secondary" data-go="enroll">' + esc(t("quick_enroll")) + "</button>" +
      '<button class="btn secondary adv-only" data-go="compliance">' + esc(t("quick_compliance")) + "</button>" +
      '<button class="btn secondary" data-go="reports">' + esc(t("quick_reports")) + "</button></div>" +
      '<div class="cards"><div class="card"><h3>' + esc(t("dash_attention_title")) + "</h3>" +
      (att.length ? "<ul>" + att.map(function (d) { return "<li><strong>" + esc(d.name) + "</strong> · " + esc(t("compliance_" + d.compliance)) + " · " + esc(d.battery) + "% · " + esc(lastSeen(d)) + "</li>"; }).join("") + "</ul>"
        : "<p>" + esc(t("dash_attention_none")) + "</p>") + "</div>" +
      '<div class="card"><h3>' + esc(t("dash_by_platform")) + "</h3><ul>" + platforms + "</ul></div>" +
      '<div class="card"><h3>' + esc(t("dash_by_group")) + "</h3><ul>" + groups + "</ul></div></div>" + tenantCard();
  }

  function complianceBadge(d) {
    var cls = d.compliance === "ok" ? "ok" : d.compliance === "warn" ? "warn" : "fail";
    var mark = d.compliance === "ok" ? "✓ " : d.compliance === "warn" ? "! " : "✕ ";
    return '<span class="badge ' + cls + '">' + mark + esc(t("compliance_" + d.compliance)) + "</span>";
  }
  function statusBadge(d) {
    var cls = d.status === "online" ? "ok" : "neutral";
    return '<span class="badge ' + cls + '">' + (d.status === "online" ? "● " : "○ ") + esc(t("status_" + d.status)) + "</span>";
  }

  function viewDevices() {
    var list = C.filterDevices(scenarioDevices(), deviceFilter).filter(function (d) {
      if (!deviceFilter.query) return true;
      return (d.name + " " + d.model + " " + d.os + " " + groupName(d.groupId)).toLowerCase().indexOf(deviceFilter.query.toLowerCase()) !== -1;
    });
    var rows = list.map(function (d) {
      var owner = t("owner_" + d.owner) + (d.platform !== "android" ? " · " + t(d.supervised ? "supervised_yes" : "supervised_no") : (d.owner === "byod" ? " · " + t("managed_profile") : ""));
      return "<tr><td><div class='device-name'>" + esc(d.name) + "</div><div class='device-sub'>" + esc(d.model) + "</div></td>" +
        "<td>" + esc(t("filter_" + d.platform)) + "</td><td>" + esc(d.os) + "</td>" +
        "<td>" + d.battery + esc(t("battery_unit")) + '<div class="battery-bar" aria-hidden="true"><div class="battery-fill' + (d.battery < 20 ? " low" : "") + '" style="width:' + d.battery + '%"></div></div></td>' +
        "<td>" + statusBadge(d) + "</td><td>" + complianceBadge(d) + "</td>" +
        "<td>" + esc(groupName(d.groupId)) + "</td><td>" + esc(owner) + "</td><td>" + esc(lastSeen(d)) + "</td>" +
        '<td><div class="btn-row" style="margin:0">' +
        C.COMMANDS.map(function (cmd) {
          return '<button class="btn small ' + (C.isDangerous(cmd) ? "danger" : "secondary") + '" data-cmd="' + cmd + '" data-device="' + d.id + '">' + esc(t("cmd_" + cmd)) + "</button>";
        }).join("") + "</div></td></tr>";
    }).join("");
    return "<h2>" + esc(t("devices_title")) + "</h2>" + scenarioBar() +
      '<p class="hint">' + esc(t("cmd_locate_note")) + "</p>" +
      '<div class="toolbar"><input type="search" id="devSearch" placeholder="' + esc(t("search_placeholder")) + '" value="' + esc(deviceFilter.query) + '" aria-label="' + esc(t("search_placeholder")) + '">' +
      '<select id="devPlatform" aria-label="' + esc(t("col_platform")) + '">' +
      ["all", "android", "ipad", "iphone"].map(function (p) {
        return '<option value="' + p + '"' + (deviceFilter.platform === p ? " selected" : "") + ">" + esc(t("filter_" + p)) + "</option>";
      }).join("") + "</select></div>" +
      (list.length
        ? '<div class="tablewrap"><table><thead><tr>' +
          ["col_device", "col_platform", "col_os", "col_battery", "col_status", "col_compliance", "col_group", "col_owner", "col_last_seen", "col_actions"]
            .map(function (k) { return "<th scope='col'>" + esc(t(k)) + "</th>"; }).join("") +
          "</tr></thead><tbody>" + rows + "</tbody></table></div>"
        : "<p>" + esc(t("no_results")) + "</p>");
  }

  function groupOptions(selected) {
    return state.groups.map(function (g) {
      return '<option value="' + g.id + '"' + (g.id === selected ? " selected" : "") + ">" + esc(t(g.nameKey)) + "</option>";
    }).join("");
  }

  function viewGroups() {
    return "<h2>" + esc(t("groups_title")) + "</h2>" + scenarioBar() + '</h2><p class="hint">' + esc(t("groups_hint")) + '</p><div class="cards">' +
      state.groups.filter(function (g) { return C.inScenario(g, prefs.scenario); }).map(function (g) {
        var n = state.devices.filter(function (d) { return d.groupId === g.id; }).length;
        return '<div class="card"><h3>' + esc(t(g.nameKey)) + "</h3><p>" + esc(t(g.descKey)) + "</p>" +
          "<p><strong>" + esc(t("group_devices", { n: n })) + "</strong></p>" +
          "<p>" + esc(t("group_policy")) + ": " + esc(policyName(g.policyId)) + "</p></div>";
      }).join("") + "</div>";
  }

  function viewPolicies() {
    return "<h2>" + esc(t("policies_title")) + "</h2>" + scenarioBar() + '</h2><p class="hint">' + esc(t("policies_hint")) + '</p><div class="cards">' +
      state.policies.filter(function (p) { return C.inScenario(p, prefs.scenario); }).map(function (p) {
        return '<div class="card"><h3>' + esc(t(p.nameKey)) + "</h3><p>" + esc(t(p.descKey)) + "</p>" +
          "<p>" + esc(t("policy_platform")) + ": " + p.platforms.map(function (x) { return esc(t("filter_" + x)); }).join(" / ") + "</p>" +
          "<p>" + esc(t("policy_requires")) + ": " + esc(t(p.reqKey)) + "</p>" +
          '<div class="field"><label for="pol-' + p.id + '">' + esc(t("select_group_label")) + '</label>' +
          '<select id="pol-' + p.id + '">' + groupOptions(state.groups[0].id) + "</select></div>" +
          '<button class="btn" data-apply-policy="' + p.id + '">' + esc(t("policy_apply")) + "</button></div>";
      }).join("") + "</div>";
  }

  function viewApps() {
    return "<h2>" + esc(t("apps_title")) + '</h2><p class="hint">' + esc(t("apps_hint")) + '</p><div class="cards">' +
      state.apps.map(function (a) {
        return '<div class="card"><h3>' + esc(a.name) + "</h3>" +
          "<p>" + esc(t(a.catKey)) + " · " + esc(t("app_version", { v: a.version })) + "</p>" +
          "<p>" + a.platforms.map(function (x) { return esc(t("filter_" + x)); }).join(" / ") + "</p>" +
          '<div class="field"><label for="app-' + a.id + '">' + esc(t("select_group_label")) + '</label>' +
          '<select id="app-' + a.id + '">' + groupOptions(state.groups[0].id) + "</select></div>" +
          '<button class="btn" data-assign-app="' + a.id + '">' + esc(t("app_assign")) + "</button></div>";
      }).join("") + "</div>";
  }

  function certStatus() {
    var days = C.certDaysRemaining(state.certExpiry);
    if (days === null) return t("cert_none");
    if (days < 0) return t("cert_expired", { n: -days });
    return t("cert_days", { n: days });
  }

  function viewEnroll() {
    function steps(keys) {
      return '<ol class="steps">' + keys.map(function (k, i) {
        return "<li><strong>" + esc(t("step", { n: i + 1 })) + "</strong> — " + esc(t(k)) + "</li>";
      }).join("") + "</ol>";
    }
    return "<h2>" + esc(t("enroll_title")) + '</h2><p class="hint">' + esc(t("enroll_hint")) + "</p>" +
      '<div class="cards"><div class="card"><h3>' + esc(t("enroll_apple")) + "</h3>" + steps(C.APPLE_STEPS) + "</div>" +
      '<div class="card"><h3>' + esc(t("enroll_android")) + "</h3>" + steps(C.ANDROID_STEPS) + "</div></div>" +
      '<div class="card" style="margin-top:.8rem"><h3>' + esc(t("cert_title")) + '</h3><p class="hint">' + esc(t("cert_hint")) + "</p>" +
      '<div class="field"><label for="certDate">' + esc(t("cert_expiry")) + '</label>' +
      '<input type="date" id="certDate" value="' + esc(state.certExpiry) + '"></div>' +
      '<div class="btn-row"><button class="btn" id="certSave">' + esc(t("cert_save")) + "</button></div>" +
      '<p aria-live="polite"><strong>' + esc(certStatus()) + "</strong></p></div>";
  }

  function viewCompliance() {
    var summary = C.complianceSummary(state.devices);
    return "<h2>" + esc(t("compliance_title")) + '</h2><p class="hint">' + esc(t("compliance_hint")) + "</p>" +
      '<div class="btn-row"><button class="btn" id="runCompliance">' + esc(t("compliance_run")) + "</button></div>" +
      '<div class="tablewrap"><table><thead><tr><th scope="col">' + esc(t("compliance_title")) + "</th><th scope='col'>" +
      esc(t("pass")) + " / " + esc(t("stat_total")) + "</th><th scope='col'>" + esc(t("col_status")) + "</th></tr></thead><tbody>" +
      summary.map(function (s) {
        var allPass = s.pass === s.total;
        return "<tr><td>" + esc(t(s.labelKey)) + "</td><td>" + s.pass + " / " + s.total + "</td><td>" +
          '<span class="badge ' + (allPass ? "ok" : "warn") + '">' + (allPass ? "✓ " + esc(t("pass")) : "! " + esc(t("fail"))) + "</span></td></tr>";
      }).join("") + "</tbody></table></div>";
  }

  function viewCommands() {
    var rows = state.queue.map(function (q) {
      var d = state.devices.find(function (x) { return x.id === q.deviceId; });
      return "<tr><td>" + esc(t("cmd_" + q.command)) + "</td><td>" + esc(d ? d.name : q.deviceId) + "</td><td>" +
        esc(new Date(q.queuedAt).toLocaleString(prefs.lang)) + "</td><td>" +
        '<span class="badge neutral">' + esc(t("queue_status_queued")) + "</span></td></tr>";
    }).join("");
    return "<h2>" + esc(t("commands_title")) + '</h2><p class="hint">' + esc(t("commands_hint")) + " " + esc(t("demoBanner")) + "</p>" +
      (state.queue.length
        ? '<div class="tablewrap"><table><thead><tr>' + ["col_command", "col_target", "col_queued_at", "col_queue_status"]
            .map(function (k) { return "<th scope='col'>" + esc(t(k)) + "</th>"; }).join("") +
          "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
          '<div class="btn-row"><button class="btn secondary" id="clearQueue">' + esc(t("queue_clear")) + "</button></div>"
        : "<p>" + esc(t("queue_empty")) + "</p>");
  }

  function viewAudit() {
    var rows = state.audit.map(function (a) {
      return "<tr><td>" + esc(new Date(a.time).toLocaleString(prefs.lang)) + "</td><td>" + esc(t(a.actorKey)) +
        "</td><td>" + esc(t(a.actionKey)) + "</td><td>" + esc(a.detail) + "</td></tr>";
    }).join("");
    return "<h2>" + esc(t("audit_title")) + '</h2><p class="hint">' + esc(t("audit_hint")) + "</p>" +
      (state.audit.length
        ? '<div class="tablewrap"><table><thead><tr>' + ["col_time", "col_actor", "col_action", "col_detail"]
            .map(function (k) { return "<th scope='col'>" + esc(t(k)) + "</th>"; }).join("") +
          "</tr></thead><tbody>" + rows + "</tbody></table></div>"
        : "<p>" + esc(t("audit_empty")) + "</p>");
  }

  function toggleRow(id, labelKey, desc, isOn) {
    return '<div class="toggle-row"><div><strong>' + esc(t(labelKey)) + "</strong>" +
      (desc ? '<div class="desc">' + esc(desc) + "</div>" : "") + "</div>" +
      '<button class="btn secondary" data-toggle="' + id + '" aria-pressed="' + isOn + '">' +
      esc(isOn ? t("on") : t("off")) + "</button></div>";
  }

  function viewReports() {
    return "<h2>" + esc(t("reports_title")) + "</h2>" +
      '<div class="btn-row"><button class="btn" id="exportCsv">' + esc(t("export_csv")) + "</button>" +
      '<button class="btn secondary" id="exportJson">' + esc(t("export_json")) + "</button>" +
      '<button class="btn secondary" id="resetDemo">' + esc(t("reset_demo")) + "</button></div>" +
      '<div class="field"><label for="importFile">' + esc(t("import_json")) + '</label>' +
      '<input type="file" id="importFile" accept=".json,application/json">' +
      '<p class="hint">' + esc(t("import_hint")) + "</p></div>" +
      "<h3>" + esc(t("settings_title")) + "</h3>" +
      '<div class="field"><label for="fontSelect">' + esc(t("set_font")) + '</label><select id="fontSelect">' +
      ["normal", "large", "xlarge"].map(function (f) {
        return '<option value="' + f + '"' + (prefs.font === f ? " selected" : "") + ">" + esc(t("font_" + f)) + "</option>";
      }).join("") + "</select></div>" +
      toggleRow("contrast", "set_contrast", "", prefs.contrast === "high") +
      toggleRow("motion", "set_motion", "", prefs.motion === "reduce") +
      toggleRow("location", "set_location", t("set_location_hint"), prefs.location);
  }

  var RENDERERS = {
    dashboard: viewDashboard, devices: viewDevices, groups: viewGroups, policies: viewPolicies,
    apps: viewApps, enroll: viewEnroll, compliance: viewCompliance, commands: viewCommands,
    audit: viewAudit, reports: viewReports
  };

  function download(name, content, type) {
    var blob = new Blob([content], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click();
    a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 500);
  }

  function openDangerModal(cmd, device) {
    var root = document.getElementById("modalRoot");
    var word = t("danger_confirm_word");
    root.innerHTML = '<div class="modal-back"><div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="dangerTitle">' +
      '<h3 id="dangerTitle">' + esc(t("danger_title")) + "</h3>" +
      "<p>" + esc(t("danger_body", { cmd: t("cmd_" + cmd), device: device.name })) + "</p>" +
      '<label class="checkline"><input type="checkbox" id="dangerAck"><span>' + esc(t("danger_ack")) + "</span></label>" +
      '<div class="field"><label for="dangerTyped">' + esc(t("danger_type_label", { word: word })) + '</label>' +
      '<input type="text" id="dangerTyped" autocomplete="off"></div>' +
      '<p class="err" id="dangerErr" aria-live="polite"></p>' +
      '<div class="btn-row"><button class="btn secondary" id="dangerCancel">' + esc(t("danger_cancel")) + "</button>" +
      '<button class="btn danger" id="dangerOk">' + esc(t("danger_confirm")) + "</button></div></div></div>";
    document.getElementById("dangerAck").focus();
    document.getElementById("dangerCancel").addEventListener("click", function () { root.innerHTML = ""; });
    document.getElementById("dangerOk").addEventListener("click", function () {
      var ack = document.getElementById("dangerAck").checked;
      var typed = document.getElementById("dangerTyped").value;
      var res = C.queueCommand(state, { command: cmd, deviceId: device.id, acknowledged: ack, typed: typed, confirmWord: word });
      if (!res.ok) {
        document.getElementById("dangerErr").textContent =
          res.reason === "ack_required" ? t("danger_err_ack") : t("danger_err_type");
        return;
      }
      audit("act_queue_command", t("cmd_" + cmd) + " → " + device.name);
      root.innerHTML = ""; toast(t("queued_ok")); render();
    });
  }

  function bindView() {
    document.querySelectorAll("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { view = b.dataset.go; render(); });
    });
    var scSel = document.getElementById("scenarioSelect");
    if (scSel) scSel.addEventListener("change", function () { prefs.scenario = scSel.value; savePrefs(); render(); });
    var search = document.getElementById("devSearch");
    if (search) search.addEventListener("input", function () {
      deviceFilter.query = search.value;
      var pos = search.selectionStart; render();
      var s2 = document.getElementById("devSearch"); s2.focus(); s2.setSelectionRange(pos, pos);
    });
    var plat = document.getElementById("devPlatform");
    if (plat) plat.addEventListener("change", function () { deviceFilter.platform = plat.value; render(); });
    document.querySelectorAll("[data-cmd]").forEach(function (b) {
      b.addEventListener("click", function () {
        var device = state.devices.find(function (d) { return d.id === b.dataset.device; });
        if (C.isDangerous(b.dataset.cmd)) { openDangerModal(b.dataset.cmd, device); return; }
        var res = C.queueCommand(state, { command: b.dataset.cmd, deviceId: device.id });
        if (res.ok) { audit("act_queue_command", t("cmd_" + b.dataset.cmd) + " → " + device.name); toast(t("queued_ok")); render(); }
      });
    });
    document.querySelectorAll("[data-apply-policy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var pid = b.dataset.applyPolicy;
        var gid = document.getElementById("pol-" + pid).value;
        var g = state.groups.find(function (x) { return x.id === gid; });
        g.policyId = pid; audit("act_apply_policy", policyName(pid) + " → " + groupName(gid));
        toast(t("policy_applied")); render();
      });
    });
    document.querySelectorAll("[data-assign-app]").forEach(function (b) {
      b.addEventListener("click", function () {
        var app = state.apps.find(function (a) { return a.id === b.dataset.assignApp; });
        var gid = document.getElementById("app-" + app.id).value;
        audit("act_assign_app", app.name + " → " + groupName(gid));
        toast(t("app_assigned"));
      });
    });
    var certSave = document.getElementById("certSave");
    if (certSave) certSave.addEventListener("click", function () {
      state.certExpiry = document.getElementById("certDate").value || "";
      audit("act_cert_save", state.certExpiry); toast(t("cert_saved")); render();
    });
    var runC = document.getElementById("runCompliance");
    if (runC) runC.addEventListener("click", function () { audit("act_compliance_run", ""); render(); });
    var clearQ = document.getElementById("clearQueue");
    if (clearQ) clearQ.addEventListener("click", function () {
      state.queue = []; audit("act_clear_queue", ""); render();
    });
    var eCsv = document.getElementById("exportCsv");
    if (eCsv) eCsv.addEventListener("click", function () {
      var headers = ["id", "col_device", "model", "col_platform", "col_os", "col_battery", "col_status", "col_compliance", "col_group", "col_owner", "supervised", "col_last_seen"]
        .map(function (k) { return k.indexOf("col_") === 0 ? t(k) : k; });
      download("fleetmate-devices.csv", "\uFEFF" + C.devicesToCsv(state.devices, headers), "text/csv;charset=utf-8");
      audit("act_export", "CSV");
    });
    var eJson = document.getElementById("exportJson");
    if (eJson) eJson.addEventListener("click", function () {
      download("fleetmate-export.json", C.exportJson(state), "application/json");
      audit("act_export", "JSON");
    });
    var reset = document.getElementById("resetDemo");
    if (reset) reset.addEventListener("click", function () {
      state = C.demoData(); saveState(); toast(t("reset_ok")); render();
    });
    var imp = document.getElementById("importFile");
    if (imp) imp.addEventListener("change", function () {
      var file = imp.files[0]; if (!file) return;
      file.text().then(function (text) {
        var data = C.parseImport(text);
        if (!data) { toast(t("import_err")); return; }
        state = data; saveState(); audit("act_import", file.name); toast(t("import_ok")); render();
      });
    });
    var fontSel = document.getElementById("fontSelect");
    if (fontSel) fontSel.addEventListener("change", function () {
      prefs.font = fontSel.value; savePrefs(); render();
    });
    document.querySelectorAll("[data-toggle]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.toggle;
        if (k === "contrast") prefs.contrast = prefs.contrast === "high" ? "normal" : "high";
        if (k === "motion") prefs.motion = prefs.motion === "reduce" ? "normal" : "reduce";
        if (k === "location") prefs.location = !prefs.location;
        savePrefs(); render();
      });
    });
  }

  function render() {
    applyPrefs(); renderTabs();
    document.getElementById("main").innerHTML =
      '<section class="view active" aria-label="' + esc(t("nav_" + view)) + '">' + RENDERERS[view]() + "</section>";
    bindView();
    if (location.hash === "#test-overflow") {
      var overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
      document.title = "OVERFLOW:" + (overflow ? "YES" : "NO") + ":" + document.documentElement.scrollWidth + "x" + window.innerWidth;
    }
  }

  document.getElementById("langSelect").addEventListener("change", function (e) {
    prefs.lang = e.target.value; savePrefs(); render();
  });
  document.getElementById("modeSelect").addEventListener("change", function (e) {
    prefs.mode = e.target.value; savePrefs(); render();
  });
  var qs = new URLSearchParams(location.search);
  if (VIEWS.indexOf(qs.get("view")) !== -1) view = qs.get("view");
  if (I.LANGS.indexOf(qs.get("lang")) !== -1) prefs.lang = qs.get("lang");
  if (qs.get("mode") === "advanced" || qs.get("mode") === "general") prefs.mode = qs.get("mode");
  if (["all","school","company","ngo","saas"].indexOf(qs.get("scenario")) !== -1) prefs.scenario = qs.get("scenario");
  document.getElementById("verLabel").textContent = C.VERSION;
  render();
})();
