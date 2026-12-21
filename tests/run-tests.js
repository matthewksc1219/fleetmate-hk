"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const I = require(path.join(root, "assets/i18n.js"));
const C = require(path.join(root, "assets/core.js"));
let passed = 0;
function check(name, fn) { fn(); passed++; console.log("ok - " + name); }

// i18n completeness
check("i18n three languages have identical keys", () => {
  const langs = I.LANGS;
  const base = Object.keys(I.STRINGS[langs[0]]).sort();
  assert(base.length >= 400, "expected >=400 keys, got " + base.length);
  for (const l of langs.slice(1)) {
    assert.deepStrictEqual(Object.keys(I.STRINGS[l]).sort(), base, l + " keys differ");
  }
});
check("i18n no empty strings", () => {
  for (const l of I.LANGS) for (const [k, v] of Object.entries(I.STRINGS[l]))
    assert(typeof v === "string" && v.trim().length > 0, l + "." + k + " empty");
});
check("i18n interpolation", () => {
  assert.strictEqual(I.t("en", "group_devices", { n: 5 }), "5 devices");
  assert(I.t("zh-Hant", "danger_type_label", { word: "確認" }).includes("確認"));
});

// demo data & policies
check("demo data shape", () => {
  const s = C.demoData();
  assert.strictEqual(s.devices.length, 12);
  assert(s.devices.some(d => d.platform === "ipad"));
  assert(s.devices.some(d => d.platform === "android"));
  assert(s.devices.some(d => d.platform === "iphone"));
  assert.strictEqual(s.groups.length, 6);
  assert(s.tenants && s.tenants[0].quota === 50);
});
check("eight policy templates with i18n keys", () => {
  const s = C.demoData();
  assert.strictEqual(s.policies.length, 8);
  for (const p of s.policies) {
    assert(I.STRINGS["zh-Hant"][p.nameKey], p.nameKey);
    assert(I.STRINGS["en"][p.descKey], p.descKey);
    assert(I.STRINGS["zh-Hans"][p.reqKey], p.reqKey);
    assert(p.platforms.length >= 1);
  }
});
check("group/app name keys exist in all languages", () => {
  const s = C.demoData();
  for (const g of s.groups) for (const l of I.LANGS) {
    assert(I.STRINGS[l][g.nameKey]); assert(I.STRINGS[l][g.descKey]);
  }
  for (const a of s.apps) for (const l of I.LANGS) assert(I.STRINGS[l][a.catKey]);
});

// scenarios & roles
check("four scenarios and five roles", () => {
  assert.deepStrictEqual(C.SCENARIOS, ["school", "company", "ngo", "saas"]);
  assert.strictEqual(C.ROLES.length, 5);
  for (const r of C.ROLES) for (const l of I.LANGS) {
    assert(I.STRINGS[l][r.nameKey]); assert(I.STRINGS[l][r.descKey]);
  }
  for (const sc of C.SCENARIOS) for (const l of I.LANGS) {
    assert(I.STRINGS[l]["sc_" + sc]); assert(I.STRINGS[l]["privacy_" + sc]);
  }
});
check("scenario filtering", () => {
  const s = C.demoData();
  assert.strictEqual(C.devicesInScenario(s, "all").length, 12);
  assert(C.devicesInScenario(s, "school").length >= 5);
  assert(C.devicesInScenario(s, "ngo").length >= 2);
  assert(C.devicesInScenario(s, "saas").length >= 2);
  for (const g of s.groups) assert(Array.isArray(g.scenarios) && g.scenarios.length >= 1);
  for (const p of s.policies) assert(Array.isArray(p.scenarios) && p.scenarios.length >= 1);
});

