(function () {
  "use strict";

  var BUILD_ID = "31.12.15g";
  var powers = {
    update: {
      label: "UPDATE",
      title: "Phát Lệnh & Đồng Bộ",
      description: "Đẩy gói học liệu/thông báo xuống Student (MY STORE) & Parent (MY LESSON)."
    },
    recall: {
      label: "RECALL",
      title: "Thu Hồi Tức Khắc",
      description: "Rút lại ngay gói học liệu hoặc thông báo vừa phát."
    },
    freeze: {
      label: "HỦY / FREEZE",
      title: "Ngắt Mạch & Đóng Băng",
      description: "Khóa tạm thời phiên truy cập để bảo vệ kỷ luật lớp học."
    }
  };
  var lastTap = 0;
  var closeTimer = 0;

  function installStyles() {
    if (document.getElementById("commander-power-triad-styles")) return;
    var style = document.createElement("style");
    style.id = "commander-power-triad-styles";
    style.setAttribute("data-build-id", BUILD_ID);
    style.textContent = [
      ".commander-power-triad-overlay{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;background:rgba(15,23,42,.48);backdrop-filter:blur(4px)}",
      ".commander-power-triad-overlay[hidden]{display:none!important}",
      ".commander-power-triad-overlay.is-open .commander-power-triad{opacity:1;transform:translateY(0) scale(1)}",
      ".commander-power-triad{box-sizing:border-box;width:min(440px,92vw);max-height:calc(100vh - 28px);overflow:auto;border:1.5px solid #F5B324;border-radius:18px;background:#FFFFFF;color:#1E293B;box-shadow:0 24px 60px rgba(0,0,0,.22);opacity:0;transform:translateY(8px) scale(.98);transition:opacity .2s ease,transform .2s ease}",
      ".commander-power-triad-header{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;padding:17px 18px;background:#00B14F;color:#fff}",
      ".commander-power-triad-title{margin:0;font-size:14px;font-weight:850;line-height:1.35;letter-spacing:.035em}",
      ".commander-power-triad-subtitle{margin:5px 0 0;color:#F5B324;font-size:11px;font-weight:750;letter-spacing:.04em}",
      ".commander-power-triad-close{flex:0 0 34px;width:34px;height:34px;margin:-5px -5px 0 0;border:1px solid rgba(255,255,255,.55);border-radius:9px;background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:25px;line-height:1;cursor:pointer}",
      ".commander-power-triad-close:hover{background:rgba(255,255,255,.24)}",
      ".commander-power-triad-body{padding:20px}",
      ".commander-power-triad-intro{margin:0 0 13px;color:#475569;font-size:12px;line-height:1.5}",
      ".commander-power-triad-actions{display:grid;gap:10px}",
      ".commander-power-triad-action{display:grid;gap:4px;width:100%;min-height:68px;padding:11px 13px;border:1px solid #F5B324;border-radius:12px;background:#fff;color:#166534;text-align:left;font:inherit;cursor:pointer;transition:background .16s,border-color .16s,transform .16s}",
      ".commander-power-triad-action:hover{border-color:#00B14F;background:#F0FDF4;transform:translateY(-1px)}",
      ".commander-power-triad-action:disabled{opacity:.55;cursor:not-allowed;transform:none}",
      ".commander-power-triad-action-title{font-size:13px;font-weight:850}",
      ".commander-power-triad-action-description{color:#475569;font-size:11px;line-height:1.45}",
      ".commander-power-triad-auth{display:grid;gap:9px;margin-top:16px;padding:14px;border:1px solid #F5B324;border-radius:12px;background:#FFFBEB}",
      ".commander-power-triad-auth[hidden]{display:none!important}",
      ".commander-power-triad-auth label{font-size:12px;font-weight:800}",
      ".commander-power-triad-auth input{box-sizing:border-box;width:100%;height:42px;padding:8px 11px;border:1px solid #CBD5E1;border-radius:8px;background:#fff;color:#0F172A;font:inherit}",
      ".commander-power-triad-auth-actions{display:grid;grid-template-columns:1fr auto;gap:8px}",
      ".commander-power-triad-auth-actions button{min-height:40px;padding:8px 12px;border:1px solid #F5B324;border-radius:9px;background:#fff;color:#166534;font:inherit;font-size:12px;font-weight:750;cursor:pointer}",
      ".commander-power-triad-auth-actions .commander-power-triad-confirm{border-color:#00B14F;background:#00B14F;color:#fff}",
      ".commander-power-triad-auth-actions button:hover{filter:brightness(.97)}",
      ".commander-power-triad-error{min-height:16px;margin:0;color:#B91C1C;font-size:12px;font-weight:750}",
      ".commander-power-triad-status{margin:14px 0 0;padding:10px;border:1px solid #E2E8F0;border-radius:9px;background:#F8FAFC;color:#334155;font-size:11px;line-height:1.5}",
      ".commander-power-triad-log{display:grid;gap:6px;margin:8px 0 0;padding-left:19px;color:#475569;font-size:11px;line-height:1.45}",
      "@media(max-width:480px){.commander-power-triad-header{padding:15px}.commander-power-triad-body{padding:16px}.commander-power-triad-title{font-size:13px}}",
      "@media(prefers-reduced-motion:reduce){.commander-power-triad,.commander-power-triad-action{transition:none}}"
    ].join("");
    document.head.appendChild(style);
  }

  function initialize() {
    var button = document.getElementById("commanderReturnBtn");
    if (!button || !document.body) return;
    installStyles();

    var overlay = document.createElement("div");
    overlay.id = "commanderPowerTriadOverlay";
    overlay.className = "commander-power-triad-overlay";
    overlay.hidden = true;
    overlay.innerHTML =
      '<section class="commander-power-triad" role="dialog" aria-modal="true" aria-labelledby="commanderPowerTriadTitle">' +
      '<header class="commander-power-triad-header"><div>' +
      '<h2 class="commander-power-triad-title" id="commanderPowerTriadTitle">BỘ 3 QUYỀN LỰC TỔNG CHỈ HUY</h2>' +
      '<p class="commander-power-triad-subtitle">Master Command Triad · Simulation</p>' +
      '</div><button type="button" class="commander-power-triad-close" aria-label="Đóng">×</button></header>' +
      '<div class="commander-power-triad-body">' +
      '<p class="commander-power-triad-intro">Các quyền lực dưới đây chỉ ghi nhận mô phỏng trên giao diện này.</p>' +
      '<div class="commander-power-triad-actions">' +
      '<button type="button" class="commander-power-triad-action" data-power="update"><span class="commander-power-triad-action-title">UPDATE — Phát Lệnh &amp; Đồng Bộ</span><span class="commander-power-triad-action-description">Đẩy gói học liệu/thông báo xuống Student (MY STORE) &amp; Parent (MY LESSON).</span></button>' +
      '<button type="button" class="commander-power-triad-action" data-power="recall"><span class="commander-power-triad-action-title">RECALL — Thu Hồi Tức Khắc</span><span class="commander-power-triad-action-description">Rút lại ngay gói học liệu hoặc thông báo vừa phát.</span></button>' +
      '<button type="button" class="commander-power-triad-action" data-power="freeze"><span class="commander-power-triad-action-title">HỦY / FREEZE — Ngắt Mạch &amp; Đóng Băng</span><span class="commander-power-triad-action-description">Khóa tạm thời phiên truy cập để bảo vệ kỷ luật lớp học.</span></button>' +
      "</div>" +
      '<div class="commander-power-triad-auth" hidden>' +
      '<label for="commanderPowerTriadKey">Master Key / Admin PIN</label>' +
      '<input id="commanderPowerTriadKey" type="password" inputmode="numeric" autocomplete="current-password">' +
      '<p class="commander-power-triad-error" role="alert"></p>' +
      '<div class="commander-power-triad-auth-actions">' +
      '<button type="button" class="commander-power-triad-confirm">Xác Nhận Thực Thi</button>' +
      '<button type="button" class="commander-power-triad-cancel">Hủy</button>' +
      "</div></div>" +
      '<div class="commander-power-triad-status" role="status" aria-live="polite">Chưa có lệnh mô phỏng.</div>' +
      '<ol class="commander-power-triad-log" aria-label="Nhật ký mô phỏng"></ol></div></section>';
    document.body.appendChild(overlay);

    var actions = overlay.querySelector(".commander-power-triad-actions");
    var auth = overlay.querySelector(".commander-power-triad-auth");
    var input = overlay.querySelector("#commanderPowerTriadKey");
    var error = overlay.querySelector(".commander-power-triad-error");
    var confirm = overlay.querySelector(".commander-power-triad-confirm");
    var cancel = overlay.querySelector(".commander-power-triad-cancel");
    var closeButton = overlay.querySelector(".commander-power-triad-close");
    var status = overlay.querySelector(".commander-power-triad-status");
    var log = overlay.querySelector(".commander-power-triad-log");
    var selectedPower = "";

    function unlockActions() {
      actions.querySelectorAll("button").forEach(function (item) { item.disabled = false; });
      selectedPower = "";
      input.value = "";
      error.textContent = "";
      auth.hidden = true;
    }

    function closePanel() {
      window.clearTimeout(closeTimer);
      overlay.classList.remove("is-open");
      overlay.hidden = true;
      unlockActions();
      button.setAttribute("aria-expanded", "false");
      button.focus();
    }

    function openPanel() {
      window.clearTimeout(closeTimer);
      overlay.hidden = false;
      window.requestAnimationFrame(function () {
        if (!overlay.hidden) overlay.classList.add("is-open");
      });
      button.setAttribute("aria-expanded", "true");
      closeButton.focus();
    }

    function addLog(message) {
      var entry = document.createElement("li");
      entry.textContent = new Date().toLocaleString() + " — " + message;
      log.insertBefore(entry, log.firstChild);
      while (log.children.length > 5) log.removeChild(log.lastChild);
      status.textContent = message;
    }

    function choosePower(event) {
      var target = event.target.closest("[data-power]");
      if (!target || !actions.contains(target) || window.henryCommanderActive !== true) return;
      selectedPower = target.getAttribute("data-power");
      if (!powers[selectedPower]) return;
      actions.querySelectorAll("button").forEach(function (item) { item.disabled = true; });
      error.textContent = "";
      auth.hidden = false;
      input.value = "";
      input.focus();
    }

    function execute() {
      if (window.henryCommanderActive !== true || !powers[selectedPower]) return;
      var isValid = false;
      try {
        isValid = typeof window.henryVerifyCommanderPin === "function" &&
          window.henryVerifyCommanderPin(input.value);
      } catch (errorValue) {
        console.error("Commander Power Triad could not verify the Admin PIN.", errorValue);
        error.textContent = "Không thể kiểm tra Master Key — lệnh chưa được thực thi.";
        return;
      }
      if (!isValid) {
        error.textContent = "Sai Master Key — Từ chối thực thi lệnh";
        return;
      }
      var power = powers[selectedPower];
      addLog(power.label + ": " + power.description);
      unlockActions();
      closeTimer = window.setTimeout(closePanel, 2200);
    }

    actions.addEventListener("click", choosePower);
    confirm.addEventListener("click", execute);
    cancel.addEventListener("click", unlockActions);
    closeButton.addEventListener("click", closePanel);
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) closePanel();
    });
    overlay.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !overlay.hidden) {
        event.preventDefault();
        closePanel();
      }
    });
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") execute();
    });

    button.addEventListener("click", function (event) {
      if (window.henryCommanderActive !== true) return;
      var now = Date.now();
      var overview = Boolean(document.querySelector('.nav-button[data-view="home"].active'));
      if (!overlay.hidden) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closePanel();
        return;
      }
      if (overview || now - lastTap < 1400) {
        event.preventDefault();
        event.stopImmediatePropagation();
        lastTap = 0;
        openPanel();
        return;
      }
      lastTap = now;
    }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
