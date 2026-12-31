(function () {
  "use strict";
  var BUILD = "31.12.20e";
  var ACTIVE_CLASS = "mobile-master-key-active";
  var EXPORT_KEY = "henry_mobile_qr_pass_exports";
  var HISTORY_KEY = "henry_mobile_qr_pass_export_history";
  var ROLE_KEY = "henry_mobile_test_role";
  var root, style, vaultCount = "…", exportCount = "…", sealState = "OK", lastFocus = null;
  var titles = {
    pulse: "01 · LIVE PULSE & ROLE SWITCH",
    qr: "02 · THẺ ĐỊNH DANH & QR PASS",
    vault: "03 · KHO HỌC LIỆU SEAL VÀNG",
    triad: "04 · BỘ 3 QUYỀN LỰC ĐIỀU PHỐI"
  };

  function isAllowed() {
    try {
      var p = new URLSearchParams(location.search), b = document.body;
      if (window.innerWidth > 768 || !b || b.classList.contains("commander-locked") || b.classList.contains("bespoke-preview") || b.classList.contains("clean-client-view") ||
          b.classList.contains("clean-view") || p.get("role") === "student" || p.get("gate") === "checkin") return false;
      return p.get("mode") === "commander" ||
        (sessionStorage.getItem("henry_commander_admin") === "1" && b.dataset.bespokeMode === "commander");
    } catch (error) {
      console.error("Mobile Master Key could not verify the Commander session.", error);
      return false;
    }
  }
  function renderPulse() {
    if (!root) return;
    root.querySelectorAll("[data-pulse]").forEach(function (el) { el.textContent = "Vault: " + vaultCount + " · QR Pass: " + exportCount + " · Seal: " + sealState; });
    root.querySelectorAll("[data-vault-value]").forEach(function (el) { el.textContent = vaultCount; });
    root.querySelectorAll("[data-qr-value]").forEach(function (el) { el.textContent = exportCount; });
    root.querySelectorAll("[data-seal-value]").forEach(function (el) { el.textContent = sealState; });
  }

  async function refreshPulse() {
    if (!root || !isAllowed()) return;
    try { exportCount = String(localStorage.getItem(EXPORT_KEY) || "0"); if (!/^\d+$/.test(exportCount)) throw new TypeError("QR export count is invalid."); sealState = "OK"; }
    catch (error) { console.error("Mobile Master Key could not read local pulse data.", error); exportCount = "—"; sealState = "Error"; }
    renderPulse();
    try {
      var vault = window.HenryVault;
      if (!vault || typeof vault.getAll !== "function") throw new Error("HenryVault.getAll is unavailable.");
      if (vault.ready && typeof vault.ready.then === "function") await vault.ready;
      var items = await vault.getAll("lessons");
      if (!Array.isArray(items)) throw new TypeError("HenryVault lessons data is not an array.");
      vaultCount = String(items.length);
    } catch (error) { console.error("Mobile Master Key could not read HenryVault lessons.", error); vaultCount = "—"; }
    renderPulse();
  }
  function setStatus(message, error) {
    var status = root && root.querySelector("[data-status]");
    if (status) { status.textContent = message || ""; status.dataset.error = error ? "true" : "false"; }
  }
  function contentFor(key) {
    var content = {
      pulse: '<div class="mmk-metrics"><div><b data-vault-value>…</b><span>Vault</span></div><div><b data-qr-value>…</b><span>QR Pass</span></div><div><b data-seal-value>OK</b><span>Seal</span></div></div><button class="mmk-action" data-action="refresh">↻ Làm mới nhịp đập</button><div class="mmk-roles"><button data-role="commander">Commander</button><button data-role="parent">Parent</button><button data-role="student">Student</button></div><button class="mmk-action" data-action="pc">Chuyển sang giao diện PC gốc</button>',
      qr: '<button class="mmk-action" data-action="qr-create">Tạo Thiệp Ảnh QR Bạch Kim Đế Gia</button><button class="mmk-action" data-action="qr-history">Quản lý danh sách Thiệp đã cấp</button><p class="mmk-note">Danh sách chỉ ghi nhận lượt xuất và thời điểm; không lưu tên học viên hoặc mã kích hoạt.</p>',
      vault: '<button class="mmk-action" data-action="vault-open">Mở Kho Tài Nguyên Trực Tiếp (Vault)</button><button class="mmk-action" data-action="vault-backup">Sao lưu dữ liệu kho (Backup JSON)</button><button class="mmk-action" data-action="vault-restore">Khôi phục dữ liệu (Restore JSON)</button>',
      triad: '<p class="mmk-note">Mỗi lệnh mở bảng gốc để nhập Admin PIN. Bảng hiện tại ghi nhận lệnh mô phỏng.</p><button class="mmk-action" data-action="power-update">UPDATE · Cập nhật đồng bộ</button><button class="mmk-action" data-action="power-recall">RECALL · Thu hồi khẩn cấp</button><button class="mmk-action" data-action="power-freeze">HỦY · Khóa quyền truy cập</button>'
    };
    return content[key] || "";
  }
  function openFolder(key, trigger) {
    if (!titles[key] || !root) return;
    lastFocus = trigger || lastFocus;
    root.querySelector("[data-title]").textContent = titles[key];
    root.querySelector("[data-content]").innerHTML = contentFor(key);
    setStatus("", false);
    var popup = root.querySelector("[data-popup]"); popup.hidden = false;
    document.addEventListener("keydown", onKeyDown);
    window.requestAnimationFrame(function () {
      if (popup.isConnected && !popup.hidden) {
        popup.classList.add("is-open");
        root.querySelector("[data-close]").focus();
      }
    });
    if (key === "pulse") { restoreRole(); refreshPulse(); }
  }
  function closeFolder(restoreFocus) {
    var popup = root && root.querySelector("[data-popup]");
    if (!popup) return;
    popup.hidden = true; popup.classList.remove("is-open");
    document.removeEventListener("keydown", onKeyDown);
    if (restoreFocus && lastFocus) lastFocus.focus();
  }
  function onKeyDown(event) { if (event.key === "Escape") closeFolder(true); }
  function restoreRole() {
    try {
      var role = sessionStorage.getItem(ROLE_KEY) || "commander";
      root.querySelectorAll("[data-role]").forEach(function (el) { el.setAttribute("aria-pressed", String(el.getAttribute("data-role") === role)); });
    } catch (error) { console.error("Mobile Master Key could not restore the role preview.", error); }
  }
  function saveRole(role) {
    try {
      sessionStorage.setItem(ROLE_KEY, role);
      root.querySelectorAll("[data-role]").forEach(function (el) { el.setAttribute("aria-pressed", String(el.getAttribute("data-role") === role)); });
    } catch (error) { console.error("Mobile Master Key could not save the role preview.", error); }
  }
  function readHistory() {
    var list = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    if (!Array.isArray(list)) throw new TypeError("QR export history is invalid.");
    return list;
  }
  function showHistory() {
    var body = root.querySelector("[data-content]");
    body.innerHTML = '<button class="mmk-action" data-action="qr-back">← Quay lại QR Pass</button><h3>Lịch sử lượt xuất Thiệp QR</h3><p data-empty-history hidden>Chưa có lượt xuất Thiệp QR.</p><ol class="mmk-history" data-history></ol><p class="mmk-note">Chỉ lưu loại thao tác và thời điểm; không lưu tên hoặc mã kích hoạt.</p>';
    try {
      var list = root.querySelector("[data-history]"), history = readHistory();
      if (!history.length) root.querySelector("[data-empty-history]").hidden = false;
      history.slice(0, 50).forEach(function (entry) {
        var row = document.createElement("li"), date = new Date(entry.at);
        row.textContent = (entry.action === "download" ? "Tải PNG" : "Chia sẻ") + " · " + (Number.isNaN(date.getTime()) ? "Thời điểm không hợp lệ" : date.toLocaleString());
        list.appendChild(row);
      });
    } catch (error) { console.error("Mobile Master Key could not read QR export history.", error); setStatus("Không đọc được lịch sử xuất Thiệp QR.", true); }
  }
  function recordExport(event) {
    try {
      var count = Number(localStorage.getItem(EXPORT_KEY) || "0"), history = readHistory();
      if (!Number.isFinite(count) || count < 0) throw new TypeError("QR export count is invalid.");
      history.unshift({ action: event.currentTarget.hasAttribute("data-download") ? "download" : "share", at: new Date().toISOString() });
      localStorage.setItem(EXPORT_KEY, String(count + 1)); localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 100)));
      exportCount = String(count + 1); renderPulse();
    } catch (error) { console.error("Mobile Master Key could not record a QR export.", error); }
  }
  function createQr() {
    closeFolder(false);
    if (typeof window.openHenryPartnerQR !== "function") {
      console.error("Mobile Master Key could not find window.openHenryPartnerQR().");
      openFolder("qr"); setStatus("Không mở được Thiệp QR; vui lòng kiểm tra module QR.", true);
      return;
    }
    window.openHenryPartnerQR();
    var card = document.querySelector(".henry-qr-overlay");
    if (card && card.dataset.mobileMasterKeyBound !== "1") {
      card.dataset.mobileMasterKeyBound = "1";
      card.querySelectorAll("[data-share], [data-download]").forEach(function (el) { el.addEventListener("click", recordExport); });
    }
  }
  function originalView(show) {
    root.classList.toggle("is-original", show);
    root.querySelector("[data-return-status]").textContent = "";
    document.body.classList.toggle(ACTIVE_CLASS, !show);
    root.querySelector("[data-return]").hidden = !show;
  }
  function openVault(action) {
    closeFolder(false); originalView(true);
    var nav = document.querySelector('.nav-button[data-view="resources"]');
    if (!nav) { console.error("Mobile Master Key could not find Digital Resource Vault navigation."); root.querySelector("[data-return-status]").textContent = "Không tìm thấy lối mở Vault."; return; }
    nav.click();
    if (!action) return;
    window.requestAnimationFrame(function () { window.requestAnimationFrame(function () {
      var button = document.getElementById(action === "backup" ? "vaultBackup" : "vaultRestore");
      if (button) button.click();
      else { console.error("Mobile Master Key could not find the Vault action.", action); root.querySelector("[data-return-status]").textContent = "Không tìm thấy nút Vault; hãy thao tác trong giao diện gốc."; }
    }); });
  }
  function runPower(power) {
    var back = document.getElementById("commanderReturnBtn");
    var home = document.querySelector('.nav-button[data-view="home"]');
    if (!back || window.henryCommanderActive !== true) {
      setStatus("Phiên Commander chưa sẵn sàng; lệnh chưa được mở.", true);
      console.error("Commander Power Triad is unavailable outside an active Commander session."); return;
    }
    closeFolder(false);
    function openSelected() {
      if (!isAllowed() || window.henryCommanderActive !== true) return;
      back.click();
      var overlay = document.getElementById("commanderPowerTriadOverlay");
      var action = overlay && overlay.querySelector('[data-power="' + power + '"]');
      if (overlay && !overlay.hidden && action) action.click();
      else { console.error("Mobile Master Key could not open the requested Commander power.", power); openFolder("triad"); setStatus("Không mở được bảng điều phối gốc.", true); }
    }
    if (home && !home.classList.contains("active")) { home.click(); window.setTimeout(openSelected, 100); }
    else openSelected();
  }
  function handleAction(name) {
    var actions = {
      refresh: refreshPulse, pc: function () { originalView(true); }, "qr-create": createQr,
      "qr-history": showHistory, "qr-back": function () { openFolder("qr"); },
      "vault-open": function () { openVault(""); }, "vault-backup": function () { openVault("backup"); },
      "vault-restore": function () { openVault("restore"); },
      "power-update": function () { runPower("update"); }, "power-recall": function () { runPower("recall"); },
      "power-freeze": function () { runPower("freeze"); }
    };
    if (actions[name]) actions[name]();
  }
  function handleClick(event) {
    var target = event.target.closest("[data-pillar], [data-action], [data-role], [data-return]");
    if (!target || !root.contains(target)) return;
    if (target.hasAttribute("data-pillar")) openFolder(target.getAttribute("data-pillar"), target);
    else if (target.hasAttribute("data-role")) saveRole(target.getAttribute("data-role"));
    else if (target.hasAttribute("data-return")) { if (isAllowed()) originalView(false); else unmount(); }
    else handleAction(target.getAttribute("data-action"));
  }
  function mount() {
    if (root || !isAllowed() || !document.body) return;
    style = document.createElement("style"); style.id = "mobile-master-key-styles";
    style.textContent =
      "body.mobile-master-key-active .app{display:none!important}body.mobile-master-key-active.commander-locked #mobile-master-key{display:none!important}" +
      "#mobile-master-key{position:fixed;inset:0;z-index:99997;overflow:hidden;background:#F8FAFC;color:#0F172A;font:15px/1.45 system-ui,-apple-system,Segoe UI,sans-serif}#mobile-master-key *{box-sizing:border-box}" +
      "#mobile-master-key button{font:inherit;touch-action:manipulation;cursor:pointer}#mobile-master-key .mmk-screen{position:absolute;inset:0;overflow:auto;padding:20px 14px calc(118px + env(safe-area-inset-bottom,0px));background:#F8FAFC}" +
      "#mobile-master-key .mmk-wrap{width:min(760px,100%);margin:0 auto}.mmk-banner{margin-bottom:16px;padding:20px 16px;border:1.5px solid #D4AF37;border-bottom:3px solid #00B14F;border-radius:22px;background:#fff;box-shadow:0 10px 28px rgba(15,23,42,.06);text-align:center}" +
      "#mobile-master-key .mmk-seal{display:inline-flex;margin-bottom:8px;padding:5px 10px;border:1px solid rgba(212,175,55,.55);border-radius:999px;color:#166534;font-size:11px;font-weight:850;letter-spacing:.06em}" +
      "#mobile-master-key h1{margin:0;color:#0F172A;font-size:24px;line-height:1.2;font-weight:950}#mobile-master-key .mmk-subtitle{margin:7px 0 10px;color:#334155;font-size:13px;font-weight:750}#mobile-master-key .mmk-build{display:inline-block;padding:4px 10px;border-radius:999px;background:#F0FDF4;color:#166534;font-size:12px;font-weight:850}" +
      "#mobile-master-key .mmk-pillars{display:grid;grid-template-columns:1fr;gap:12px}#mobile-master-key .mmk-pillar{display:grid;gap:8px;width:100%;min-height:120px;padding:17px 16px;border:1px solid rgba(212,175,55,.46);border-left:4px solid #00B14F;border-radius:18px;background:#fff;color:#0F172A;text-align:left;box-shadow:0 7px 20px rgba(15,23,42,.055)}" +
      "#mobile-master-key .mmk-pillar:active{transform:scale(.99)}#mobile-master-key .mmk-pillar-title{font-size:17px;font-weight:900;line-height:1.3}#mobile-master-key .mmk-pillar-desc{color:#475569;font-size:14px;font-weight:650}#mobile-master-key .mmk-pulse{color:#047857;font-size:15px;font-weight:900;white-space:nowrap}" +
      "#mobile-master-key .mmk-popup{position:fixed;inset:0;z-index:1;display:flex;align-items:flex-end;justify-content:center;padding:12px 12px calc(14px + env(safe-area-inset-bottom,0px));background:rgba(15,23,42,.3);backdrop-filter:blur(2px)}#mobile-master-key .mmk-popup[hidden]{display:none!important}" +
      "#mobile-master-key .mmk-card{width:min(560px,100%);max-height:88vh;max-height:88dvh;overflow:auto;padding:18px 16px 16px;border:1.5px solid #D4AF37;border-top:3px solid #00B14F;border-radius:22px;background:#fff;box-shadow:0 14px 40px rgba(15,23,42,.18);transform:translateY(22px);opacity:0;transition:transform .2s ease,opacity .2s ease}#mobile-master-key .mmk-popup.is-open .mmk-card{transform:none;opacity:1}" +
      "#mobile-master-key .mmk-popup-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:14px}#mobile-master-key .mmk-popup-title{margin:3px 0 0;font-size:19px;font-weight:900;line-height:1.3}#mobile-master-key .mmk-close{min-height:44px;padding:7px 11px;border:1px solid #D4AF37;border-radius:12px;background:#FFFBEB;color:#0F172A;font-size:15px;font-weight:850}" +
      "#mobile-master-key .mmk-action{display:flex;align-items:center;width:100%;min-height:56px;margin:9px 0;padding:12px 13px;border:1px solid #DCE4E9;border-radius:14px;background:#F8FAFC;color:#0F172A;text-align:left;font-size:16px;font-weight:850;line-height:1.35}#mobile-master-key .mmk-action:active{border-color:#00B14F;background:#F0FDF4}" +
      "#mobile-master-key .mmk-note{margin:10px 2px;color:#64748B;font-size:13px;line-height:1.5}#mobile-master-key .mmk-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0 14px}" +
      "#mobile-master-key .mmk-metrics div{display:grid;gap:4px;padding:12px 6px;border:1px solid #E2E8F0;border-radius:14px;background:#F8FAFC;text-align:center}#mobile-master-key .mmk-metrics b{color:#047857;font-size:20px;font-weight:950}#mobile-master-key .mmk-metrics span{color:#475569;font-size:12px;font-weight:800}" +
      "#mobile-master-key .mmk-roles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}#mobile-master-key .mmk-roles button{min-height:48px;border:1px solid #CBD5E1;border-radius:13px;background:#fff;color:#334155;font-size:14px;font-weight:850}#mobile-master-key .mmk-roles [aria-pressed=true]{border-color:#00B14F;background:#ECFDF5;color:#047857}" +
      "#mobile-master-key .mmk-history{display:grid;gap:8px;padding-left:24px;color:#334155;font-size:14px;font-weight:700}#mobile-master-key [data-status]{min-height:18px;margin:8px 0 0;color:#047857;font-size:13px;font-weight:750}#mobile-master-key [data-status][data-error=true]{color:#B91C1C}" +
      "#mobile-master-key .mmk-return{display:none;pointer-events:auto;position:fixed;top:calc(10px + env(safe-area-inset-top,0px));left:12px;right:12px;z-index:1;min-height:54px;padding:8px 12px;border:1px solid #D4AF37;border-radius:16px;background:#00B14F;color:#fff;font-size:16px;font-weight:900;text-align:center;box-shadow:0 8px 20px rgba(15,23,42,.18)}#mobile-master-key.is-original{overflow:visible;pointer-events:none;background:transparent}#mobile-master-key.is-original .mmk-screen{display:none}#mobile-master-key.is-original .mmk-return{display:block}" +
      "@media(min-width:540px){#mobile-master-key .mmk-pillars{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(prefers-reduced-motion:reduce){#mobile-master-key .mmk-card{transition:none}}";
    document.head.appendChild(style);
    root = document.createElement("div"); root.id = "mobile-master-key";
    root.innerHTML =
      '<main class="mmk-screen"><div class="mmk-wrap"><header class="mmk-banner"><div class="mmk-seal">✦ HENRY EDUTECH · TRẠM CHÍNH CHỦ</div><h1>COMMANDER KEY</h1><p class="mmk-subtitle">TRẠM ĐIỀU PHỐI TỐI CAO · HENRY EDUTECH STUDIO</p><span class="mmk-build">Build ' + BUILD + '</span></header>' +
      '<section class="mmk-pillars" aria-label="Bốn trụ cột điều phối"><button class="mmk-pillar" data-pillar="pulse"><span class="mmk-pillar-title">01 · LIVE PULSE &amp; ROLE SWITCH</span><span class="mmk-pulse" data-pulse>Vault: … · QR Pass: … · Seal: OK</span><span class="mmk-pillar-desc">Nhịp dữ liệu trực tiếp · Chuyển vai kiểm thử</span></button>' +
      '<button class="mmk-pillar" data-pillar="qr"><span class="mmk-pillar-title">02 · THẺ ĐỊNH DANH &amp; QR PASS</span><span class="mmk-pillar-desc">Tạo Thiệp QR và xem lịch sử xuất</span></button><button class="mmk-pillar" data-pillar="vault"><span class="mmk-pillar-title">03 · KHO HỌC LIỆU SEAL VÀNG</span><span class="mmk-pillar-desc">Mở Vault · Backup JSON · Restore JSON</span></button>' +
      '<button class="mmk-pillar" data-pillar="triad"><span class="mmk-pillar-title">04 · BỘ 3 QUYỀN LỰC ĐIỀU PHỐI</span><span class="mmk-pillar-desc">UPDATE · RECALL · HỦY — xác thực Admin PIN</span></button></section></div></main>' +
      '<button class="mmk-return" data-return hidden><span data-return-status></span><br>← Trở về COMMANDER KEY</button><div class="mmk-popup" data-popup hidden><section class="mmk-card" role="dialog" aria-modal="true" aria-labelledby="mmk-title">' +
      '<header class="mmk-popup-head"><h2 class="mmk-popup-title" data-title id="mmk-title"></h2><button class="mmk-close" data-close>✕ Đóng</button></header><div data-content></div><p data-status role="status" aria-live="polite"></p></section></div>';
    document.body.classList.add(ACTIVE_CLASS); document.body.appendChild(root);
    root.addEventListener("click", handleClick);
    root.querySelector("[data-close]").addEventListener("click", function () { closeFolder(true); });
    root.querySelector("[data-popup]").addEventListener("click", function (event) {
      if (event.target === event.currentTarget) closeFolder(true);
    });
    refreshPulse();
  }
  function unmount() {
    document.removeEventListener("keydown", onKeyDown); document.body.classList.remove(ACTIVE_CLASS);
    if (root) root.remove(); if (style) style.remove(); root = null; style = null;
  }
  function sync() { if (!isAllowed()) { unmount(); return; } mount(); }

  function boot() {
    var refresh = function () { window.setTimeout(sync, 0); };
    ["commanderPinSubmit", "commanderPinResetBtn", "commanderLockUnlockBtn", "commanderQuickLockBtn", "exitPreviewBtn"].forEach(function (id) {
      var button = document.getElementById(id); if (button) button.addEventListener("click", refresh);
    });
    ["commanderPinInput", "commanderLockPinInput"].forEach(function (id) {
      var input = document.getElementById(id);
      if (input) input.addEventListener("keydown", function (event) { if (event.key === "Enter") refresh(); });
    });
    window.addEventListener("resize", sync); window.addEventListener("popstate", sync);
    window.addEventListener("keydown", function (event) {
      if (event.altKey && String(event.key).toLowerCase() === "l") refresh();
    });
    sync();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