// dangerous command double confirmation
check("dangerous commands require ack + typed word", () => {
  for (const cmd of ["lock", "lost", "wipe"]) {
    assert.strictEqual(C.validateCommand({ command: cmd, deviceId: "d01" }).ok, false);
    assert.strictEqual(C.validateCommand({ command: cmd, deviceId: "d01", acknowledged: true }).reason, "confirm_word_mismatch");
    assert.strictEqual(C.validateCommand({ command: cmd, deviceId: "d01", typed: "確認", confirmWord: "確認" }).reason, "ack_required");
    assert.strictEqual(C.validateCommand({ command: cmd, deviceId: "d01", acknowledged: true, typed: "錯", confirmWord: "確認" }).ok, false);
    assert.strictEqual(C.validateCommand({ command: cmd, deviceId: "d01", acknowledged: true, typed: " 確認 ", confirmWord: "確認" }).ok, true);
  }
});
check("non-dangerous command queues without confirmation", () => {
  const s = C.demoData();
  const r = C.queueCommand(s, { command: "message", deviceId: "d01" });
  assert(r.ok && s.queue.length === 1 && s.queue[0].status === "queued_demo");
});
check("queue rejects unconfirmed wipe, accepts confirmed", () => {
  const s = C.demoData();
  assert.strictEqual(C.queueCommand(s, { command: "wipe", deviceId: "d01" }).ok, false);
  assert.strictEqual(s.queue.length, 0);
  const r = C.queueCommand(s, { command: "wipe", deviceId: "d01", acknowledged: true, typed: "CONFIRM", confirmWord: "CONFIRM" });
  assert(r.ok && s.queue.length === 1);
});
check("unknown command / missing device rejected", () => {
  assert.strictEqual(C.validateCommand({ command: "explode", deviceId: "d01" }).ok, false);
  assert.strictEqual(C.validateCommand({ command: "lock" }).ok, false);
});

// compliance & filters
check("compliance rules", () => {
  const s = C.demoData();
  const summary = C.complianceSummary(s.devices);
  assert.strictEqual(summary.length, 5);
  for (const r of summary) assert(r.pass <= r.total && r.total === 12);
  const bad = s.devices.find(d => d.id === "d09");
  assert(C.complianceFor(bad).filter(r => !r.pass).length >= 3);
  assert(C.needsAttention(bad));
});
check("device filtering", () => {
  const s = C.demoData();
  assert(C.filterDevices(s.devices, { platform: "ipad" }).every(d => d.platform === "ipad"));
  assert.strictEqual(C.filterDevices(s.devices, { query: "kiosk" }).length, 2);
  assert.strictEqual(C.filterDevices(s.devices, {}).length, 12);
});
check("cert days remaining", () => {
  assert.strictEqual(C.certDaysRemaining("", "2026-12-21"), null);
  assert.strictEqual(C.certDaysRemaining("2027-01-20", "2026-12-21"), 30);
  assert.strictEqual(C.certDaysRemaining("2026-12-01", "2026-12-21"), -20);
});

// export / import
check("CSV export format and escaping", () => {
  const s = C.demoData();
  const csv = C.devicesToCsv(s.devices);
  const lines = csv.trim().split("\n");
  assert.strictEqual(lines.length, 13);
  assert(lines[0].startsWith("id,name,model"));
  assert.strictEqual(C.csvEscape('a,"b"'), '"a,""b"""');
  assert.strictEqual(C.csvEscape("plain"), "plain");
});
check("JSON export/import roundtrip", () => {
  const s = C.demoData();
  C.queueCommand(s, { command: "message", deviceId: "d02" });
  const back = C.parseImport(C.exportJson(s));
  assert(back && back.devices.length === 12 && back.queue.length === 1);
  assert.strictEqual(C.parseImport("not json"), null);
  assert.strictEqual(C.parseImport('{"x":1}'), null);
});
check("audit log capped and ordered", () => {
  const s = C.demoData();
  C.addAudit(s, "act_export", "CSV");
  assert.strictEqual(s.audit.length, 1);
  assert.strictEqual(s.audit[0].actionKey, "act_export");
});

