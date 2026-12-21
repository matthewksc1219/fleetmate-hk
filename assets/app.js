/* FleetMate HK app — local demo only, zero external requests */
(function () {
  "use strict";
  var I = window.FleetI18n, C = window.FleetCore;
  var LS_KEY = "fleetmate-hk-v1", PREF_KEY = "fleetmate-hk-prefs-v1";
  var VIEWS = ["dashboard", "devices", "ops", "groups", "policies", "apps", "scenarios", "enroll", "compliance", "commands", "audit", "reports", "pilot", "notifications"];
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
        notifLow: p.notifLow !== false,
        quietStart: typeof p.quietStart === "number" ? p.quietStart : 22,
        quietEnd: typeof p.quietEnd === "number" ? p.quietEnd : 7,
        snoozeDate: typeof p.snoozeDate === "string" ? p.snoozeDate : "",
        scenario: ["all","school","company","ngo","saas"].indexOf(p.scenario) !== -1 ? p.scenario : "all"
      };
    } catch (e) { return { lang: "zh-Hant", mode: "general", font: "normal", contrast: "normal", motion: "normal", location: false, notifLow: true, quietStart: 22, quietEnd: 7, snoozeDate: "", scenario: "all" }; }
  }
  function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) {} }
  function loadState() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) { var s = C.parseImport(raw); if (s) {
        var fresh = C.demoData();
        ["loans","repairs","schedules","supportAccess","timeline","tenants"].forEach(function (k) {
          if (!s[k] || !s[k].length) s[k] = fresh[k];
        });
        s.devices.forEach(function (d) { if (!d.asset) { var f = fresh.devices.find(function (x) { return x.id === d.id; }); d.asset = f ? f.asset : { purchase: "", warranty: "", serial: "", retired: false }; } });
        s.apps.forEach(function (a) { if (typeof a.seats !== "number") { var f = fresh.apps.find(function (x) { return x.id === a.id; }); a.seats = f ? f.seats : 0; a.used = f ? f.used : 0; } });
        return s;
      } }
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
      '<button class="btn secondary" data-go="ops">' + esc(t("quick_ops")) + "</button>" +
      '<button class="btn secondary" data-go="scenarios">' + esc(t("quick_scenarios")) + "</button>" +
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
        '<button class="btn small secondary" data-detail="' + d.id + '">' + esc(t("detail_btn")) + "</button>" +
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
    var r = C.reportSummary(state);
    var centre = "<h3>" + esc(t("report_center_title")) + '</h3><div class="cards">' +
      [["report_compliance_rate", r.complianceRate + "%"], ["report_offline", r.offline],
       ["report_on_loan", r.onLoan], ["report_overdue", r.overdueLoans]].map(function (x) {
        return '<div class="card"><div class="stat-num">' + x[1] + '</div><div class="stat-label">' + esc(t(x[0])) + "</div></div>";
      }).join("") + '</div><div class="btn-row"><button class="btn" id="onePager">' + esc(t("report_onepage")) + "</button>" +
      '<button class="btn secondary" id="exportSummaryCsv">' + esc(t("report_csv_summary")) + '</button></div>' +
      '<div class="card"><h3>' + esc(t("report_app_licenses")) + "</h3>" +
      r.appLicenses.map(function (a) {
        return "<p><strong>" + esc(a.name) + "</strong> · " + esc(t("report_seats", { u: a.used, s: a.seats, p: a.pct })) +
          '</p><div class="progress" aria-hidden="true"><div style="width:' + Math.min(a.pct, 100) + '%"></div></div>';
      }).join("") + "</div>";
    return "<h2>" + esc(t("reports_title")) + "</h2>" + centre +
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


  function todayStr() { return new Date().toISOString().slice(0, 10); }
  function deviceName(id) { var d = state.devices.find(function (x) { return x.id === id; }); return d ? d.name : id; }
  function notifListHtml() {
    var list = C.buildNotifications(state, todayStr());
    if (!list.length) return "<p>" + esc(t("notif_empty")) + "</p>";
    return list.map(function (n) {
      var title = t(n.titleKey, { n: n.detail });
      return '<div class="notif-item"><span class="badge ' + (n.level === "fail" ? "fail" : "warn") + '">' +
        (n.level === "fail" ? "✕" : "!") + "</span><div><strong>" + esc(title) + "</strong>" +
        (n.detail && n.type !== "cert" ? '<div class="hint" style="margin:0">' + esc(n.detail) + "</div>" : "") + "</div></div>";
    }).join("");
  }
  function viewNotifications() {
    return "<h2>" + esc(t("notif_title")) + '</h2><p class="hint">' + esc(t("notif_hint")) + '</p>' +
      '<div class="card">' + notifListHtml() + "</div>" +
      toggleRow("notifLow", "notif_low_stimulus", t("notif_low_hint"), prefs.notifLow) +
      '<div class="card"><h3>' + esc(t("notif_quiet")) + '</h3><div class="toolbar">' +
      '<label>' + esc(t("notif_quiet_start")) + ' <input type="number" id="quietStart" min="0" max="23" value="' + prefs.quietStart + '"></label>' +
      '<label>' + esc(t("notif_quiet_end")) + ' <input type="number" id="quietEnd" min="0" max="23" value="' + prefs.quietEnd + '"></label>' +
      '<button class="btn secondary" id="quietSave">' + esc(t("cert_save")) + "</button>" +
      '<button class="btn secondary" id="snoozeToday">' + esc(t("notif_snooze_today")) + "</button></div></div>";
  }
  function viewOps() {
    var overdue = C.overdueLoans(state.loans, todayStr());
    var available = state.devices.filter(function (d) { return !C.activeLoanFor(state.loans, d.id) && !(d.asset && d.asset.retired); });
    var loanForm = '<div class="field"><label for="loanDevice">' + esc(t("loan_device")) + '</label><select id="loanDevice">' +
      available.map(function (d) { return '<option value="' + d.id + '">' + esc(d.name) + " (" + d.id + ")</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label for="loanBorrower">' + esc(t("loan_borrower")) + '</label><input type="text" id="loanBorrower" autocomplete="off"></div>' +
      '<div class="field"><label for="loanDue">' + esc(t("loan_due")) + '</label><input type="date" id="loanDue"></div>' +
      '<div class="field"><label for="loanQr">' + esc(t("loan_qr_label")) + '</label><input type="text" id="loanQr" autocomplete="off">' +
      '<p class="hint">' + esc(t("loan_qr_note")) + '</p></div><div class="btn-row">' +
      '<button class="btn secondary" id="loanQrBtn">' + esc(t("loan_qr_btn")) + "</button>" +
      '<button class="btn" id="loanBorrowBtn">' + esc(t("loan_borrow_btn")) + '</button></div><p class="err" id="loanErr" aria-live="polite"></p>';
    var active = state.loans.filter(function (l) { return !l.returned; });
    var loanRows = active.map(function (l) {
      var od = l.due < todayStr();
      return "<tr><td><strong>" + esc(deviceName(l.deviceId)) + "</strong></td><td>" + esc(l.borrower) + "</td><td>" +
        esc(l.due) + (od ? ' <span class="badge fail">! ' + esc(t("loan_overdue_title")) + "</span>" : "") + "</td>" +
        '<td><input type="text" id="dmg-' + l.id + '" placeholder="' + esc(t("loan_damage")) + '" aria-label="' + esc(t("loan_damage")) + '"></td>' +
        '<td><button class="btn small" data-return-loan="' + l.id + '">' + esc(t("loan_return_btn")) + "</button></td></tr>";
    }).join("");
    var history = state.loans.filter(function (l) { return l.returned; }).map(function (l) {
      return "<li><strong>" + esc(deviceName(l.deviceId)) + "</strong> · " + esc(l.borrower) + " · " + esc(t("loan_returned")) +
        (l.damage ? " · " + esc(t("loan_damage_label")) + ": " + esc(l.damage) : "") + "</li>";
    }).join("");
    var assetRows = state.devices.map(function (d) {
      var w = C.warrantyStatus(d, todayStr());
      var a = d.asset || {};
      return "<tr><td><strong>" + esc(d.name) + '</strong><div class="device-sub">' + esc(a.serial || "") + "</div></td><td>" +
        esc(a.purchase || "—") + "</td><td>" + esc(a.warranty || "—") + ' <span class="badge ' +
        (w.state === "ok" ? "ok" : w.state === "none" ? "neutral" : "warn") + '">' + esc(t("warranty_" + w.state)) + "</span></td><td>" +
        (a.retired ? '<span class="badge neutral">' + esc(t("asset_retired")) + "</span>"
          : '<button class="btn small secondary" data-label="' + d.id + '">' + esc(t("label_btn")) + "</button> " +
            '<button class="btn small secondary" data-retire="' + d.id + '">' + esc(t("asset_retire_btn")) + "</button>") + "</td></tr>";
    }).join("");
    var repairs = state.repairs.map(function (r) {
      return "<li><strong>" + esc(deviceName(r.deviceId)) + "</strong> · " + esc(r.date) + " · " + esc(t(r.noteKey)) +
        " · " + esc(t(r.status === "done" ? "repair_done" : "repair_in_progress")) + "</li>";
    }).join("");
    var now = new Date();
    var hhmm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    var schedRows = state.schedules.map(function (sc) {
      var activeNow = C.scheduleActiveAt(sc, now.getDay(), hhmm);
      return '<div class="toggle-row"><div><strong>' + esc(t(sc.nameKey)) + "</strong>" +
        '<div class="desc">' + esc(t("sched_days")) + ": " + sc.days.map(function (d) { return esc(t("day_" + d)); }).join(" ") +
        " · " + esc(sc.start) + "–" + esc(sc.end) + " · " + esc(groupName(sc.groupId)) + " · " +
        esc(activeNow ? t("sched_active_now") : t("sched_inactive")) + "</div></div>" +
        '<button class="btn secondary" data-schedule="' + sc.id + '" aria-pressed="' + sc.enabled + '">' +
        esc(sc.enabled ? t("on") : t("off")) + "</button></div>";
    }).join("");
    return "<h2>" + esc(t("ops_title")) + '</h2><p class="hint">' + esc(t("ops_hint")) + "</p>" +
      '<details class="group-box" open><summary>' + esc(t("loan_title")) + '</summary><p class="hint">' + esc(t("loan_hint")) + "</p>" + loanForm +
      "<h3>" + esc(t("loan_active")) + " (" + active.length + ")</h3>" +
      (active.length ? '<div class="tablewrap"><table><thead><tr><th scope="col">' + esc(t("loan_device")) + '</th><th scope="col">' +
        esc(t("loan_borrower")) + '</th><th scope="col">' + esc(t("loan_due")) + '</th><th scope="col">' + esc(t("loan_damage_label")) +
        '</th><th scope="col">' + esc(t("col_actions")) + "</th></tr></thead><tbody>" + loanRows + "</tbody></table></div>" : "<p>—</p>") +
      "<h3>" + esc(t("loan_overdue_title")) + "</h3>" +
      (overdue.length ? "<ul>" + overdue.map(function (l) { return "<li><strong>" + esc(deviceName(l.deviceId)) + "</strong> · " + esc(l.borrower) + " · " + esc(l.due) + "</li>"; }).join("") + "</ul>"
        : "<p>" + esc(t("loan_overdue_none")) + "</p>") +
      (history ? "<h3>" + esc(t("loan_returned")) + "</h3><ul>" + history + "</ul>" : "") + "</details>" +
      '<details class="group-box"><summary>' + esc(t("asset_title")) + '</summary><p class="hint">' + esc(t("asset_hint")) + "</p>" +
      '<div class="tablewrap"><table><thead><tr><th scope="col">' + esc(t("loan_device")) + '</th><th scope="col">' + esc(t("asset_purchase")) +
      '</th><th scope="col">' + esc(t("asset_warranty")) + '</th><th scope="col">' + esc(t("col_actions")) + "</th></tr></thead><tbody>" +
      assetRows + "</tbody></table></div><h3>" + esc(t("repair_title")) + "</h3><ul>" + repairs + "</ul></details>" +
      '<details class="group-box"><summary>' + esc(t("sched_title")) + '</summary><p class="hint">' + esc(t("sched_hint")) + "</p>" + schedRows + "</details>";
  }
  function viewScenarios() {
    function card(titleKey, descKey, extra) {
      return '<div class="card"><h3>' + esc(t(titleKey)) + "</h3><p>" + esc(t(descKey)) + "</p>" + (extra || "") + "</div>";
    }
    var support = (state.supportAccess || []).map(function (r) {
      return "<p><strong>" + esc(r.tenant) + "</strong> · " + esc(t(r.status === "approved" ? "support_approved" : "support_pending")) +
        (r.status !== "approved" ? ' <button class="btn small" data-support-approve="' + r.id + '">' + esc(t("support_approve_btn")) + "</button>" : "") + "</p>";
    }).join("");
    var quotas = (state.tenants || []).map(function (tn) {
      var used = tn.id === "tenant-demo" ? state.devices.length : 0;
      var pct = tn.quota ? Math.round(used / tn.quota * 100) : 0;
      return "<p><strong>" + esc(t(tn.nameKey)) + "</strong> · " + esc(t(tn.planKey || "plan_standard")) + " · " +
        esc(t("tenant_used", { n: used, q: tn.quota })) + '</p><div class="progress" aria-hidden="true"><div style="width:' + pct + '%"></div></div>';
    }).join("");
    return "<h2>" + esc(t("scen_title")) + '</h2><p class="hint">' + esc(t("scen_hint")) + "</p>" + scenarioBar() +
      "<h3>" + esc(t("sc_school")) + '</h3><div class="cards">' +
      card("school_shared", "school_shared_desc") + card("school_webfilter", "school_webfilter_desc") +
      card("school_screentime", "school_screentime_desc") +
      card("school_parent_sheet", "school_parent_desc", '<button class="btn secondary" id="parentSheet">' + esc(t("report_onepage")) + "</button>") + "</div>" +
      "<h3>" + esc(t("sc_company")) + '</h3><div class="cards">' +
      card("company_templates", "company_templates_desc") +
      card("company_offboard", "company_offboard_desc", [1,2,3,4].map(function (i) {
        return '<label class="checkline"><input type="checkbox"><span>' + esc(t("offboard_" + i)) + "</span></label>";
      }).join("")) +
      card("company_byod_dash", "company_byod_desc") + "</div>" +
      "<h3>" + esc(t("sc_ngo")) + '</h3><div class="cards">' +
      card("ngo_worship", "ngo_worship_desc") + card("ngo_kiosk_sched", "ngo_kiosk_desc") +
      card("ngo_handover", "ngo_handover_desc") + "</div>" +
      "<h3>" + esc(t("sc_saas")) + '</h3><div class="cards">' +
      card("saas_wizard", "saas_wizard_desc") +
      card("saas_quota", "tenant_hint", quotas) +
      card("saas_support", "saas_support_desc",
        (support || "<p>" + esc(t("support_none")) + "</p>") +
        '<div class="btn-row"><button class="btn secondary" id="supportRequest">' + esc(t("support_request_btn")) + "</button></div>") + "</div>";
  }
  function viewPilot() {
    return "<h2>" + esc(t("pilot_title")) + '</h2><p class="hint">' + esc(t("pilot_hint")) + '</p><div class="cards">' +
      C.PILOT_ITEMS.map(function (item) {
        return '<div class="card"><h3>' + esc(t(item.nameKey)) + '</h3><p><span class="badge warn">! ' +
          esc(t("pilot_status_pending")) + "</span></p><p>" + esc(t(item.needKey)) + "</p></div>";
      }).join("") + '</div><div class="card" style="margin-top:.8rem"><h3>' + esc(t("never_title")) +
      "</h3><p>" + esc(t("never_body")) + "</p></div>";
  }
  function openInfoModal(title, bodyHtml, printBtn) {
    var root = document.getElementById("modalRoot");
    root.innerHTML = '<div class="modal-back"><div class="modal" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      "<h3>" + esc(title) + "</h3>" + bodyHtml +
      '<div class="btn-row">' + (printBtn ? '<button class="btn" id="modalPrint">' + esc(printBtn) + "</button>" : "") +
      '<button class="btn secondary" id="modalClose">' + esc(t("close_btn")) + "</button></div></div></div>";
    document.getElementById("modalClose").addEventListener("click", function () { root.innerHTML = ""; });
    var pb = document.getElementById("modalPrint");
    if (pb) pb.addEventListener("click", function () { window.print(); });
    document.getElementById("modalClose").focus();
  }
  function openDeviceDetail(device) {
    var events = C.deviceTimeline(state, device.id);
    var a = device.asset || {};
    var body = "<p><strong>" + esc(device.model) + "</strong> · " + esc(device.os) + " · " + esc(groupName(device.groupId)) + "</p>" +
      "<p>" + esc(t("asset_serial")) + ": " + esc(a.serial || "—") + " · " + esc(t("asset_purchase")) + ": " + esc(a.purchase || "—") +
      " · " + esc(t("asset_warranty")) + ": " + esc(a.warranty || "—") + "</p>" +
      "<h4>" + esc(t("timeline_title")) + '</h4><ul class="timeline">' +
      (events.length ? events.map(function (e) {
        return "<li><time>" + esc(new Date(e.time).toLocaleString(prefs.lang)) + "</time><strong>" +
          esc(t("tl_kind_" + e.kind)) + "</strong> — " + esc(t(e.detailKey)) + "</li>";
      }).join("") : "<li>—</li>") + "</ul>";
    openInfoModal(t("detail_title") + " · " + device.name, body, "");
  }
  function openPolicyPreview(pid, gid) {
    var prev = C.policyPreview(state, pid, gid);
    if (!prev) return;
    var body = "<p><strong>" + esc(t(prev.policy.nameKey)) + "</strong> → " + esc(groupName(gid)) + "</p>" +
      "<p>" + esc(t("policy_preview_affected", { n: prev.affected.length })) + ": " +
      esc(prev.affected.map(function (d) { return d.name; }).join(", ") || "—") + "</p>" +
      "<h4>" + esc(t("policy_preview_conflicts")) + "</h4>" +
      (prev.conflicts.length ? "<ul>" + prev.conflicts.map(function (c) {
        return "<li>" + (c.deviceName ? "<strong>" + esc(c.deviceName) + "</strong> · " : "") + esc(t("conflict_" + c.kind)) + "</li>";
      }).join("") + "</ul>" : "<p>" + esc(t("policy_preview_none")) + "</p>") +
      (prev.blocking ? '<p class="err">' + esc(t("policy_preview_blocking", { n: prev.blocking })) + "</p>" : "") +
      '<div class="btn-row"><button class="btn" id="policyConfirm">' + esc(t("policy_preview_confirm")) + "</button></div>";
    openInfoModal(t("policy_preview_title"), body, "");
    document.getElementById("policyConfirm").addEventListener("click", function () {
      var g = state.groups.find(function (x) { return x.id === gid; });
      g.policyId = pid; audit("act_apply_policy", policyName(pid) + " → " + groupName(gid));
      document.getElementById("modalRoot").innerHTML = "";
      toast(t("policy_applied")); render();
    });
  }
  var popupShown = false;
  function maybePopup() {
    if (popupShown) return;
    var list = C.buildNotifications(state, todayStr());
    var ok = C.shouldPopup(list, { lowStimulus: prefs.notifLow, snoozedDate: prefs.snoozeDate,
      today: todayStr(), hour: new Date().getHours(), quietStart: prefs.quietStart, quietEnd: prefs.quietEnd });
    if (!ok) return;
    popupShown = true;
    var root = document.getElementById("modalRoot");
    root.innerHTML = '<div class="modal-back"><div class="modal" role="alertdialog" aria-modal="true" aria-label="' + esc(t("notif_title")) + '">' +
      "<h3>" + esc(t("notif_popup_title", { n: list.length })) + "</h3>" + notifListHtml() +
      '<div class="btn-row"><button class="btn" id="popupView">' + esc(t("notif_view")) + "</button>" +
      '<button class="btn secondary" id="popupSnooze">' + esc(t("notif_snooze_today")) + "</button>" +
      '<button class="btn secondary" id="popupClose">' + esc(t("close_btn")) + "</button></div></div></div>";
    document.getElementById("popupView").addEventListener("click", function () { root.innerHTML = ""; view = "notifications"; render(); });
    document.getElementById("popupSnooze").addEventListener("click", function () { prefs.snoozeDate = todayStr(); savePrefs(); root.innerHTML = ""; });
    document.getElementById("popupClose").addEventListener("click", function () { root.innerHTML = ""; });
  }
  function updateBell() {
    var n = C.buildNotifications(state, todayStr()).length;
    var badge = document.getElementById("bellBadge");
    badge.textContent = n; badge.hidden = n === 0;
    document.getElementById("bellBtn").setAttribute("aria-label", t("bell_label", { n: n }));
  }

  var RENDERERS = {
    dashboard: viewDashboard, devices: viewDevices, ops: viewOps, groups: viewGroups, policies: viewPolicies,
    apps: viewApps, scenarios: viewScenarios, enroll: viewEnroll, compliance: viewCompliance, commands: viewCommands,
    audit: viewAudit, reports: viewReports, pilot: viewPilot, notifications: viewNotifications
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
        openPolicyPreview(pid, gid);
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
        if (k === "notifLow") prefs.notifLow = !prefs.notifLow;
        savePrefs(); render();
      });
    });

    document.querySelectorAll("[data-detail]").forEach(function (b) {
      b.addEventListener("click", function () {
        openDeviceDetail(state.devices.find(function (d) { return d.id === b.dataset.detail; }));
      });
    });
    var qrBtn = document.getElementById("loanQrBtn");
    if (qrBtn) qrBtn.addEventListener("click", function () {
      var code = document.getElementById("loanQr").value.trim();
      var sel = document.getElementById("loanDevice");
      var found = Array.prototype.some.call(sel.options, function (o) { return o.value === code; });
      if (found) { sel.value = code; document.getElementById("loanErr").textContent = ""; }
      else document.getElementById("loanErr").textContent = t("loan_err_qr");
    });
    var borrowBtn = document.getElementById("loanBorrowBtn");
    if (borrowBtn) borrowBtn.addEventListener("click", function () {
      var res = C.borrowDevice(state, { deviceId: document.getElementById("loanDevice").value,
        borrower: document.getElementById("loanBorrower").value, due: document.getElementById("loanDue").value });
      if (!res.ok) {
        document.getElementById("loanErr").textContent =
          res.reason === "no_borrower" ? t("loan_err_borrower") :
          res.reason === "no_due" ? t("loan_err_due") : t("loan_err_onloan");
        return;
      }
      audit("act_borrow", deviceName(res.loan.deviceId) + " → " + res.loan.borrower);
      toast(t("loan_ok")); render();
    });
    document.querySelectorAll("[data-return-loan]").forEach(function (b) {
      b.addEventListener("click", function () {
        var dmg = document.getElementById("dmg-" + b.dataset.returnLoan);
        var res = C.returnDevice(state, b.dataset.returnLoan, dmg ? dmg.value : "");
        if (res.ok) { audit("act_return", deviceName(res.loan.deviceId)); toast(t("loan_return_ok")); render(); }
      });
    });
    document.querySelectorAll("[data-retire]").forEach(function (b) {
      b.addEventListener("click", function () {
        var d = state.devices.find(function (x) { return x.id === b.dataset.retire; });
        d.asset.retired = true; audit("act_retire", d.name); toast(t("asset_retire_ok")); render();
      });
    });
    document.querySelectorAll("[data-label]").forEach(function (b) {
      b.addEventListener("click", function () {
        var d = state.devices.find(function (x) { return x.id === b.dataset.label; });
        openInfoModal(t("label_title"),
          '<div class="label-card"><div class="big">' + esc(d.name) + "</div><p>" + esc(d.model) + "</p><p>" +
          esc(t("asset_serial")) + ": " + esc(d.asset.serial) + "</p><p>" + esc(groupName(d.groupId)) +
          '</p></div><p class="hint">' + esc(t("label_note")) + "</p>", t("label_print"));
      });
    });
    document.querySelectorAll("[data-schedule]").forEach(function (b) {
      b.addEventListener("click", function () {
        var sc = state.schedules.find(function (x) { return x.id === b.dataset.schedule; });
        sc.enabled = !sc.enabled; audit("act_schedule_toggle", t(sc.nameKey)); render();
      });
    });
    var quietSave = document.getElementById("quietSave");
    if (quietSave) quietSave.addEventListener("click", function () {
      prefs.quietStart = Math.min(23, Math.max(0, parseInt(document.getElementById("quietStart").value, 10) || 0));
      prefs.quietEnd = Math.min(23, Math.max(0, parseInt(document.getElementById("quietEnd").value, 10) || 0));
      savePrefs(); toast(t("cert_saved")); render();
    });
    var snooze = document.getElementById("snoozeToday");
    if (snooze) snooze.addEventListener("click", function () { prefs.snoozeDate = todayStr(); savePrefs(); toast(t("notif_snooze_today")); });
    var parentSheet = document.getElementById("parentSheet");
    if (parentSheet) parentSheet.addEventListener("click", function () {
      openInfoModal(t("school_parent_sheet"), "<p>" + esc(t("school_parent_body")) + "</p>", t("report_print"));
    });
    var supportReq = document.getElementById("supportRequest");
    if (supportReq) supportReq.addEventListener("click", function () {
      state.supportAccess.push({ id: "sup" + Date.now(), tenant: t("tenant_demo"), status: "pending" });
      audit("act_support_request", t("tenant_demo")); render();
    });
    document.querySelectorAll("[data-support-approve]").forEach(function (b) {
      b.addEventListener("click", function () {
        var r = state.supportAccess.find(function (x) { return x.id === b.dataset.supportApprove; });
        r.status = "approved"; audit("act_support_approve", r.tenant); render();
      });
    });
    var onePager = document.getElementById("onePager");
    if (onePager) onePager.addEventListener("click", function () {
      var r = C.reportSummary(state);
      openInfoModal(t("report_onepage"),
        "<p><strong>" + esc(t("appName")) + "</strong> · " + esc(todayStr()) + "</p><ul>" +
        "<li>" + esc(t("stat_total")) + ": " + r.total + "</li>" +
        "<li>" + esc(t("report_compliance_rate")) + ": " + r.complianceRate + "%</li>" +
        "<li>" + esc(t("report_offline")) + ": " + r.offline + "</li>" +
        "<li>" + esc(t("report_on_loan")) + ": " + r.onLoan + " · " + esc(t("report_overdue")) + ": " + r.overdueLoans + "</li></ul>" +
        "<p class='hint'>" + esc(t("demoBanner")) + "</p>", t("report_print"));
    });
    var sumCsv = document.getElementById("exportSummaryCsv");
    if (sumCsv) sumCsv.addEventListener("click", function () {
      var r = C.reportSummary(state);
      var lines = [[t("stat_total"), r.total], [t("report_compliance_rate"), r.complianceRate + "%"],
        [t("report_offline"), r.offline], [t("report_on_loan"), r.onLoan], [t("report_overdue"), r.overdueLoans]]
        .map(function (x) { return C.csvEscape(x[0]) + "," + C.csvEscape(x[1]); }).join("\n") + "\n";
      download("fleetmate-summary.csv", "\uFEFF" + lines, "text/csv;charset=utf-8");
      audit("act_export", "Summary CSV");
    });
  }

  function render() {
    applyPrefs(); renderTabs();
    document.getElementById("main").innerHTML =
      '<section class="view active" aria-label="' + esc(t("nav_" + view)) + '">' + RENDERERS[view]() + "</section>";
    bindView(); updateBell(); maybePopup();
    if (location.hash === "#test-overflow") {
      var overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
      document.title = "OVERFLOW:" + (overflow ? "YES" : "NO") + ":" + document.documentElement.scrollWidth + "x" + window.innerWidth;
    }
  }

  document.getElementById("bellBtn").addEventListener("click", function () { view = "notifications"; render(); });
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
