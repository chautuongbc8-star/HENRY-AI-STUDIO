(function () {
  "use strict";

  var BUILD = "31.12.20d";
  var EXPORT_KEY = "henry_mobile_qr_pass_exports";
  var ROLE_KEY = "henry_mobile_test_role";
  var vaultCount = "…";
  var exportCount = "…";
  var sealState = "OK";
  var root;
  var style;
  function isCommanderSession() {
    try {
      var params = new URLSearchParams(window.location.search);
      var body = document.body;
      if (String(params.get("role") || "").toLowerCase() === "student" || String(params.get("gate") || "").toLowerCase() === "checkin" ||
          !body || body.classList.contains("bespoke-preview") || body.classList.contains("clean-client-view") || body.classList.contains("clean-view")) return false;
      if (String(params.get("mode") || "").toLowerCase() === "commander") return true;
      return window.sessionStorage.getItem("henry_commander_admin") === "1" && body &&
        body.dataset.bespokeMode === "commander";
    } catch (error) {
      console.error("Mobile Master Key could not verify the Commander session.", error);
      return false;
    }
  }

  function isAllowed() {
    return isCommanderSession() && window.innerWidth <= 768;
  }

  function renderPulse() {
    var line = root && root.querySelector("[data-pulse]");
    if (line) line.textContent = "Vault: " + vaultCount + " · QR Pass: " + exportCount + " · Seal: " + sealState;
  }
  function readLocalPulse() {
    try {
      exportCount = String(window.localStorage.getItem(EXPORT_KEY) || "0");
      if (!/^\d+$/.test(exportCount)) throw new TypeError("QR export count is invalid.");
      sealState = isCommanderSession() ? "OK" : "LOCK";
    } catch (error) {
      console.error("Mobile Master Key could not read local pulse data.", error);
      exportCount = "—";
      sealState = "Error";
    }
    renderPulse();
  }
  async function refreshPulse() {
    if (!root || !isAllowed()) return;
    vaultCount = "…";
    readLocalPulse();
    try {
      var vault = window.HenryVault;
      if (!vault || typeof vault.getAll !== "function") throw new Error("HenryVault.getAll is unavailable.");
      if (vault.ready && typeof vault.ready.then === "function") await vault.ready;
      var lessons = await vault.getAll("lessons");
      if (!Array.isArray(lessons)) throw new TypeError("HenryVault lessons data is not an array.");
      vaultCount = String(lessons.length);
    } catch (error) {
      console.error("Mobile Master Key could not read HenryVault lessons.", error);
      vaultCount = "—";
    }
    renderPulse();
  }

  function onDrawerKeyDown(event) { if (event.key === "Escape") closeDrawer(true); }

  function closeDrawer(restoreFocus) {
    if (!root) return;
    var backdrop = root.querySelector("[data-backdrop]"), launcher = root.querySelector("[data-launcher]");
    if (!backdrop) return;
    backdrop.hidden = true;
    backdrop.classList.remove("is-open");
    if (launcher) launcher.setAttribute("aria-expanded", "false");
    document.removeEventListener("keydown", onDrawerKeyDown);
    if (restoreFocus && launcher) launcher.focus();
  }
  function openDrawer() {
    if (!root || !isAllowed()) return;
    var backdrop = root.querySelector("[data-backdrop]"), launcher = root.querySelector("[data-launcher]"), closeButton = root.querySelector("[data-close]");
    backdrop.hidden = false;
    if (launcher) launcher.setAttribute("aria-expanded", "true");
    document.addEventListener("keydown", onDrawerKeyDown);
    window.requestAnimationFrame(function () {
      if (backdrop.isConnected && !backdrop.hidden) { backdrop.classList.add("is-open"); if (closeButton) closeButton.focus(); }
    });
    refreshPulse();
  }
  function saveRole(role) {
    if (!isAllowed()) return;
    try {
      window.sessionStorage.setItem(ROLE_KEY, role);
      root.querySelectorAll("[data-role]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.getAttribute("data-role") === role));
      });
    } catch (error) {
      console.error("Mobile Master Key could not save the role preview.", error);
    }
  }
  function openQrCard() {
    if (!isAllowed()) return;
    closeDrawer(false);
    window.requestAnimationFrame(function () {
      if (!isAllowed()) return;
      if (typeof window.openHenryPartnerQR === "function") {
        window.openHenryPartnerQR();
        var card = document.querySelector(".henry-qr-overlay");
        if (card && card.dataset.mobileMasterKeyBound !== "1") {
          card.dataset.mobileMasterKeyBound = "1";
          card.querySelectorAll("[data-share], [data-download]").forEach(function (button) { button.addEventListener("click", recordExportAction); });
        }
        return;
      }
      var createPass = document.querySelector("#createQrPassBtn, #bespokeGenerate");
      if (createPass) createPass.click();
      else console.error("Mobile Master Key could not find a QR pass action.");
    });
  }
  function openVault() {
    if (!isAllowed()) return;
    var nav = document.querySelector('.nav-button[data-view="resources"]');
    if (!nav) {
      console.error("Mobile Master Key could not find Digital Resource Vault navigation.");
      return;
    }
    closeDrawer(false);
    nav.click();
  }
  function openRemoteCommand() {
    if (!isAllowed()) return;
    var returnButton = document.getElementById("commanderReturnBtn");
    var homeButton = document.querySelector('.nav-button[data-view="home"]');
    if (!returnButton || window.henryCommanderActive !== true) {
      console.error("Remote Command is unavailable outside an active Commander session.");
      return;
    }
    closeDrawer(false);
    if (!homeButton || homeButton.classList.contains("active")) { returnButton.click(); return; }
    if (homeButton) homeButton.click();
    window.setTimeout(function () {
      if (isAllowed() && window.henryCommanderActive === true) returnButton.click();
    }, 100);
  }
  function recordExportAction() {
    if (!isAllowed()) return;
    try {
      var count = Number(window.localStorage.getItem(EXPORT_KEY) || "0");
      if (!Number.isFinite(count) || count < 0) throw new TypeError("QR export count is invalid.");
      window.localStorage.setItem(EXPORT_KEY, String(count + 1));
      exportCount = String(count + 1);
      renderPulse();
    } catch (error) {
      console.error("Mobile Master Key could not record a QR export action.", error);
    }
  }
  function mount() {
    if (root || !isAllowed() || !document.body) return;
    style = document.createElement("style");
    style.id = "mobile-master-key-styles";
    style.textContent =
      "#mobile-master-key{color:#0F172A;font:14px/1.45 system-ui,-apple-system,Segoe UI,sans-serif}#mobile-master-key *{box-sizing:border-box}" +
      "#mobile-master-key button{font:inherit;cursor:pointer;touch-action:manipulation}#mobile-master-key .mmk-launcher{position:fixed;left:16px;bottom:calc(82px + env(safe-area-inset-bottom,0px));z-index:9998;display:flex;align-items:center;gap:7px;min-height:44px;padding:0 14px;border:1.5px solid #D4AF37;border-radius:999px;background:#fff;color:#0F172A;font-size:12px;font-weight:850;box-shadow:0 5px 16px rgba(15,23,42,.12)}" +
      "#mobile-master-key .mmk-live-dot{width:8px;height:8px;border-radius:50%;background:#00B14F;box-shadow:0 0 0 3px rgba(0,177,79,.14);animation:mmk-beat 1.4s ease-in-out infinite}" +
      "#mobile-master-key .mmk-backdrop{position:fixed;inset:0;z-index:2147482990;display:flex;align-items:flex-end;justify-content:center;padding:16px 12px calc(16px + env(safe-area-inset-bottom,0px));background:rgba(15,23,42,.28);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px)}#mobile-master-key .mmk-backdrop[hidden]{display:none!important}" +
      "#mobile-master-key .mmk-drawer{width:min(480px,100%);max-height:82vh;max-height:min(82dvh,640px);overflow:auto;padding:20px 18px 16px;border:1.5px solid #D4AF37;border-top:2px solid #00B14F;border-radius:24px;background:#fff;box-shadow:0 16px 44px rgba(15,23,42,.18);transform:translateY(24px);opacity:0;transition:transform .22s ease,opacity .22s ease}" +
      "#mobile-master-key .mmk-backdrop.is-open .mmk-drawer{transform:translateY(0);opacity:1}#mobile-master-key .mmk-header{position:relative;padding:0 36px 12px;text-align:center}#mobile-master-key h2{margin:0;font-size:17px;font-weight:900;letter-spacing:.04em}#mobile-master-key .mmk-subtitle{margin:4px 0 0;color:#64748B;font-size:10px;font-weight:750;letter-spacing:.04em}" +
      "#mobile-master-key .mmk-close{position:absolute;top:-7px;right:-9px;width:36px;height:36px;border:0;border-radius:50%;background:#F8FAFC;color:#475569;font-size:18px}#mobile-master-key .mmk-pulse-row{display:flex;align-items:center;justify-content:center;gap:6px;padding:12px 0;border-block:1px solid #F1F5F9}#mobile-master-key .mmk-pulse{color:#334155;font-size:10px;font-weight:750;white-space:nowrap}" +
      "#mobile-master-key .mmk-refresh{min-height:30px;padding:3px 5px;border:0;border-radius:8px;background:transparent;color:#047857;font-size:10px;font-weight:800;white-space:nowrap}#mobile-master-key .mmk-power-list{display:grid;gap:10px;margin-top:16px}#mobile-master-key .mmk-power{width:100%;height:48px;min-height:48px;padding:0 12px;border:1px solid #E2E8F0;border-radius:14px;color:#0F172A;font-size:13px;font-weight:850}" +
      "#mobile-master-key .mmk-power-primary{border-color:#00B14F;background:#00B14F;color:#fff}#mobile-master-key .mmk-power-vault{background:#F8FAFC}#mobile-master-key .mmk-power-command{border-color:#D4AF37;background:#FFFBEB}" +
      "#mobile-master-key .mmk-role-row{display:flex;align-items:center;justify-content:center;gap:11px;margin-top:16px;padding-top:11px;border-top:1px solid #F1F5F9}#mobile-master-key .mmk-role-row button{min-height:32px;padding:5px 2px;border:0;border-bottom:2px solid transparent;background:transparent;color:#64748B;font-size:11px;font-weight:750}#mobile-master-key .mmk-role-row [aria-pressed=true]{border-bottom-color:#00B14F;color:#047857}" +
      "@keyframes mmk-beat{50%{box-shadow:0 0 0 6px rgba(0,177,79,0)}}@media(prefers-reduced-motion:reduce){#mobile-master-key .mmk-live-dot{animation:none}#mobile-master-key .mmk-drawer{transition:none}}";
    document.head.appendChild(style);
    root = document.createElement("div");
    root.id = "mobile-master-key";
    root.innerHTML =
      '<button type="button" class="mmk-launcher" data-launcher aria-haspopup="dialog" aria-controls="mmk-drawer" aria-expanded="false"><span aria-hidden="true">🔑</span><span>COMMANDER KEY</span><i class="mmk-live-dot" aria-hidden="true"></i></button>' +
      '<div class="mmk-backdrop" data-backdrop hidden><section class="mmk-drawer" id="mmk-drawer" role="dialog" aria-modal="true" aria-labelledby="mmk-title"><header class="mmk-header"><h2 id="mmk-title">COMMANDER KEY</h2><p class="mmk-subtitle">MOBILE MASTER KEY · Build ' + BUILD + '</p><button type="button" class="mmk-close" data-close aria-label="Close">✕</button></header>' +
      '<div class="mmk-pulse-row"><span class="mmk-pulse" data-pulse>Vault: … · QR Pass: … · Seal: OK</span><button type="button" class="mmk-refresh" data-refresh>↻ Pulse</button></div>' +
      '<div class="mmk-power-list"><button type="button" class="mmk-power mmk-power-primary" data-open-qr>Tạo Thiệp QR Đế Gia</button><button type="button" class="mmk-power mmk-power-vault" data-open-vault>Kho Học Liệu Seal Vàng</button>' +
      '<button type="button" class="mmk-power mmk-power-command" data-open-command>Điều Phối (Update · Recall · Hủy)</button></div>' +
      '<nav class="mmk-role-row" aria-label="Role Switch"><button type="button" data-role="commander">Commander</button><span aria-hidden="true">·</span><button type="button" data-role="parent">Parent</button><span aria-hidden="true">·</span><button type="button" data-role="student">Student</button></nav></section></div>';
    document.body.appendChild(root);
    root.querySelector("[data-launcher]").addEventListener("click", openDrawer);
    root.querySelector("[data-close]").addEventListener("click", function () { closeDrawer(true); });
    root.querySelector("[data-backdrop]").addEventListener("click", function (event) { if (event.target === event.currentTarget) closeDrawer(true); });
    root.querySelector(".mmk-drawer").addEventListener("click", function (event) { event.stopPropagation(); });
    root.querySelector("[data-refresh]").addEventListener("click", refreshPulse); root.querySelector("[data-open-qr]").addEventListener("click", openQrCard);
    root.querySelector("[data-open-vault]").addEventListener("click", openVault);
    root.querySelector("[data-open-command]").addEventListener("click", openRemoteCommand);
    root.querySelectorAll("[data-role]").forEach(function (button) {
      button.addEventListener("click", function () { saveRole(button.getAttribute("data-role")); });
    });
    try {
      var role = window.sessionStorage.getItem(ROLE_KEY) || "commander";
      root.querySelectorAll("[data-role]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.getAttribute("data-role") === role));
      });
    } catch (error) {
      console.error("Mobile Master Key could not restore the role preview.", error);
    }
    refreshPulse();
  }

  function unmount() { document.removeEventListener("keydown", onDrawerKeyDown); if (root) root.remove(); if (style) style.remove(); root = null; style = null; }
  function syncViewport() { if (!isAllowed()) { unmount(); return; } mount(); }
  function boot() {
    var syncAfterPin = function () { window.setTimeout(syncViewport, 0); };
    var submit = document.getElementById("commanderPinSubmit");
    var reset = document.getElementById("commanderPinResetBtn");
    var input = document.getElementById("commanderPinInput");
    var exitPreview = document.getElementById("exitPreviewBtn"); if (exitPreview) exitPreview.addEventListener("click", syncAfterPin);
    if (submit) submit.addEventListener("click", syncAfterPin);
    if (reset) reset.addEventListener("click", syncAfterPin);
    if (input) input.addEventListener("keydown", function (event) { if (event.key === "Enter") syncAfterPin(); });
    window.addEventListener("resize", syncViewport);
    window.addEventListener("popstate", syncViewport);
    syncViewport();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true }); else boot();
})();
