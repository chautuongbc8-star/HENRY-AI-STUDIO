(function () {
  "use strict";

  var BUILD = "31.12.20b";
  var EXPORT_KEY = "henry_mobile_qr_pass_exports";
  var ROLE_KEY = "henry_mobile_test_role";
  var root;
  var style;
  var exportHandler;
  var exportContainer;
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

  function setStatus(message) {
    var status = root && root.querySelector("[data-status]");
    if (status) status.textContent = message;
  }

  function setMetric(name, value, ratio) {
    var item = root && root.querySelector('[data-metric="' + name + '"]');
    if (!item) return;
    item.querySelector("[data-value]").textContent = value;
    item.querySelector(".mmk-meter-fill").style.width = Math.max(8, Math.min(100, ratio)) + "%";
  }

  function readLocalPulse() {
    try {
      var ticketsText = window.localStorage.getItem("henry_recall_tickets"), tickets = ticketsText ? JSON.parse(ticketsText) : [];
      if (!Array.isArray(tickets)) throw new TypeError("Recall ticket data is not an array.");
      var exportsValue = Number(window.localStorage.getItem(EXPORT_KEY) || "0");
      if (!Number.isFinite(exportsValue) || exportsValue < 0) throw new TypeError("QR export count is invalid.");
      var commanderActive = window.henryCommanderActive === true;
      setMetric("exports", String(exportsValue), 12 + exportsValue * 9);
      setMetric("seal", (commanderActive ? "Commander" : "Inactive") + " · Recall " + tickets.length, 22 + tickets.length * 8);
      return true;
    } catch (error) {
      console.error("Mobile Master Key could not read local pulse data.", error);
      setMetric("exports", "Unavailable", 10);
      setMetric("seal", "Unavailable", 10);
      setStatus("Không đọc được dữ liệu trạng thái trên thiết bị.");
      return false;
    }
  }

  async function refreshPulse() {
    if (!root || !isAllowed()) return;
    setStatus("Đang làm mới Live Pulse…");
    var localPulseAvailable = readLocalPulse();
    try {
      var vault = window.HenryVault;
      if (!vault || typeof vault.getAll !== "function") throw new Error("HenryVault.getAll is unavailable.");
      if (vault.ready && typeof vault.ready.then === "function") await vault.ready;
      var lessons = await vault.getAll("lessons");
      if (!Array.isArray(lessons)) throw new TypeError("HenryVault lessons data is not an array.");
      setMetric("vault", String(lessons.length), 12 + lessons.length * 7);
      if (localPulseAvailable) setStatus("Live Pulse đã cập nhật · " + new Date().toLocaleTimeString());
    } catch (error) {
      console.error("Mobile Master Key could not read HenryVault lessons.", error);
      setMetric("vault", "Unavailable", 10);
      setStatus("Không đọc được Gói Học Liệu HenryVault.");
    }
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
      root.querySelector("[data-role-preview]").textContent = "Role preview: " + role + " · test only";
      setStatus("Vai trò kiểm thử đã lưu trong phiên hiện tại.");
    } catch (error) {
      console.error("Mobile Master Key could not save the role preview.", error);
      setStatus("Không lưu được vai trò kiểm thử trong phiên.");
    }
  }

  function openQrCard() {
    if (!isAllowed()) return;
    showCockpit(false);
    window.requestAnimationFrame(function () {
      if (typeof window.openHenryPartnerQR === "function") {
        window.openHenryPartnerQR();
        var card = document.querySelector(".henry-qr-overlay");
        if (card) card.querySelectorAll("[data-share], [data-download]").forEach(function (button) {
          button.addEventListener("click", recordExportAction);
        });
        return;
      }
      var createPass = document.querySelector("#createQrPassBtn, #bespokeGenerate");
      if (createPass) createPass.click();
      else setStatus("Chưa tìm thấy chức năng mở Thiệp QR trên trang này.");
    });
  }

  function openVault() {
    if (!isAllowed()) return;
    var nav = document.querySelector('.nav-button[data-view="resources"]');
    if (!nav) {
      setStatus("Không tìm thấy lối vào Digital Resource Vault.");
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
      setStatus("Remote Command chỉ khả dụng trong phiên Commander đang hoạt động.");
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
      setMetric("exports", String(count + 1), 12 + (count + 1) * 9);
    } catch (error) {
      console.error("Mobile Master Key could not record a QR export action.", error);
      setStatus("Không lưu được lượt tạo/tải QR trên thiết bị.");
    }
  }

  function mount() {
    if (root || !isAllowed() || !document.body) return;
    style = document.createElement("style");
    style.id = "mobile-master-key-styles";
    style.textContent =
      "#mobile-master-key{position:fixed;inset:0;z-index:100001;pointer-events:none;background:transparent;color:#0F172A;font:14px/1.4 system-ui,-apple-system,Segoe UI,sans-serif}#mobile-master-key *{box-sizing:border-box}" +
      "#mobile-master-key .mmk-cockpit{position:absolute;inset:8px 8px 88px;overflow:auto;pointer-events:auto;padding:10px;border:1px solid rgba(212,175,55,.35);border-radius:22px;background:#fff;box-shadow:0 12px 32px rgba(15,23,42,.06)}" +
      "#mobile-master-key .mmk-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:8px 2px 11px;border-bottom:1px solid #ECFDF5}#mobile-master-key h1{margin:0;color:#0F172A;font-size:15px;font-weight:900;white-space:nowrap}" +
      "#mobile-master-key .mmk-subtitle{margin:2px 0 0;color:#475569;font-size:9px;font-weight:750;letter-spacing:.04em;white-space:nowrap}#mobile-master-key .mmk-header-actions{display:grid;justify-items:end;gap:4px}#mobile-master-key .mmk-build{padding:3px 7px;border:1px solid rgba(212,175,55,.35);border-radius:999px;background:#FFFBEB;color:#0F172A;font-size:9px;font-weight:850;white-space:nowrap}" +
      "#mobile-master-key .mmk-panel{margin-top:9px;padding:9px;border:1px solid rgba(212,175,55,.22);border-radius:16px;background:#F8FAFC}#mobile-master-key .mmk-section-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:7px}#mobile-master-key h2{margin:0;color:#0F172A;font-size:13px;font-weight:900}" +
      "#mobile-master-key .mmk-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#mobile-master-key .mmk-metric{min-width:0;padding:7px;border:1px solid rgba(212,175,55,.24);border-radius:12px;background:#fff}#mobile-master-key .mmk-label{display:block;color:#475569;font-size:10px;font-weight:800}#mobile-master-key .mmk-value{display:block;margin-top:3px;font-size:12px;font-weight:900;overflow-wrap:anywhere}" +
      "#mobile-master-key .mmk-meter{height:4px;margin-top:6px;overflow:hidden;border-radius:8px;background:#E2E8F0}#mobile-master-key .mmk-meter-fill{display:block;width:8%;height:100%;border-radius:8px;background:#00B14F;animation:mmk-pulse 1.8s ease-in-out infinite alternate}" +
      "#mobile-master-key button{min-height:44px;padding:8px 9px;border:1px solid rgba(212,175,55,.35);border-radius:999px;background:#fff;color:#0F172A;font:inherit;font-size:11px;font-weight:850;cursor:pointer;touch-action:manipulation;transition:background .16s,transform .16s}#mobile-master-key button:active{transform:scale(.98)}#mobile-master-key .mmk-refresh{min-height:30px;padding:3px 9px;border-color:#00B14F;color:#047857;font-size:10px}" +
      "#mobile-master-key .mmk-role-row{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#mobile-master-key .mmk-role-row button{min-width:0;padding:7px 3px}#mobile-master-key [aria-pressed=true]{border:1.5px solid #00B14F;background:#ECFDF5;color:#047857}" +
      "#mobile-master-key .mmk-role-preview{margin:6px 0 0;color:#475569;font-size:9px}#mobile-master-key .mmk-power-list{display:grid;gap:7px}#mobile-master-key .mmk-power{width:100%;min-height:46px;padding:9px 12px;border-radius:14px;text-align:left}" +
      "#mobile-master-key .mmk-power-primary{border-color:#00B14F;background:#00B14F;color:#fff}#mobile-master-key .mmk-power-gold{border-color:rgba(212,175,55,.55);background:#FFFBEB}#mobile-master-key [data-status]{min-height:16px;margin:7px 2px 0;color:#166534;font-size:10px;font-weight:700}" +
      "#mobile-master-key .mmk-launcher{position:fixed;top:10px;left:50%;z-index:100002;pointer-events:auto;transform:translateX(-50%);border-color:#00B14F;background:#fff;color:#047857;box-shadow:0 5px 18px rgba(15,23,42,.12)}" +
      "@keyframes mmk-pulse{from{opacity:.55;transform:scaleX(.86);transform-origin:left}to{opacity:1;transform:scaleX(1);transform-origin:left}}" +
      "@media(prefers-reduced-motion:reduce){#mobile-master-key .mmk-meter-fill{animation:none}}";
    document.head.appendChild(style);
    root = document.createElement("div");
    root.id = "mobile-master-key";
    root.innerHTML =
      '<section class="mmk-cockpit" aria-label="Commander Key"><header class="mmk-header"><div><h1>COMMANDER KEY</h1><p class="mmk-subtitle">MOBILE MASTER KEY · HENRY EDUTECH</p></div><div class="mmk-header-actions"><span class="mmk-build">Build ' + BUILD + '</span><button type="button" data-full-view>PC View</button></div></header>' +
      '<section class="mmk-panel"><div class="mmk-section-head"><h2>Live Pulse</h2><button type="button" class="mmk-refresh" data-refresh>↻ Pulse</button></div><div class="mmk-grid">' +
      '<article class="mmk-metric" data-metric="vault"><span class="mmk-label">Vault</span><strong class="mmk-value" data-value>…</strong><div class="mmk-meter"><span class="mmk-meter-fill"></span></div></article><article class="mmk-metric" data-metric="exports"><span class="mmk-label">QR Pass</span><strong class="mmk-value" data-value>…</strong><div class="mmk-meter"><span class="mmk-meter-fill"></span></div></article>' +
      '<article class="mmk-metric" data-metric="seal"><span class="mmk-label">Seal</span><strong class="mmk-value" data-value>…</strong><div class="mmk-meter"><span class="mmk-meter-fill"></span></div></article></div></section>' +
      '<section class="mmk-panel"><div class="mmk-section-head"><h2>Role Switch</h2></div><div class="mmk-role-row" role="group" aria-label="Role preview">' +
      '<button type="button" data-role="commander">Commander</button><button type="button" data-role="parent">Parent</button><button type="button" data-role="student">Student</button></div><p class="mmk-role-preview" data-role-preview>Role preview: Commander · test only</p></section>' +
      '<section class="mmk-panel mmk-power-list"><button type="button" class="mmk-power mmk-power-primary" data-open-qr>Tạo Thiệp QR</button><button type="button" class="mmk-power mmk-power-gold" data-open-vault>Kho Seal Vàng</button>' +
      '<button type="button" class="mmk-power" data-open-command>Update · Recall · Hủy</button></section><p data-status role="status" aria-live="polite"></p></section>' +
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
    exportContainer = document.querySelector(".bespoke-panel-actions");
    exportHandler = function (event) {
      var target = event.target && event.target.closest && event.target.closest(
        "#createQrPassBtn, #bespokeGenerate, #henryBespokeQrPreview [data-qr-download]"
      );
      if (target && exportContainer.contains(target)) recordExportAction();
    };
    if (exportContainer) exportContainer.addEventListener("click", exportHandler, true);
    try {
      var role = window.sessionStorage.getItem(ROLE_KEY) || "commander";
      root.querySelectorAll("[data-role]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.getAttribute("data-role") === role));
      });
      root.querySelector("[data-role-preview]").textContent = "Role preview: " + role + " · test only";
    } catch (error) {
      console.error("Mobile Master Key could not restore the role preview.", error);
      setStatus("Không đọc được vai trò kiểm thử đã lưu.");
    }
    refreshPulse();
  }

  function unmount() {
    if (exportHandler && exportContainer) exportContainer.removeEventListener("click", exportHandler, true);
    exportHandler = null; exportContainer = null;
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
