(function () {
  "use strict";

  var logo = null;
  var panel = null;
  var active = false;
  var savedAttributes = null;
  var style;

  function isCommander() {
    return window.henryCommanderActive === true;
  }

  function installStyles() {
    if (document.getElementById("henryCommanderTriadStyles")) return;
    style = document.createElement("style");
    style.id = "henryCommanderTriadStyles";
    style.textContent = [
      "body.henry-commander-triad #recallFab{display:none!important}",
      "body.henry-commander-triad .brand-logo-svg{cursor:pointer;transition:filter .2s ease,transform .2s ease}",
      "body.henry-commander-triad .brand-logo-svg.henry-triad-trigger:hover{filter:drop-shadow(0 0 5px #F5B324) drop-shadow(0 0 11px rgba(245,179,36,.72));transform:scale(1.035)}",
      "#henryCommanderTriadPanel{position:fixed;z-index:2147483200;left:14px;top:92px;width:min(330px,calc(100vw - 28px));box-sizing:border-box;padding:0 14px 12px;border:1.5px solid #F5B324;border-radius:18px;background:#FFFFFF;color:#064E3B;box-shadow:0 18px 48px rgba(6,78,59,.24);opacity:0;transform:translateY(-8px) scale(.98);transition:opacity .22s ease,transform .22s cubic-bezier(.16,1,.3,1)}",
      "#henryCommanderTriadPanel[hidden]{display:none!important}",
      "#henryCommanderTriadPanel.is-open{opacity:1;transform:none}",
      "#henryCommanderTriadPanel header{margin:0 -14px 12px;padding:12px 14px;border-radius:16px 16px 0 0;background:#00B14F;color:#FFFFFF;font-size:13px;font-weight:900;letter-spacing:.04em}",
      "#henryCommanderTriadPanel .henry-triad-actions{display:grid;gap:8px}",
      "#henryCommanderTriadPanel button{min-height:42px;padding:8px 12px;border:1px solid #F5B324;border-radius:11px;background:linear-gradient(180deg,#FFFFFF,#F0FDF4);color:#065F46;font:800 12px Arial,sans-serif;text-align:left;cursor:pointer}",
      "#henryCommanderTriadPanel button:hover:not(:disabled){box-shadow:0 0 0 2px rgba(245,179,36,.2);transform:translateY(-1px)}",
      "#henryCommanderTriadPanel button:disabled{opacity:.55;cursor:not-allowed}",
      "#henryCommanderTriadPanel .henry-triad-note{margin:8px 2px;color:#64748B;font-size:10px;line-height:1.45}",
      "#henryCommanderTriadPanel [data-feedback]{display:block;margin-top:8px;color:#047857;font-size:11px;font-weight:750;text-align:center;text-decoration:underline;text-underline-offset:3px;cursor:pointer}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function makePanel() {
    if (panel) return;
    panel = document.createElement("section");
    panel.id = "henryCommanderTriadPanel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Bộ 3 Quyền Lực Tổng Chỉ Huy");
    panel.innerHTML =
      '<header>BỘ 3 QUYỀN LỰC TỔNG CHỈ HUY</header>' +
      '<div class="henry-triad-actions">' +
      '<button type="button" data-action="update">UPDATE · Phát lệnh &amp; Xuất gói</button>' +
      '<button type="button" data-action="recall" disabled title="Chưa có backend để thu hồi bản phát hành từ xa.">RECALL · Thu hồi từ xa (chưa khả dụng)</button>' +
      '<button type="button" data-action="freeze">HỦY / FREEZE · Khóa giao diện Commander</button>' +
      '</div>' +
      '<p class="henry-triad-note">UPDATE chỉ xuất bundle cục bộ. RECALL chưa thể thu hồi từ xa. FREEZE chỉ khóa Commander, không khóa mã hoặc phiên Student.</p>' +
      '<a href="#" data-feedback>Mở hộp thoại Feedback / Báo cáo</a>';
    panel.addEventListener("click", onPanelClick);
    document.body.appendChild(panel);
  }

  function setExpanded(expanded) {
    if (logo) logo.setAttribute("aria-expanded", expanded ? "true" : "false");
  }

  function closePanel() {
    if (!panel || panel.hidden) return;
    panel.classList.remove("is-open");
    setExpanded(false);
    window.setTimeout(function () {
      if (panel && !panel.classList.contains("is-open")) panel.hidden = true;
    }, 240);
  }

  function togglePanel() {
    if (!active || !isCommander()) return;
    makePanel();
    if (!panel.hidden && panel.classList.contains("is-open")) {
      closePanel();
      return;
    }
    panel.hidden = false;
    setExpanded(true);
    window.requestAnimationFrame(function () {
      if (panel && !panel.hidden && active) panel.classList.add("is-open");
    });
  }

  function onLogoKeydown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      togglePanel();
    }
  }

  function onDocumentKeydown(event) {
    if (event.key === "Escape") closePanel();
  }

  function onOutsidePointer(event) {
    if (!panel || panel.hidden || panel.contains(event.target) || event.target === logo) return;
    closePanel();
  }

  function onPanelClick(event) {
    var action = event.target.closest("[data-action]");
    if (action) {
      if (action.dataset.action === "update") {
        var publishButton = document.getElementById("publishBundle");
        if (!publishButton) {
          window.alert("Không tìm thấy chức năng xuất bundle hiện có.");
          return;
        }
        closePanel();
        publishButton.click();
      } else if (action.dataset.action === "freeze") {
        if (!window.confirm("Thao tác này chỉ khóa giao diện Commander hiện tại, không khóa mã hoặc phiên Student. Tiếp tục?")) return;
        closePanel();
        var lockButton = document.getElementById("commanderQuickLockBtn");
        if (!lockButton) {
          window.alert("Không tìm thấy chức năng khóa Commander hiện có.");
          return;
        }
        lockButton.click();
      }
      return;
    }
    if (event.target.closest("[data-feedback]")) {
      event.preventDefault();
      closePanel();
      var feedbackButton = document.getElementById("recallFab");
      if (feedbackButton) feedbackButton.click();
      else window.alert("Hộp thoại Feedback hiện chưa sẵn sàng.");
    }
  }

  function attachLogo(target) {
    if (logo === target) return;
    detachLogo();
    logo = target;
    savedAttributes = {};
    ["role", "tabindex", "aria-haspopup", "aria-expanded", "title"].forEach(function (name) {
      savedAttributes[name] = logo.hasAttribute(name) ? logo.getAttribute(name) : null;
    });
    logo.classList.add("henry-triad-trigger");
    logo.setAttribute("role", "button");
    logo.setAttribute("tabindex", "0");
    logo.setAttribute("aria-haspopup", "dialog");
    logo.setAttribute("aria-expanded", "false");
    logo.setAttribute("title", "Mở Bộ 3 Quyền Lực Tổng Chỉ Huy");
    logo.addEventListener("click", togglePanel);
    logo.addEventListener("keydown", onLogoKeydown);
  }

  function detachLogo() {
    if (!logo) return;
    logo.removeEventListener("click", togglePanel);
    logo.removeEventListener("keydown", onLogoKeydown);
    logo.classList.remove("henry-triad-trigger");
    if (savedAttributes) {
      Object.keys(savedAttributes).forEach(function (name) {
        if (savedAttributes[name] === null) logo.removeAttribute(name);
        else logo.setAttribute(name, savedAttributes[name]);
      });
    }
    logo = null;
    savedAttributes = null;
  }

  function sync() {
    var shouldActivate = isCommander();
    if (shouldActivate) {
      installStyles();
      document.body.classList.add("henry-commander-triad");
      active = true;
      var target = document.querySelector(".sidebar .brand-logo-svg");
      if (target) attachLogo(target);
      return;
    }
    if (!active) return;
    active = false;
    closePanel();
    detachLogo();
    document.body.classList.remove("henry-commander-triad");
  }

  document.addEventListener("keydown", onDocumentKeydown);
  document.addEventListener("pointerdown", onOutsidePointer);
  window.addEventListener("resize", sync);
  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
    childList: true,
    subtree: true
  });
  sync();
})();
