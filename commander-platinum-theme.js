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
  var originalStyles = new WeakMap();
  var roleOptionValues = null;

  function normalizeRoleSelector() {
    var select = document.getElementById("bespokeMode");
    if (!select) return;

    if (!roleOptionValues) {
      var sourceOptions = Array.prototype.slice.call(select.options);
      var studentOption = select.options[1];
      var schoolOption = sourceOptions.find(function (option) { return option.textContent.trim() === "School Partner"; });
      var investorOption = sourceOptions.find(function (option) { return option.textContent.trim() === "Investor Showcase"; });
      if (!studentOption || !schoolOption || !investorOption) return;
      roleOptionValues = {
        student: studentOption.value,
        studentLevels: sourceOptions.filter(function (option) { return /^Student\s/.test(option.textContent.trim()); }).map(function (option) { return option.value; }),
        school: schoolOption.value,
        investor: investorOption.value
      };
    }

    var options = [
      ["commander", "Commander"],
      [roleOptionValues.student, "Student"],
      ["parent", "Parent"],
      [roleOptionValues.school, "Partner"],
      [roleOptionValues.investor, "Investor"]
    ];
    var currentValue = select.value;
    var selectedValue = roleOptionValues.studentLevels.indexOf(currentValue) !== -1
      ? roleOptionValues.student
      : currentValue;
    var alreadyNormalized = select.options.length === options.length &&
      options.every(function (option, index) {
        return select.options[index].value === option[0] &&
          select.options[index].textContent === option[1];
      });
    if (alreadyNormalized) return;

    while (select.firstChild) select.removeChild(select.firstChild);
    options.forEach(function (option) {
      var element = document.createElement("option");
      element.value = option[0];
      element.textContent = option[1];
      select.appendChild(element);
    });
    select.value = options.some(function (option) { return option[0] === selectedValue; })
      ? selectedValue
      : "commander";
  }

  function installStyles() {
    if (document.getElementById("commander-platinum-theme-styles")) return;
    var style = document.createElement("style");
    style.id = "commander-platinum-theme-styles";
    style.setAttribute("data-build-id", "01.01.09b");
    style.textContent = [
      "#recallFab { display: none !important; }",
      "body.henry-commander-platinum .topbar .breadcrumb #henryCommanderBuildLabel{display:none!important}",
      "body.henry-commander-platinum .app{grid-template-columns:300px minmax(0,1fr)!important;padding-bottom:0!important}",
      "body.henry-commander-platinum .workspace,body.henry-commander-platinum .content{padding-bottom:0!important}",
      "body.henry-commander-platinum #henryIronLawBottomDock{display:none!important;visibility:hidden!important}",
      "body.henry-commander-platinum .sidebar{box-sizing:border-box;width:300px;min-width:300px;max-width:300px;border-right:1px solid #E2E8F0;background:#FFFFFF!important;color:#1E293B;box-shadow:2px 0 12px rgba(0,177,79,.04)}",
      "body.henry-commander-platinum .sidebar .brand{box-sizing:border-box;min-height:78px;margin:-21px -14px 18px;padding:10px 11px;background:linear-gradient(135deg,#00B14F 0%,#009A44 100%)!important;border-bottom:1.5px solid rgba(0,177,79,.22)}",
      "body.henry-commander-platinum .sidebar .brand-name{color:#FFFFFF!important}",
      "body.henry-commander-platinum .sidebar .brand-caption{color:#F5B324!important;letter-spacing:.08em;text-align:left}",
      "body.henry-commander-platinum .sidebar .nav-label{color:#64748B;letter-spacing:.08em}",
      "body.henry-commander-platinum .sidebar .nav-button{box-sizing:border-box;align-items:center;min-width:0;padding:10px 9px;gap:10px;border:1.5px solid transparent;color:#1E293B;background:transparent;overflow:visible!important}",
      "body.henry-commander-platinum .sidebar .nav-button .nav-icon{flex:0 0 19px;color:#00B14F}",
      "body.henry-commander-platinum .sidebar .nav-button:hover{border-color:rgba(0,177,79,.22);background:rgba(0,177,79,.06)!important;color:#009944}",
      "body.henry-commander-platinum .sidebar .nav-button.active{border:1.5px solid #00B14F;background:#ECFDF5!important;color:#047857!important;font-weight:800;box-shadow:none}",
      "body.henry-commander-platinum .sidebar .nav-button.active .nav-icon{color:#047857}",
      "body.henry-commander-platinum .sidebar .nav-meta{min-width:0;max-width:none;flex:1 1 auto;overflow:visible!important}",
      "body.henry-commander-platinum .sidebar .nav-name{display:block;max-width:none;overflow:visible!important;text-overflow:clip!important;white-space:normal!important;line-height:1.25}",
      "body.henry-commander-platinum .sidebar .side-footer{display:none!important}",
      "body.henry-commander-platinum .sidebar .commander-return{border-color:#E2E8F0;color:#1E293B;background:#F8FAFC}",
      "body.henry-commander-platinum .sidebar .commander-return .line-icon{color:#00B14F}",
      "body.henry-commander-platinum .app,body.henry-commander-platinum .workspace,body.henry-commander-platinum .content{background:#F8FAFC!important}",
      "body.henry-commander-platinum .topbar{background:linear-gradient(135deg,#00B14F 0%,#059669 100%)!important;border-bottom:1px solid #F5B324!important;color:#fff;padding:0 12px!important}",
      "body.henry-commander-platinum .topbar .breadcrumb,body.henry-commander-platinum .topbar .breadcrumb strong{color:#fff}",
      "body.henry-commander-platinum .hero-luxury{border:1px solid #F5B324!important;background:linear-gradient(135deg,#00B14F 0%,#059669 100%)!important;box-shadow:0 18px 38px rgba(0,90,54,.18)}",
      "body.henry-commander-platinum .hero-luxury::after{background:linear-gradient(135deg,rgba(255,255,255,.10),transparent 58%)!important}",
      "body.henry-commander-platinum .hero-luxury h1,body.henry-commander-platinum .hero-luxury-copy{color:#fff!important}",
      "body.henry-commander-platinum section.member-stories-card,body.henry-commander-platinum section[aria-labelledby=\"directInputTitle\"]{display:none!important}",
      "body.henry-commander-platinum #view-overview section.card.span-4:has(#openResources){display:none!important}",
      "body.henry-commander-platinum #view-overview section.card.span-8:has(#canvaEmbed){display:none!important}",
      "body.henry-commander-platinum #view-overview section.card:has(#driveLinkInput),body.henry-commander-platinum #view-overview section.card:has([id*=\"drive\" i]),body.henry-commander-platinum #view-overview section.card:has([id*=\"Drive\"]){display:none!important}",
      "body.henry-commander-platinum .hero-luxury-badge{border-color:rgba(245,179,36,.65)!important;background:rgba(255,255,255,.14)!important;color:#fff!important}",
      "body.henry-commander-platinum .hero-luxury-badge::before{background:#F5B324!important;box-shadow:0 0 0 3px rgba(245,179,36,.22)!important}",
      "body.henry-commander-platinum .hero-luxury-stat{border:1px solid rgba(245,179,36,.45)!important;background:rgba(255,255,255,.14)!important}",
      "body.henry-commander-platinum .hero-luxury-stat b{color:#F5B324!important}",
      "body.henry-commander-platinum .hero-luxury-stat span{color:#fff!important}",
      "body.henry-commander-platinum .hero-luxury,body.henry-commander-platinum .hero-luxury .hero-luxury-stat{background:linear-gradient(135deg,#00B14F 0%,#059669 100%)!important}",
      "body.henry-commander-platinum .hero-luxury::after{content:none!important;background:none!important}",
      "body.henry-commander-platinum .hero-luxury,body.henry-commander-platinum .hero-luxury h1,body.henry-commander-platinum .hero-luxury-copy,body.henry-commander-platinum .hero-luxury-stat,body.henry-commander-platinum .hero-luxury-stat b,body.henry-commander-platinum .hero-luxury-stat span{color:#FFFFFF!important}",
      "body.henry-commander-platinum .hero-luxury .hero-luxury-stat{border-color:rgba(255,255,255,.42)!important}",
      "@media(min-width:768px){body.henry-commander-platinum #view-overview .hero-luxury{padding:18px 24px!important;border-radius:16px!important;margin-bottom:14px!important}body.henry-commander-platinum #view-overview .hero-luxury h1{font-size:26px!important;line-height:1.2!important;margin:6px 0!important}body.henry-commander-platinum #view-overview .hero-luxury-copy{font-size:13.5px!important;line-height:1.45!important;margin-bottom:14px!important;max-width:820px}body.henry-commander-platinum #view-overview .hero-luxury-stats{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}body.henry-commander-platinum #view-overview .hero-luxury-stat{padding:12px 14px!important;border-radius:12px!important}body.henry-commander-platinum #view-overview .hero-luxury-stat b{font-size:13.5px!important}body.henry-commander-platinum #view-overview .hero-luxury-stat span{font-size:12.5px!important}}",
      "@media(max-width:767px){body.henry-commander-platinum #view-overview .hero-luxury{padding:16px!important;border-radius:14px!important}body.henry-commander-platinum #view-overview .hero-luxury h1{font-size:21px!important;margin:6px 0!important}body.henry-commander-platinum #view-overview .hero-luxury-copy{font-size:13px!important;margin-bottom:12px!important}body.henry-commander-platinum #view-overview .hero-luxury-stats{grid-template-columns:1fr!important;gap:10px!important}body.henry-commander-platinum #view-overview .hero-luxury-stat{padding:11px 13px!important}}",
      "body.henry-commander-platinum #bespokeMode{border-color:#F97316!important;box-shadow:0 0 0 2px #F9731630}",
      "body.henry-commander-platinum .topbar-tools{flex:0 0 auto;min-width:max-content;gap:8px}",
      "body.henry-commander-platinum .bespoke-controls{gap:8px}",
      "body.henry-commander-platinum #elevenLabsPill{flex:0 0 auto;min-width:max-content;margin-left:0;border-color:#F5B324;padding:0 6px}",
      "body.henry-commander-platinum .topbar .henry-language-toggle{flex:0 0 auto;padding:0 6px!important;white-space:nowrap}",
      "body.henry-commander-platinum #bespokeModulesBtn,body.henry-commander-platinum #bespokeCopyShare,body.henry-commander-platinum #bespokePreviewBtn{flex:0 0 auto;padding-left:7px!important;padding-right:7px!important;font-size:11.5px!important;white-space:nowrap}",
      "@media(max-width:768px){body.henry-commander-platinum .app{display:block!important;grid-template-columns:minmax(0,1fr)!important}body.henry-commander-platinum .sidebar{width:100%;min-width:0;max-width:none;border-right:0;border-bottom:1px solid #E2E8F0}body.henry-commander-platinum .sidebar .brand{margin:-8px -10px 10px}body.henry-commander-platinum .sidebar .nav-name{white-space:nowrap}body.henry-commander-platinum .topbar-tools{flex:0 1 auto;min-width:0;max-width:calc(100vw - 80px);overflow-x:auto;scrollbar-width:thin}}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function setStyle(element, property, value) {
    var saved = originalStyles.get(element);
    if (!saved) {
      saved = {};
      originalStyles.set(element, saved);
    }
    if (!Object.prototype.hasOwnProperty.call(saved, property)) {
      saved[property] = {
        value: element.style.getPropertyValue(property),
        priority: element.style.getPropertyPriority(property)
      };
    }
    if (element.style.getPropertyValue(property) !== value ||
        element.style.getPropertyPriority(property) !== "important") {
      element.style.setProperty(property, value, "important");
    }
  }

  function restoreCommanderStyles() {
    document.querySelectorAll(".topbar #bespokeMode").forEach(function (element) {
      var saved = originalStyles.get(element);
      if (!saved) return;
      Object.keys(saved).forEach(function (property) {
        if (saved[property].value) element.style.setProperty(property, saved[property].value, saved[property].priority);
        else element.style.removeProperty(property);
      });
      originalStyles.delete(element);
    });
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
    normalizeRoleSelector();
    var isCommander = window.henryCommanderActive === true ||
      body.classList.contains("commander-mode") ||
      new URLSearchParams(window.location.search).get("mode") === "commander";
    body.classList.toggle("henry-commander-platinum", isCommander);
    if (!isCommander) {
      restoreSidebar();
      restoreCommanderStyles();
      return;
    }

    installStyles();
    var modeSelect = document.querySelector(".topbar #bespokeMode");
    if (modeSelect) {
      setStyle(modeSelect, "width", "120px");
      setStyle(modeSelect, "min-width", "120px");
      setStyle(modeSelect, "max-width", "120px");
      setStyle(modeSelect, "flex", "0 0 120px");
      setStyle(modeSelect, "padding", "0 7px");
      setStyle(modeSelect, "font-size", "12px");
    }
    var sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;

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
