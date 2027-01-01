(function () {
  "use strict";
  var BUILD = "01.01.08a";
  var ACTIVE_CLASS = "mobile-master-key-active";
  var EXPORT_KEY = "henry_mobile_qr_pass_exports";
  var ROLE_KEY = "henry_mobile_test_role";
  var root, style, vaultCount = "…", exportCount = "…", sealState = "OK";
  function isAllowed() {
    try {
      var params = new URLSearchParams(location.search), body = document.body;
      if (window.innerWidth > 768 || !body || body.classList.contains("commander-locked") || body.classList.contains("bespoke-preview") ||
          body.classList.contains("clean-client-view") || body.classList.contains("clean-view") || params.get("role") === "student" || params.get("gate") === "checkin") return false;
      return params.get("mode") === "commander" ||
        (sessionStorage.getItem("henry_commander_admin") === "1" && body.dataset.bespokeMode === "commander");
    } catch (error) {
      console.error("Mobile Master Key could not verify the Commander session.", error);
      return false;
    }
  }

  function setStatus(message, error) {
    var status = root && root.querySelector("[data-status]");
    if (status) { status.textContent = message || ""; status.dataset.error = error ? "true" : "false"; }
  }
  function renderPulse() {
    if (!root) return;
    root.querySelector("[data-vault]").textContent = vaultCount;
    root.querySelector("[data-qr]").textContent = exportCount;
    root.querySelector("[data-seal]").textContent = sealState;
  }
  async function refreshPulse() {
    if (!root || !isAllowed()) return;
    try {
      exportCount = String(localStorage.getItem(EXPORT_KEY) || "0");
      if (!/^\d+$/.test(exportCount)) throw new TypeError("QR export count is invalid.");
      sealState = "OK";
    } catch (error) { console.error("Mobile Master Key could not read local pulse data.", error); exportCount = "—"; sealState = "Error"; }
    renderPulse();
    try {
      var vault = window.HenryVault;
      if (!vault || typeof vault.getAll !== "function") throw new Error("HenryVault.getAll is unavailable.");
      if (vault.ready && typeof vault.ready.then === "function") await vault.ready;
      var lessons = await vault.getAll("lessons");
      if (!Array.isArray(lessons)) throw new TypeError("HenryVault lessons data is not an array.");
      vaultCount = String(lessons.length);
    } catch (error) { console.error("Mobile Master Key could not read HenryVault lessons.", error); vaultCount = "—"; }
    renderPulse();
  }

  function updateRole(role) {
    try {
      sessionStorage.setItem(ROLE_KEY, role);
      root.querySelectorAll("[data-role]").forEach(function (button) { button.setAttribute("aria-pressed", String(button.getAttribute("data-role") === role)); });
    } catch (error) { console.error("Mobile Master Key could not save the role preview.", error); }
  }

  function recordExport(event) {
    try {
      var count = Number(localStorage.getItem(EXPORT_KEY) || "0");
      if (!Number.isFinite(count) || count < 0) throw new TypeError("QR export count is invalid.");
      localStorage.setItem(EXPORT_KEY, exportCount = String(count + 1)); renderPulse();
    } catch (error) { console.error("Mobile Master Key could not record a QR export.", error); }
  }

  function openQr() {
    if (typeof window.openHenryPartnerQR !== "function") {
      console.error("Mobile Master Key could not find window.openHenryPartnerQR().");
      setStatus("Không mở được Thiệp QR. Vui lòng kiểm tra module QR.", true);
      return;
    }
    setStatus("", false);
    window.openHenryPartnerQR();
    var card = document.querySelector(".henry-qr-overlay");
    if (card && card.dataset.mobileMasterKeyBound !== "1") {
      card.dataset.mobileMasterKeyBound = "1";
      card.querySelectorAll("[data-share], [data-download]").forEach(function (button) {
        button.addEventListener("click", recordExport);
      });
    }
  }

  function showPcView() {
    root.classList.add("is-original");
    document.body.classList.remove(ACTIVE_CLASS);
    root.querySelector("[data-return]").hidden = false;
  }
  function openVault() {
    var nav = document.querySelector('.nav-button[data-view="resources"]');
    if (!nav) { console.error("Mobile Master Key could not find Digital Resource Vault navigation."); setStatus("Không tìm thấy lối mở Kho Seal Vàng.", true); return; }
    showPcView();
    nav.click();
  }
  function openCommands() {
    var back = document.getElementById("commanderReturnBtn");
    var home = document.querySelector('.nav-button[data-view="home"]');
    if (!back || window.henryCommanderActive !== true) {
      setStatus("Phiên Commander chưa sẵn sàng; bảng điều phối chưa được mở.", true);
      console.error("Commander Power Triad is unavailable outside an active Commander session."); return;
    }
    function openTriad() { if (isAllowed() && window.henryCommanderActive === true) back.click(); }
    if (home && !home.classList.contains("active")) {
      home.click();
      window.setTimeout(openTriad, 100);
    } else openTriad();
  }

  function handleClick(event) {
    var target = event.target.closest("[data-action], [data-role], [data-return]");
    if (!target || !root.contains(target)) return;
    if (target.hasAttribute("data-role")) {
      updateRole(target.getAttribute("data-role"));
      return;
    }
    var action = target.getAttribute("data-action");
    if (action === "qr") openQr();
    else if (action === "vault") openVault();
    else if (action === "commands") openCommands();
    else if (action === "pulse") refreshPulse();
    else if (action === "pc") showPcView();
    else if (target.hasAttribute("data-return")) {
      if (isAllowed()) {
        root.classList.remove("is-original");
        root.querySelector("[data-return]").hidden = true;
        document.body.classList.add(ACTIVE_CLASS);
      } else unmount();
    }
  }
  function mount() {
    if (root || !isAllowed() || !document.body) return;
    style = document.createElement("style");
    style.id = "mobile-master-key-styles";
    style.textContent =
      "body.mobile-master-key-active .app{display:none!important}" +
      "#mobile-master-key{position:fixed;inset:0;z-index:99997;overflow:hidden;background:#F8FAFC;color:#0F172A;font:15px/1.45 system-ui,-apple-system,Segoe UI,sans-serif}" +
      "#mobile-master-key *{box-sizing:border-box}#mobile-master-key button{font:inherit;touch-action:manipulation;cursor:pointer}" +
      "#mobile-master-key .mmk-screen{position:absolute;inset:0;overflow:auto;padding:16px 14px calc(100px + env(safe-area-inset-bottom,0px));background:#F8FAFC}" +
      "#mobile-master-key .mmk-wrap{width:min(620px,100%);margin:0 auto;display:grid;gap:12px}" +
      "#mobile-master-key .mmk-card{border:1px solid rgba(212,175,55,.35);border-radius:20px;background:#FFFFFF;box-shadow:0 8px 24px rgba(15,23,42,.04)}" +
      "#mobile-master-key .mmk-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:3px 2px}" +
      "#mobile-master-key h1{margin:0;color:#0F172A;font-size:22px;line-height:1.2;font-weight:900}#mobile-master-key .mmk-subtitle{margin:5px 0 0;color:#475569;font-size:12px;font-weight:750;letter-spacing:.025em}" +
      "#mobile-master-key .mmk-pc{flex:none;min-height:42px;padding:7px 12px;border:1px solid #D4AF37;border-radius:12px;background:#FFFBEB;color:#0F172A;font-size:13px;font-weight:850}" +
      "#mobile-master-key .mmk-pulse-card{padding:14px 14px 13px}#mobile-master-key .mmk-pulse-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}" +
      "#mobile-master-key h2{margin:0;color:#334155;font-size:14px;font-weight:850;letter-spacing:.015em}#mobile-master-key .mmk-refresh{min-height:38px;padding:5px 10px;border:1px solid #DCE7DF;border-radius:11px;background:#F0FDF4;color:#047857;font-size:13px;font-weight:850}" +
      "#mobile-master-key .mmk-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}#mobile-master-key .mmk-metric{display:grid;gap:4px;min-width:0;padding:11px 5px;border:1px solid rgba(212,175,55,.22);border-radius:14px;background:#F8FAFC;text-align:center}" +
      "#mobile-master-key .mmk-metric b{overflow:hidden;color:#047857;font-size:20px;font-weight:900;text-overflow:ellipsis}#mobile-master-key .mmk-metric span{color:#475569;font-size:12px;font-weight:750}" +
      "#mobile-master-key .mmk-roles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}#mobile-master-key .mmk-roles button{min-height:44px;padding:6px;border:1px solid #DCE4E9;border-radius:13px;background:#fff;color:#334155;font-size:13px;font-weight:800}" +
      "#mobile-master-key .mmk-roles [aria-pressed=true]{border-color:#00B14F;background:#ECFDF5;color:#047857}" +
      "#mobile-master-key .mmk-qr-card{padding:13px}" +
      "#mobile-master-key .mmk-actions{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:13px}" +
      "#mobile-master-key .mmk-action{min-height:48px;padding:9px 10px;border:1px solid #DCE4E9;border-radius:14px;background:#F8FAFC;color:#0F172A;font-size:14px;font-weight:850;line-height:1.3}" +
      "#mobile-master-key .mmk-action:active{border-color:#00B14F;background:#F0FDF4}#mobile-master-key .mmk-action-primary{width:100%;min-height:50px;border-color:#00B14F;background:#00B14F;color:#fff;font-size:15px}" +
      "#mobile-master-key [data-status]{grid-column:1/-1;min-height:18px;margin:0;color:#047857;font-size:13px;font-weight:700}#mobile-master-key [data-status][data-error=true]{color:#B91C1C}" +
      "#mobile-master-key .mmk-return{display:none;pointer-events:auto;position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:12px;z-index:1;min-height:46px;padding:8px 13px;border:1px solid #D4AF37;border-radius:13px;background:#fff;color:#0F172A;font-weight:850;box-shadow:0 5px 18px rgba(15,23,42,.08)}" +
      "#mobile-master-key.is-original{overflow:visible;pointer-events:none;background:transparent}#mobile-master-key.is-original .mmk-screen{display:none}#mobile-master-key.is-original .mmk-return{display:block}";
    document.head.appendChild(style);
    root = document.createElement("div");
    root.id = "mobile-master-key";
    root.innerHTML =
      '<main class="mmk-screen"><div class="mmk-wrap"><header class="mmk-head"><div><h1>COMMANDER KEY</h1><p class="mmk-subtitle">MOBILE MASTER KEY · Build ' + BUILD + '</p></div><button class="mmk-pc" data-action="pc">PC View</button></header>' +
      '<section class="mmk-card mmk-pulse-card" aria-label="Live Pulse &amp; Role Switch"><div class="mmk-pulse-head"><h2>Live Pulse &amp; Role Switch</h2><button class="mmk-refresh" data-action="pulse">↻ Pulse</button></div>' +
      '<div class="mmk-metrics"><div class="mmk-metric"><b data-vault>…</b><span>Vault</span></div><div class="mmk-metric"><b data-qr>…</b><span>QR Pass</span></div><div class="mmk-metric"><b data-seal>OK</b><span>Seal</span></div></div>' +
      '<div class="mmk-roles"><button data-role="commander">Commander</button><button data-role="parent">Parent</button><button data-role="student">Student</button></div></section>' +
      '<section class="mmk-card mmk-qr-card" aria-label="Thiệp QR Đế Gia"><button class="mmk-action mmk-action-primary" data-action="qr">Tạo Thiệp QR Đế Gia</button></section>' +
      '<section class="mmk-card mmk-actions" aria-label="Commander actions"><button class="mmk-action" data-action="vault">Kho Seal Vàng</button><button class="mmk-action" data-action="commands">Update · Recall · Hủy</button><p data-status role="status" aria-live="polite"></p></section></div></main>' +
      '<button class="mmk-return" data-return hidden>← COMMANDER KEY</button>';
    document.body.classList.add(ACTIVE_CLASS);
    document.body.appendChild(root);
    root.addEventListener("click", handleClick);
    try {
      var role = sessionStorage.getItem(ROLE_KEY) || "commander";
      root.querySelectorAll("[data-role]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.getAttribute("data-role") === role));
      });
    } catch (error) { console.error("Mobile Master Key could not restore the role preview.", error); }
    refreshPulse();
  }
  function unmount() {
    document.body.classList.remove(ACTIVE_CLASS);
    if (root) root.remove();
    if (style) style.remove();
    root = null; style = null;
  }
  function sync() {
    if (!isAllowed()) { unmount(); return; }
    mount();
  }
  function boot() {
    var refresh = function () { window.setTimeout(sync, 0); };
    ["commanderPinSubmit", "commanderPinResetBtn", "commanderLockUnlockBtn", "commanderQuickLockBtn", "exitPreviewBtn"].forEach(function (id) {
      var button = document.getElementById(id);
      if (button) button.addEventListener("click", refresh);
    });
    ["commanderPinInput", "commanderLockPinInput"].forEach(function (id) {
      var input = document.getElementById(id);
      if (input) input.addEventListener("keydown", function (event) { if (event.key === "Enter") refresh(); });
    });
    window.addEventListener("resize", sync);
    window.addEventListener("popstate", sync);
    sync();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
