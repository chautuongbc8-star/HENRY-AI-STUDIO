(function () {
  "use strict";

  var labels = {
    home: ["Overview", "Tổng quan"],
    resources: ["Digital Resource Vault", "Kho tài nguyên số"],
    "henry-flashcard-app.html": ["Flashcard", "Thẻ ghi nhớ"],
    "henry-dictation-app.html": ["Dictation", "Nghe chép chính tả"],
    "henry-student-tracker.html": ["Student & Customer CRM", "Hồ sơ Học viên & CRM"],
    "henry-exam-generator.html": ["Exam & Grammar Studio", "Tạo đề & Học liệu Exam"],
    "henry-kahoot-arena.html": ["Our Space", "Our Space (Kho tinh hoa)"],
    "henry-steam-lab.html": ["STEAM Lab", "Phòng Lab STEAM"],
    "henry-live-class.html": ["Live Class", "Lớp học trực tuyến"]
  };
  var originalAttributes = new WeakMap();

  function installStyles() {
    if (document.getElementById("commander-platinum-theme-styles")) return;
    var style = document.createElement("style");
    style.id = "commander-platinum-theme-styles";
    style.textContent = [
      "body.henry-commander-platinum .app{grid-template-columns:256px minmax(0,1fr)!important}",
      "body.henry-commander-platinum .sidebar{box-sizing:border-box;width:256px;min-width:256px;max-width:256px;border-right:2px solid #F5B324;background:#0E4D32!important}",
      "body.henry-commander-platinum .sidebar .nav-label{color:#F5B324}",
      "body.henry-commander-platinum .sidebar .nav-button{align-items:center;min-width:0;padding:10px 9px;gap:10px}",
      "body.henry-commander-platinum .sidebar .nav-button .nav-icon{flex:0 0 19px;color:#F97316}",
      "body.henry-commander-platinum .sidebar .nav-button.active{border:1px solid #F5B324;background:#00B14F!important;color:#fff;box-shadow:0 0 12px #00B14F40}",
      "body.henry-commander-platinum .sidebar .nav-button.active .nav-icon{color:#F97316}",
      "body.henry-commander-platinum .sidebar .nav-meta{min-width:0;flex:1 1 auto}",
      "body.henry-commander-platinum .sidebar .nav-name{overflow:visible;text-overflow:clip;white-space:normal;line-height:1.25}",
      "body.henry-commander-platinum .sidebar .side-footer{border:1px solid #F5B324;border-radius:10px;padding:10px;color:#F5B324}",
      "body.henry-commander-platinum .sidebar .brand-caption{color:#F5B324}",
      "body.henry-commander-platinum .sidebar .brand{position:relative}",
      "body.henry-commander-platinum .sidebar .commander-return{border-color:#F97316;color:#fff;background:#F9731620}",
      "body.henry-commander-platinum .sidebar .commander-return .line-icon{color:#F97316}",
      "body.henry-commander-platinum .henry-commander-badge{position:absolute;top:0;right:0;padding:3px 7px;border:1px solid #F5B324;border-radius:999px;background:#F97316;color:#fff;font-size:9px;font-weight:850;line-height:1.2}",
      "body.henry-commander-platinum #bespokeMode{border-color:#F97316!important;box-shadow:0 0 0 2px #F9731630}",
      "body.henry-commander-platinum .topbar-tools{gap:12px}",
      "body.henry-commander-platinum #elevenLabsPill{flex:0 0 auto;min-width:max-content;margin-left:6px;border-color:#F5B324}",
      "body.henry-commander-platinum #bespokePreviewBtn{flex:0 0 auto;margin-right:4px}",
      "@media(max-width:768px){body.henry-commander-platinum .app{display:block!important;grid-template-columns:minmax(0,1fr)!important}body.henry-commander-platinum .sidebar{width:100%;min-width:0;max-width:none;border-right:0;border-bottom:2px solid #F5B324}body.henry-commander-platinum .sidebar .nav-name{white-space:nowrap}}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function rememberText(element) {
    if (!element.hasAttribute("data-henry-platinum-text")) {
      element.setAttribute("data-henry-platinum-text", element.textContent);
    }
  }

  function setAttribute(element, name, value) {
    var saved = originalAttributes.get(element);
    if (!saved) {
      saved = {};
      originalAttributes.set(element, saved);
    }
    if (!Object.prototype.hasOwnProperty.call(saved, name)) {
      saved[name] = element.hasAttribute(name) ? element.getAttribute(name) : null;
    }
    element.setAttribute(name, value);
  }

  function restoreSidebar() {
    document.querySelectorAll(".sidebar [data-henry-platinum-text]").forEach(function (element) {
      element.textContent = element.getAttribute("data-henry-platinum-text");
      element.removeAttribute("data-henry-platinum-text");
    });
    document.querySelectorAll(".sidebar .nav-button").forEach(function (button) {
      var saved = originalAttributes.get(button);
      if (!saved) return;
      ["title", "aria-label"].forEach(function (name) {
        if (saved[name] === null) button.removeAttribute(name);
        else button.setAttribute(name, saved[name]);
      });
      originalAttributes.delete(button);
    });
  }

  function sync() {
    var body = document.body;
    if (!body) return;
    var isCommander = window.henryCommanderActive === true;
    body.classList.toggle("henry-commander-platinum", isCommander);
    if (!isCommander) {
      restoreSidebar();
      var oldBadge = document.querySelector(".henry-commander-badge");
      if (oldBadge) oldBadge.remove();
      return;
    }

    installStyles();
    var sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;
    var badge = sidebar.querySelector(".henry-commander-badge");
    var brand = sidebar.querySelector(".brand");
    if (!badge && brand) {
      badge = document.createElement("span");
      badge.className = "henry-commander-badge";
      badge.textContent = "Commander";
      brand.appendChild(badge);
    }

    var english = (document.documentElement.lang || "vi").toLowerCase().indexOf("en") === 0;
    var headings = sidebar.querySelectorAll(".nav-label");
    ["WORKSPACE", "TEACHING TOOLS"].forEach(function (text, index) {
      var heading = headings[index];
      if (!heading) return;
      rememberText(heading);
      var headingText = english ? text : (index === 0 ? "KHÔNG GIAN LÀM VIỆC" : "CÔNG CỤ GIẢNG DẠY");
      if (heading.textContent !== headingText) heading.textContent = headingText;
    });

    sidebar.querySelectorAll("#mainNav .nav-button, #moduleNav .nav-button").forEach(function (button) {
      var key = button.getAttribute("data-view");
      if (!key) key = (button.getAttribute("data-module") || "").split("/").pop().toLowerCase();
      var pair = labels[key];
      var name = button.querySelector(".nav-name");
      if (!pair || !name) return;
      var text = pair[english ? 0 : 1];
      rememberText(name);
      if (name.textContent !== text) name.textContent = text;
      setAttribute(button, "title", text);
      setAttribute(button, "aria-label", text);
    });
  }

  sync();
  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "lang"],
    childList: true,
    subtree: true
  });
})();
