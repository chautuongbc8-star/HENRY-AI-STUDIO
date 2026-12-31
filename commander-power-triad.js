(function () {
  "use strict";

  var powers = {
    update: {
      label: "UPDATE",
      description: "Mô phỏng phát gói học liệu/thông báo xuống Student (MY STORE) & Parent (MY LESSON)."
    },
    recall: {
      label: "RECALL",
      description: "Mô phỏng thu hồi gói vừa phát."
    },
    freeze: {
      label: "HỦY / FREEZE",
      description: "Mô phỏng khóa tạm thời quyền truy cập phiên học."
    }
  };
  var lastTap = 0;
  var closeTimer = 0;

  function installStyles() {
    if (document.getElementById("commander-power-triad-styles")) return;
    var style = document.createElement("style");
    style.id = "commander-power-triad-styles";
    style.textContent = [
      ".commander-power-triad{max-height:0;overflow:hidden;opacity:0;transform:translateY(8px);transition:max-height .24s ease,opacity .2s ease,transform .24s ease;box-sizing:border-box;margin:0 0 0;padding:0 10px;border:1px solid #F5B324;border-radius:14px;background:#fff;color:#1E293B;box-shadow:0 10px 24px rgba(30,41,59,.14)}",
      ".commander-power-triad.is-open{max-height:70vh;overflow-y:auto;opacity:1;transform:translateY(0);margin-bottom:10px;padding:0 10px 10px}",
      ".commander-power-triad[hidden]{display:none!important}",
      ".commander-power-triad-head{margin:0 -10px 10px;padding:11px 12px;border-radius:13px 13px 0 0;background:#00B14F;color:#fff;font-size:12px;font-weight:850;letter-spacing:.04em}",
      ".commander-power-triad-intro{margin:0 0 9px;color:#475569;font-size:11px;line-height:1.45}",
      ".commander-power-triad-actions{display:grid;gap:7px}",
      ".commander-power-triad-actions button,.commander-power-triad-auth button{min-height:38px;border:1px solid #F5B324;border-radius:9px;background:#fff;color:#166534;font:inherit;font-size:11px;font-weight:700;cursor:pointer}",
      ".commander-power-triad-actions button{padding:8px;text-align:left}",
      ".commander-power-triad-actions button:hover,.commander-power-triad-auth button:hover{background:#F0FDF4}",
      ".commander-power-triad button:disabled{opacity:.55;cursor:not-allowed}",
      ".commander-power-triad-auth{display:grid;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid #F5B324}",
      ".commander-power-triad-auth[hidden]{display:none!important}",
      ".commander-power-triad-auth label{font-size:11px;font-weight:750}",
      ".commander-power-triad-auth input{box-sizing:border-box;width:100%;min-height:40px;padding:8px 10px;border:1px solid #CBD5E1;border-radius:8px;background:#fff;color:#0F172A;font:inherit}",
      ".commander-power-triad-auth-actions{display:grid;grid-template-columns:1fr 1fr;gap:7px}",
      ".commander-power-triad-auth .commander-power-triad-confirm{background:#00B14F;color:#fff}",
      ".commander-power-triad-error{min-height:16px;margin:0;color:#B91C1C;font-size:11px;font-weight:750}",
      ".commander-power-triad-status{margin:10px 0 0;padding:8px;border:1px solid #E2E8F0;border-radius:8px;background:#F8FAFC;color:#334155;font-size:10px;line-height:1.45}",
      ".commander-power-triad-log{display:grid;gap:5px;margin:6px 0 0;padding-left:16px;color:#475569;font-size:10px;line-height:1.4}",
      "@media(max-width:767px){.commander-power-triad.is-open{max-height:55vh}}"
    ].join("");
    document.head.appendChild(style);
  }

  function initialize() {
    var button = document.getElementById("commanderReturnBtn");
    if (!button || !button.parentNode) return;
    installStyles();

    var panel = document.createElement("section");
    panel.id = "commanderPowerTriad";
    panel.className = "commander-power-triad";
    panel.hidden = true;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-label", "Bộ 3 Quyền Lực Tổng Chỉ Huy (Mô phỏng)");
    panel.innerHTML =
      '<h2 class="commander-power-triad-head">Bộ 3 Quyền Lực Tổng Chỉ Huy · Mô phỏng</h2>' +
      '<p class="commander-power-triad-intro">Mọi thao tác dưới đây chỉ ghi nhận mô phỏng trên giao diện này.</p>' +
      '<div class="commander-power-triad-actions">' +
      '<button type="button" data-power="update">UPDATE · Phát Lệnh &amp; Đồng Bộ</button>' +
      '<button type="button" data-power="recall">RECALL · Thu Hồi Tức Khắc</button>' +
      '<button type="button" data-power="freeze">HỦY / FREEZE · Ngắt Mạch &amp; Đóng Băng</button>' +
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
      '<ol class="commander-power-triad-log" aria-label="Nhật ký mô phỏng"></ol>';
    button.parentNode.insertBefore(panel, button);

    var actions = panel.querySelector(".commander-power-triad-actions");
    var auth = panel.querySelector(".commander-power-triad-auth");
    var input = panel.querySelector("#commanderPowerTriadKey");
    var error = panel.querySelector(".commander-power-triad-error");
    var confirm = panel.querySelector(".commander-power-triad-confirm");
    var cancel = panel.querySelector(".commander-power-triad-cancel");
    var status = panel.querySelector(".commander-power-triad-status");
    var log = panel.querySelector(".commander-power-triad-log");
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
      panel.classList.remove("is-open");
      closeTimer = window.setTimeout(function () { panel.hidden = true; }, 250);
      unlockActions();
      button.setAttribute("aria-expanded", "false");
    }

    function openPanel() {
      window.clearTimeout(closeTimer);
      panel.hidden = false;
      window.requestAnimationFrame(function () { panel.classList.add("is-open"); });
      button.setAttribute("aria-expanded", "true");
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
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") execute();
    });

    button.addEventListener("click", function (event) {
      if (window.henryCommanderActive !== true) return;
      var now = Date.now();
      var overview = Boolean(document.querySelector('.nav-button[data-view="home"].active'));
      if (!panel.hidden) {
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
