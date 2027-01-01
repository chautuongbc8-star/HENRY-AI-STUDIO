(function () {
  "use strict";

  window.HENRY_BUILD_ID = 'Build 01.01.22a';
  var BUILD_ID = window.HENRY_BUILD_ID.replace(/^Build\s+/, "");
  var savedStyles = new WeakMap();
  var paddingTargets = [];
  var syncScheduled = false;
  function setImportant(element, property, value) {
    var saved = savedStyles.get(element);
    if (!saved) {
      saved = Object.create(null);
      savedStyles.set(element, saved);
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
  function restoreStyle(element, property) {
    var saved = savedStyles.get(element);
    if (!saved || !Object.prototype.hasOwnProperty.call(saved, property)) return;
    var original = saved[property];
    if (original.value) element.style.setProperty(property, original.value, original.priority);
    else element.style.removeProperty(property);
    delete saved[property];
    if (!Object.keys(saved).length) savedStyles.delete(element);
  }
  function restorePadding() {
    paddingTargets.forEach(function (element) {
      restoreStyle(element, "padding-bottom");
    });
    paddingTargets = [];
  }
  function setPadding(elements, content) {
    paddingTargets.forEach(function (element) {
      if (elements.indexOf(element) === -1) restoreStyle(element, "padding-bottom");
    });
    elements.forEach(function (element) {
      setImportant(element, "padding-bottom", element === content ? "96px" : "0px");
    });
    paddingTargets = elements;
  }
  function ensureBuildBadge(parent, id) {
    if (!parent) return;
    var badge = document.getElementById(id);
    if (!badge) {
      badge = document.createElement("span");
      badge.id = id;
      badge.className = "henry-live-build-label";
      badge.style.cssText = "display:inline-flex;align-items:center;margin-left:8px;padding:3px 7px;border:1px solid #00b14f;border-radius:999px;background:#f0fdf4;color:#065f46;font-size:10px;font-weight:800;white-space:nowrap";
      parent.appendChild(badge);
    }
    if (badge.textContent !== window.HENRY_BUILD_ID) badge.textContent = window.HENRY_BUILD_ID;
  }
  function syncBuildLabels() {
    document.querySelectorAll(".henry-welcome-banner-build, .henry-qr-sub").forEach(function (label) {
      var text = label.classList.contains("henry-qr-sub")
        ? "HENRY EDUTECH STUDIO · ROYAL PLATINUM · " + window.HENRY_BUILD_ID
        : window.HENRY_BUILD_ID;
      if (label.textContent !== text) label.textContent = text;
    });
    var speaking = document.getElementById("speakingStudioBuild");
    var speakingText = "ROYAL PLATINUM · " + window.HENRY_BUILD_ID;
    if (speaking && speaking.textContent !== speakingText) speaking.textContent = speakingText;
    ensureBuildBadge(document.querySelector(".topbar .breadcrumb"), "henryCommanderBuildLabel");
    ensureBuildBadge(document.querySelector("#clientGlassbar .client-glassbar-left"), "henryStudentBuildLabel");
  }
  function installGuardStyles() {
    var css = [
      "html.henry-hide-dock #henryIronLawBottomDock { display:none!important; visibility:hidden!important; opacity:0!important; pointer-events:none!important; }",
      "html.henry-hide-dock #client-mobile-dock, html.henry-hide-dock #client-mobile-dock#client-mobile-dock, html.henry-hide-dock .mobile-order-dock { display:none!important; visibility:hidden!important; opacity:0!important; pointer-events:none!important; }",
      "html.henry-checkin-active.henry-checkin-active .sidebar { display:none!important; }",
      "html.henry-checkin-active.henry-checkin-active .app { grid-template-columns:minmax(0,1fr)!important; }",
      "html.henry-checkin-active.henry-checkin-active .workspace { grid-column:1/-1!important; }",
      "@media (min-width:768px) { html.henry-checkin-active .order-ready-card { margin-top:0!important; } html.henry-checkin-active .order-ready-card.henry-welcome-card .henry-welcome-brand { padding:14px 22px!important; } html.henry-checkin-active .order-ready-card.henry-welcome-card .order-ready-body { padding-top:0!important; } html.henry-checkin-active .order-ready-card.henry-welcome-card .order-ready-form { margin-top:8px!important; padding-top:8px!important; } html.henry-checkin-active #orderUnlockForm .order-field { margin-bottom:10px!important; } html.henry-checkin-active #orderUnlockForm .order-input { height:44px!important; min-height:44px!important; } }"
    ].join("\n");
    var style = document.getElementById("henry-dock-guard-css");
    if (!style) {
      style = document.createElement("style");
      style.id = "henry-dock-guard-css";
      document.head.appendChild(style);
    }
    if (style.textContent !== css) style.textContent = css;
  }
  function refreshOldBuildOnce() {
    try {
      var key = "henry_dock_guard_build";
      var previous = localStorage.getItem(key) || localStorage.getItem("henry_last_build");
      localStorage.setItem(key, BUILD_ID);
      localStorage.setItem("henry_last_build", BUILD_ID);
      if (previous && previous !== BUILD_ID) {
        var url = new URL(window.location.href);
        if (url.searchParams.get("henryBuild") !== BUILD_ID) {
          url.searchParams.set("henryBuild", BUILD_ID);
          window.location.replace(url.toString());
        }
      }
    } catch (error) {
      console.warn("Build cache refresh could not access browser storage.", error);
    }
  }
  function isVisible(element) {
    if (!element || !element.isConnected || element.hidden) return false;
    for (var node = element; node && node.nodeType === 1; node = node.parentElement) {
      var style = window.getComputedStyle(node);
      if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return false;
    }
    var rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 &&
      rect.right > 0 && rect.bottom > 0 &&
      rect.left < window.innerWidth && rect.top < window.innerHeight;
  }
  function sync() {
    var body = document.body;
    if (!body) return;
    syncBuildLabels();

    var commanderUrl = new URLSearchParams(window.location.search).get("mode") === "commander";
    var preview = body.classList.contains("bespoke-preview") ||
      isVisible(document.getElementById("exitPreviewBtn"));
    var checkinForm = document.getElementById("orderUnlockForm");
    var checkinFormVisible = Boolean(checkinForm && !checkinForm.hidden &&
      checkinForm.offsetParent !== null);
    var commanderPreviewButton = document.querySelector(".topbar .bespoke-preview-btn");
    var commanderTopbar = Boolean(commanderPreviewButton &&
      commanderPreviewButton.offsetParent !== null);
    var isCommander = !checkinFormVisible && !preview && (commanderUrl || commanderTopbar);
    window.henryCommanderActive = isCommander;
    var isGated = body.classList.contains("henry-welcome-gated") ||
      body.classList.contains("henry-welcome-gate-active") ||
      checkinFormVisible ||
      isVisible(document.querySelector(".order-ready-card"));
    var root = document.documentElement;
    root.classList.toggle("henry-hide-dock", isCommander || isGated);
    root.classList.toggle("henry-checkin-active", isGated && !isCommander);
    var dock = document.getElementById("henryIronLawBottomDock");
    if (dock) {
      if (isCommander || isGated) dock.style.setProperty("display", "none", "important");
      else dock.style.removeProperty("display");
    }

    var content = document.querySelector(".content");
    var app = document.querySelector(".app");
    var targets = [app, content].filter(Boolean);
    if (isCommander) setPadding(targets, null);
    else if (!isGated && !preview) {
      setPadding(targets, content);
    } else {
      restorePadding();
    }
  }
  function scheduleSync() {
    if (syncScheduled) return;
    syncScheduled = true;
    window.requestAnimationFrame(function () {
      syncScheduled = false;
      sync();
    });
  }
  refreshOldBuildOnce();
  installGuardStyles();
  sync();
  new MutationObserver(scheduleSync).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "style", "hidden"],
    childList: true,
    subtree: true
  });
  window.addEventListener("resize", scheduleSync, { passive: true });
  window.addEventListener("popstate", sync);
  window.addEventListener("hashchange", sync);
  window.addEventListener("pageshow", sync);
  document.addEventListener("visibilitychange", sync);
})();