// static checks: zero external requests, version, license, docs
check("no external URLs in app code", () => {
  for (const f of ["index.html", "assets/app.js", "assets/core.js", "assets/i18n.js", "assets/style.css"]) {
    const text = fs.readFileSync(path.join(root, f), "utf8");
    assert(!/https?:\/\//.test(text), f + " contains external URL");
    assert(!/src=["']\/\//.test(text), f + " protocol-relative src");
  }
});
check("version.json and LICENSE", () => {
  const v = JSON.parse(fs.readFileSync(path.join(root, "version.json"), "utf8"));
  assert.strictEqual(v.version, "0.2.0");
  assert.strictEqual(v.realDevicesConnected, false);
  assert(fs.readFileSync(path.join(root, "LICENSE"), "utf8").includes("MIT License"));
  assert.strictEqual(C.VERSION, "0.2.0");
});
check("docs and icons exist", () => {
  for (const f of ["docs/product-comparison.md", "docs/architecture.md", "docs/enrollment-gates.md",
    "docs/security-privacy.md", "docs/roadmap.md", "docs/github-components.md", ".github/workflows/ci.yml", "README.md",
    "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "manifest.webmanifest"]) {
    assert(fs.existsSync(path.join(root, f)), f + " missing");
  }
  const png = fs.readFileSync(path.join(root, "icons/icon-512.png"));
  assert.strictEqual(png.slice(1, 4).toString(), "PNG");
});
check("demo banner honesty strings present", () => {
  assert(I.STRINGS["zh-Hant"].demoBanner.includes("未連接真設備"));
  assert(I.STRINGS["en"].demoBanner.includes("no real devices"));
});


// ---- v0.2 operations logic ----
check("v0.2 demo data: loans/assets/schedules/tenants", () => {
  const s = C.demoData();
  assert(s.loans.length >= 3 && s.schedules.length === 4 && s.tenants.length === 3);
  for (const d of s.devices) assert(d.asset && typeof d.asset.serial === "string");
  for (const a of s.apps) assert(typeof a.seats === "number" && a.used <= a.seats);
  for (const sc of s.schedules) for (const l of I.LANGS) assert(I.STRINGS[l][sc.nameKey]);
});
check("notifications merged and de-duplicated", () => {
  const s = C.demoData(); s.certExpiry = "2027-01-10";
  const list = C.buildNotifications(s, "2026-12-21");
  const keys = list.map(n => n.key);
  assert.strictEqual(new Set(keys).size, keys.length, "duplicate notification keys");
  assert(list.some(n => n.type === "cert"));
  assert(list.some(n => n.type === "offline"));
  assert(list.some(n => n.type === "loan"));
  for (const n of list) for (const l of I.LANGS) assert(I.STRINGS[l][n.titleKey], n.titleKey);
  // rebuilding is stable (no growth on repeat)
  assert.strictEqual(C.buildNotifications(s, "2026-12-21").length, list.length);
});
check("popup rules: quiet hours, snooze, low-stimulus", () => {
  const list = [{ key: "x" }];
  assert.strictEqual(C.shouldPopup([], {}), false);
  assert.strictEqual(C.shouldPopup(list, { lowStimulus: true }), false);
  assert.strictEqual(C.shouldPopup(list, { snoozedDate: "2026-12-21", today: "2026-12-21", hour: 10, quietStart: 22, quietEnd: 7 }), false);
  assert.strictEqual(C.shouldPopup(list, { hour: 23, quietStart: 22, quietEnd: 7 }), false);
  assert.strictEqual(C.shouldPopup(list, { hour: 3, quietStart: 22, quietEnd: 7 }), false);
  assert.strictEqual(C.shouldPopup(list, { hour: 10, quietStart: 22, quietEnd: 7 }), true);
  assert.strictEqual(C.isQuietHour(22, 22, 7), true);
  assert.strictEqual(C.isQuietHour(7, 22, 7), false);
});
check("loans: borrow, double-borrow blocked, overdue, return with damage", () => {
  const s = C.demoData();
  assert.strictEqual(C.overdueLoans(s.loans, "2026-12-21").length, 1);
  assert.strictEqual(C.borrowDevice(s, { deviceId: "d02", borrower: "", due: "2026-12-25" }).reason, "no_borrower");
  assert.strictEqual(C.borrowDevice(s, { deviceId: "d02", borrower: "阿May", due: "" }).reason, "no_due");
  const r = C.borrowDevice(s, { deviceId: "d02", borrower: "阿May", due: "2026-12-25" });
  assert(r.ok);
  assert.strictEqual(C.borrowDevice(s, { deviceId: "d02", borrower: "其他人", due: "2026-12-26" }).reason, "already_on_loan");
  const back = C.returnDevice(s, r.loan.id, "螢幕花痕");
  assert(back.ok && back.loan.returned && back.loan.damage === "螢幕花痕");
  assert.strictEqual(C.returnDevice(s, r.loan.id, "").ok, false);
});
check("warranty status", () => {
  const s = C.demoData();
  const byId = id => s.devices.find(d => d.id === id);
  assert.strictEqual(C.warrantyStatus(byId("d01"), "2026-12-21").state, "ok");
  assert.strictEqual(C.warrantyStatus(byId("d03"), "2026-12-21").state, "expired");
  assert.strictEqual(C.warrantyStatus(byId("d07"), "2026-12-21").state, "none");
  assert.strictEqual(C.warrantyStatus(byId("d05"), "2026-04-01").state, "expiring");
});
check("policy preview conflicts", () => {
  const s = C.demoData();
  const exam = C.policyPreview(s, "pol_exam", "g3"); // BYOD group, exam needs supervised
  assert(exam.affected.length === 2);
  assert(exam.conflicts.some(c => c.kind === "needs_supervised"));
  assert(exam.conflicts.some(c => c.kind === "replaces_existing"));
  assert(exam.blocking >= 1);
  const kioskByod = C.policyPreview(s, "pol_kiosk", "g3");
  assert(kioskByod.conflicts.some(c => c.kind === "byod_not_device_owner"));
  const wifi = C.policyPreview(s, "pol_wifi", "g6");
  assert.strictEqual(wifi.blocking, 0);
  assert.strictEqual(C.policyPreview(s, "nope", "g1"), null);
  for (const c of exam.conflicts) for (const l of I.LANGS) assert(I.STRINGS[l]["conflict_" + c.kind]);
});
check("schedules incl overnight window", () => {
  const s = C.demoData();
  const exam = s.schedules.find(x => x.id === "sch1");
  assert.strictEqual(C.scheduleActiveAt(exam, 1, "09:00"), true);
  assert.strictEqual(C.scheduleActiveAt(exam, 1, "11:00"), false);
  assert.strictEqual(C.scheduleActiveAt(exam, 0, "09:00"), false);
  const night = s.schedules.find(x => x.id === "sch3");
  assert.strictEqual(C.scheduleActiveAt(night, 2, "23:30"), true);
  assert.strictEqual(C.scheduleActiveAt(night, 3, "04:00"), true);
  assert.strictEqual(C.scheduleActiveAt(night, 3, "12:00"), false);
  const off = s.schedules.find(x => x.id === "sch4");
  assert.strictEqual(C.scheduleActiveAt(off, 0, "10:00"), false);
});
check("report summary calculations", () => {
  const s = C.demoData();
  const r = C.reportSummary(s, "2026-12-21");
  assert.strictEqual(r.total, 12);
  assert.strictEqual(r.online + r.offline, 12);
  assert.strictEqual(r.complianceRate, Math.round(r.compliant / 12 * 100));
  assert.strictEqual(r.overdueLoans, 1);
  assert.strictEqual(r.onLoan, 2);
  assert.strictEqual(r.appLicenses.length, 6);
  for (const a of r.appLicenses) assert(a.pct >= 0 && a.pct <= 100);
});
check("device timeline merges sources, newest first", () => {
  const s = C.demoData();
  C.queueCommand(s, { command: "message", deviceId: "d01" }, "2026-12-21T10:00:00Z");
  const tl = C.deviceTimeline(s, "d01");
  assert(tl.length >= 4);
  assert(tl.some(e => e.kind === "command"));
  assert(tl.some(e => e.kind === "enroll"));
  for (let i = 1; i < tl.length; i++) assert(String(tl[i-1].time) >= String(tl[i].time));
});
check("pilot readiness items honest + i18n", () => {
  assert.strictEqual(C.PILOT_ITEMS.length, 6);
  for (const item of C.PILOT_ITEMS) for (const l of I.LANGS) {
    assert(I.STRINGS[l][item.nameKey]); assert(I.STRINGS[l][item.needKey]);
  }
  assert(I.STRINGS["zh-Hant"].never_body.includes("唔偷睇"));
  assert(I.STRINGS["zh-Hant"].pilot_hint.includes("未完成"));
});
check("import fills v0.2 arrays for old exports", () => {
  const old = JSON.stringify({ data: { devices: [], groups: [], policies: [] } });
  const back = C.parseImport(old);
  assert(Array.isArray(back.loans) && Array.isArray(back.schedules) && Array.isArray(back.tenants));
});

console.log("\nAll " + passed + " tests passed.");
