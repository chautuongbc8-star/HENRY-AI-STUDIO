(function () {
  "use strict";

  var BUILD = "31.12.20c";
  var EXPORT_KEY = "henry_mobile_qr_pass_exports";
  var ROLE_KEY = "henry_mobile_test_role";
  var vaultCount = "…";
  var exportCount = "…";
  var sealState = "OK";
  var root;
  var style;
  function isCommanderUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      return String(params.get("mode") || "").toLowerCase() === "commander" && String(params.get("role") || "").toLowerCase() !== "student" && String(params.get("gate") || "").toLowerCase() !== "checkin";
    } catch (error) {
      console.error("Mobile Master Key could not read the current URL.", error);
      return false;
    }
  }

  function isAllowed() {
    return isCommanderUrl() && window.innerWidth <= 768;
  }

  function renderPulse() {
    var line = root && root.querySelector("[data-pulse]");
    if (line) line.textContent = "Vault: " + vaultCount + " · QR Pass: " + exportCount + " · Seal: " + sealState;
  }

  function readLocalPulse() {
    try {
      exportCount = String(window.localStorage.getItem(EXPORT_KEY) || "0");
      if (!/^\d+$/.test(exportCount)) throw new TypeError("QR export count is invalid.");
      sealState = isCommanderUrl() ? "OK" : "LOCK";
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

  function showCockpit(show) {
    if (!root) return;
    root.classList.toggle("is-collapsed", !show);
    root.querySelector(".mmk-cockpit").hidden = !show;
    root.querySelector(".mmk-launcher").hidden = show;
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
    showCockpit(false);
    window.requestAnimationFrame(function () {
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
    showCockpit(false);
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
    showCockpit(false);
    if (!homeButton || homeButton.classList.contains("active")) {
      returnButton.click();
      return;
    }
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
      "#mobile-master-key{position:fixed;inset:0;z-index:100001;pointer-events:none;background:transparent;color:#0F172A;font:14px/1.45 system-ui,-apple-system,Segoe UI,sans-serif}#mobile-master-key *{box-sizing:border-box}" +
      "#mobile-master-key .mmk-cockpit{position:absolute;top:50%;left:10px;right:10px;max-height:calc(100% - 132px);overflow:auto;transform:translateY(-50%);pointer-events:auto;padding:22px 18px;border:1px solid #E2E8F0;border-radius:24px;background:#fff;box-shadow:0 10px 30px rgba(15,23,42,.05)}" +
      "#mobile-master-key .mmk-header{position:relative;padding:5px 40px 18px;text-align:center}#mobile-master-key h1{margin:0;color:#0F172A;font-size:17px;font-weight:900;letter-spacing:.04em;white-space:nowrap}" +
      "#mobile-master-key .mmk-subtitle{margin:5px 0 0;color:#64748B;font-size:10px;font-weight:750;letter-spacing:.04em;white-space:nowrap}#mobile-master-key .mmk-pc-view{position:absolute;top:0;right:-8px;min-height:26px;padding:3px 6px;border:0;background:transparent;color:#475569;font-size:10px;font-weight:650;text-decoration:underline}" +
      "#mobile-master-key .mmk-pulse-row{display:flex;align-items:center;justify-content:center;gap:7px;padding:12px 0;border-top:1px solid #F1F5F9;border-bottom:1px solid #F1F5F9}#mobile-master-key .mmk-pulse{color:#334155;font-size:10px;font-weight:750;white-space:nowrap}" +
      "#mobile-master-key button{font:inherit;cursor:pointer;touch-action:manipulation}#mobile-master-key .mmk-refresh{min-height:28px;padding:3px 6px;border:0;border-radius:8px;background:transparent;color:#047857;font-size:10px;font-weight:800;white-space:nowrap}" +
      "#mobile-master-key .mmk-power-list{display:grid;gap:12px;margin-top:18px}#mobile-master-key .mmk-power{width:100%;height:50px;min-height:50px;padding:0 14px;border:1px solid #E2E8F0;border-radius:14px;color:#0F172A;font-size:13px;font-weight:850;text-align:center}" +
      "#mobile-master-key .mmk-power-primary{border-color:#00B14F;background:#00B14F;color:#fff}#mobile-master-key .mmk-power-vault{background:#F8FAFC}#mobile-master-key .mmk-power-command{border-color:rgba(212,175,55,.45);background:#FFFBEB}" +
      "#mobile-master-key .mmk-role-row{display:flex;align-items:center;justify-content:center;gap:11px;margin-top:20px;padding-top:12px;border-top:1px solid #F1F5F9}#mobile-master-key .mmk-role-row button{min-height:32px;padding:5px 2px;border:0;border-bottom:2px solid transparent;border-radius:0;background:transparent;color:#64748B;font-size:11px;font-weight:750}" +
      "#mobile-master-key .mmk-role-row [aria-pressed=true]{border-bottom-color:#00B14F;color:#047857}#mobile-master-key .mmk-launcher{position:fixed;top:10px;left:50%;z-index:100002;pointer-events:auto;transform:translateX(-50%);min-height:36px;border:1px solid #E2E8F0;border-radius:999px;background:#fff;color:#047857;box-shadow:0 4px 14px rgba(15,23,42,.1)}";
    document.head.appendChild(style);
    root = document.createElement("div");
    root.id = "mobile-master-key";
    root.innerHTML =
      '<section class="mmk-cockpit" aria-label="Commander Key"><header class="mmk-header"><h1>COMMANDER KEY</h1><p class="mmk-subtitle">MOBILE MASTER KEY · Build ' + BUILD + '</p><button type="button" class="mmk-pc-view" data-full-view>PC View</button></header>' +
      '<div class="mmk-pulse-row"><span class="mmk-pulse" data-pulse>Vault: … · QR Pass: … · Seal: OK</span><button type="button" class="mmk-refresh" data-refresh>↻ Pulse</button></div>' +
      '<div class="mmk-power-list"><button type="button" class="mmk-power mmk-power-primary" data-open-qr>Tạo Thiệp QR Đế Gia</button><button type="button" class="mmk-power mmk-power-vault" data-open-vault>Kho Học Liệu Seal Vàng</button>' +
      '<button type="button" class="mmk-power mmk-power-command" data-open-command>Điều Phối (Update · Recall · Hủy)</button></div>' +
      '<nav class="mmk-role-row" aria-label="Role Switch"><button type="button" data-role="commander">Commander</button><span aria-hidden="true">·</span><button type="button" data-role="parent">Parent</button><span aria-hidden="true">·</span><button type="button" data-role="student">Student</button></nav></section>' +
      '<button type="button" class="mmk-launcher" data-launcher hidden>Commander Key</button>';
    document.body.appendChild(root);
    root.querySelector("[data-full-view]").addEventListener("click", function () { showCockpit(false); });
    root.querySelector("[data-launcher]").addEventListener("click", function () { showCockpit(true); });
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

  function unmount() {
    if (root) root.remove(); if (style) style.remove(); root = null; style = null;
  }

  function syncViewport() {
    if (!isAllowed()) { unmount(); return; }
    mount();
  }

  function boot() {
    if (!isCommanderUrl()) return;
    window.addEventListener("resize", syncViewport);
    window.addEventListener("popstate", syncViewport);
    syncViewport();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true }); else boot();
})();
