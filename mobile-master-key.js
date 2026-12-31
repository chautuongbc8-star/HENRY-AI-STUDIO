(function () {
  "use strict";

  var BUILD = "31.12.19b";
  var EXPORT_KEY = "henry_mobile_qr_pass_exports";
  var ROLE_KEY = "henry_mobile_test_role";
  var root;
  var style;
  var exportHandler;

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
        return;
      }
      var createPass = document.querySelector("#createQrPassBtn, #bespokeGenerate");
      if (createPass) createPass.click();
      else setStatus("Chưa tìm thấy chức năng mở Thiệp QR trên trang này.");
    });
  }

  function createPass() {
    if (!isAllowed()) return;
    var button = document.querySelector("#createQrPassBtn, #bespokeGenerate");
    if (!button) {
      setStatus("Chưa tìm thấy nút tạo QR Pass.");
      return;
    }
    showCockpit(false);
    button.click();
  }

  function openVault(withBackup) {
    if (!isAllowed()) return;
    var nav = document.querySelector('.nav-button[data-view="resources"]');
    if (!nav) {
      setStatus("Không tìm thấy lối vào Digital Resource Vault.");
      return;
    }
    showCockpit(false);
    nav.click();
    if (withBackup) {
      window.setTimeout(function () {
        var backup = document.getElementById("vaultBackup");
        if (backup) backup.click();
        else setStatus("Đã mở Vault nhưng chưa tìm thấy nút Backup Vault (JSON).");
      }, 80);
    }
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

  function recordExportAction(event) {
    var target = event.target && event.target.closest(
      "#createQrPassBtn, #bespokeGenerate, #henryBespokeQrPreview [data-qr-download], " +
      ".henry-qr-overlay [data-share], .henry-qr-overlay [data-download]"
    );
    if (!target || !isAllowed()) return;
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
      "#mobile-master-key{position:fixed;inset:0;z-index:100001;box-sizing:border-box;overflow:auto;background:#fff;color:#0F172A;font:15px/1.45 system-ui,-apple-system,Segoe UI,sans-serif}" +
      "#mobile-master-key *{box-sizing:border-box}#mobile-master-key.is-collapsed{background:transparent;pointer-events:none}" +
      "#mobile-master-key .mmk-cockpit{min-height:100%;padding:12px 12px 24px;background:linear-gradient(180deg,#fff,#f0fdf4)}" +
      "#mobile-master-key .mmk-header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px;border:1px solid #00B14F;border-radius:16px;background:#fff;box-shadow:0 6px 20px #00B14F18}" +
      "#mobile-master-key h1{margin:0;color:#0F172A;font-size:16px;font-weight:900;letter-spacing:.04em}#mobile-master-key .mmk-build{color:#166534;font-size:11px;font-weight:800}#mobile-master-key .mmk-panel{margin-top:10px;padding:12px;border:1px solid #00B14F;border-radius:16px;background:#fff;box-shadow:0 4px 16px #00B14F12}" +
      "#mobile-master-key h2{margin:0 0 9px;font-size:14px;font-weight:900}#mobile-master-key .mmk-grid,#mobile-master-key .mmk-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}#mobile-master-key .mmk-metric{padding:9px;border:1px solid #d1fae5;border-radius:12px;background:#fff}#mobile-master-key .mmk-label{display:block;font-size:11px;font-weight:800}" +
      "#mobile-master-key .mmk-value{display:block;min-height:22px;margin-top:3px;font-size:13px;font-weight:900;overflow-wrap:anywhere}#mobile-master-key .mmk-meter{height:5px;margin-top:7px;overflow:hidden;border-radius:9px;background:#e2e8f0}#mobile-master-key .mmk-meter-fill{display:block;width:8%;height:100%;border-radius:9px;background:#00B14F;animation:mmk-pulse 1.8s ease-in-out infinite alternate}" +
      "#mobile-master-key button{min-height:44px;padding:9px 11px;border:1px solid #00B14F;border-radius:12px;background:#fff;color:#0F172A;font:inherit;font-size:12px;font-weight:850;cursor:pointer;touch-action:manipulation;transition:background .16s,transform .16s}#mobile-master-key button:active{transform:scale(.98)}#mobile-master-key button:hover{background:#f0fdf4}#mobile-master-key .mmk-primary{background:#00B14F;color:#fff}" +
      "#mobile-master-key [aria-pressed=true]{background:#f0fdf4;border-width:2px;color:#047857}#mobile-master-key .mmk-note{margin:8px 0 0;color:#475569;font-size:11px}#mobile-master-key [data-status]{min-height:18px;margin:9px 2px 0;color:#166534;font-size:11px;font-weight:700}#mobile-master-key .mmk-launcher{position:fixed;right:12px;bottom:12px;z-index:100002;pointer-events:auto;background:#00B14F;color:#fff;box-shadow:0 5px 18px #00B14F44}" +
      "@keyframes mmk-pulse{from{opacity:.55;transform:scaleX(.86);transform-origin:left}to{opacity:1;transform:scaleX(1);transform-origin:left}}" +
      "@media(prefers-reduced-motion:reduce){#mobile-master-key .mmk-meter-fill{animation:none}}";
    document.head.appendChild(style);
    root = document.createElement("div");
    root.id = "mobile-master-key";
    root.innerHTML =
      '<section class="mmk-cockpit" aria-label="Mobile Master Key cockpit"><header class="mmk-header"><div><h1>MOBILE MASTER KEY</h1><span class="mmk-build">Build ' + BUILD + '</span></div><button type="button" data-full-view>Mở khóa / Full PC View</button></header>' +
      '<section class="mmk-panel"><h2>Trạm 1 — Live Pulse &amp; Role Switch</h2><div class="mmk-grid">' +
      '<article class="mmk-metric" data-metric="vault"><span class="mmk-label">Gói Học Liệu Vault</span><strong class="mmk-value" data-value>…</strong><div class="mmk-meter"><span class="mmk-meter-fill"></span></div></article><article class="mmk-metric" data-metric="exports"><span class="mmk-label">Thiệp QR / Pass Đã Xuất</span><strong class="mmk-value" data-value>…</strong><div class="mmk-meter"><span class="mmk-meter-fill"></span></div></article>' +
      '<article class="mmk-metric" data-metric="seal"><span class="mmk-label">Seal / Recall</span><strong class="mmk-value" data-value>…</strong><div class="mmk-meter"><span class="mmk-meter-fill"></span></div></article></div>' +
      '<p class="mmk-note">Số QR/Pass là lượt tạo hoặc tải được ghi nhận trên thiết bị này.</p><button type="button" data-refresh>Refresh Pulse</button><div class="mmk-actions" role="group" aria-label="Role preview">' +
      '<button type="button" data-role="commander">Commander</button><button type="button" data-role="parent">Parent (A / Pro H)</button><button type="button" data-role="student">Student (a / H)</button></div><p class="mmk-note" data-role-preview>Role preview: Commander · test only</p></section>' +
      '<section class="mmk-panel"><h2>Trạm 2 — Instant QR &amp; Passcode</h2><div class="mmk-actions"><button type="button" class="mmk-primary" data-open-qr>Thiệp QR Đối tác</button><button type="button" data-create-pass>Tạo QR Pass</button></div></section>' +
      '<section class="mmk-panel"><h2>Trạm 3 — Seal &amp; Push (Vault)</h2><div class="mmk-actions"><button type="button" data-open-vault>Mở Digital Resource Vault</button><button type="button" data-vault-backup>Backup Vault (JSON)</button></div></section>' +
      '<section class="mmk-panel"><h2>Trạm 4 — Remote Command</h2><button type="button" class="mmk-primary" data-open-command>Update · Recall · Hủy</button><p class="mmk-note">Mở bảng điều phối hiện có; lệnh mô phỏng vẫn yêu cầu Admin PIN.</p></section>' +
      '<p data-status role="status" aria-live="polite"></p></section><button type="button" class="mmk-launcher" data-launcher hidden>Mobile Master Key</button>';
    document.body.appendChild(root);
    root.querySelector("[data-full-view]").addEventListener("click", function () { showCockpit(false); });
    root.querySelector("[data-launcher]").addEventListener("click", function () { showCockpit(true); });
    root.querySelector("[data-refresh]").addEventListener("click", refreshPulse); root.querySelector("[data-open-qr]").addEventListener("click", openQrCard);
    root.querySelector("[data-create-pass]").addEventListener("click", createPass);
    root.querySelector("[data-open-vault]").addEventListener("click", function () { openVault(false); }); root.querySelector("[data-vault-backup]").addEventListener("click", function () { openVault(true); });
    root.querySelector("[data-open-command]").addEventListener("click", openRemoteCommand);
    root.querySelectorAll("[data-role]").forEach(function (button) {
      button.addEventListener("click", function () { saveRole(button.getAttribute("data-role")); });
    });
    exportHandler = recordExportAction;
    document.addEventListener("click", exportHandler, true);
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
    if (exportHandler) document.removeEventListener("click", exportHandler, true); exportHandler = null;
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
