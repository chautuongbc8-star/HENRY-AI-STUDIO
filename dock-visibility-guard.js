(function () {
  "use strict";

  var BUILD_ID = "31.12.07a";
  var savedStyles = new WeakMap();
  var paddingTargets = [];
  var activeDock = null;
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
    if (badge.textContent !== "Build " + BUILD_ID) badge.textContent = "Build " + BUILD_ID;
  }
  function syncBuildLabels() {
    document.querySelectorAll(".henry-welcome-banner-build, .henry-qr-sub").forEach(function (label) {
      var text = label.classList.contains("henry-qr-sub")
        ? "HENRY EDUTECH STUDIO · ROYAL PLATINUM · Build " + BUILD_ID
        : "Build " + BUILD_ID;
      if (label.textContent !== text) label.textContent = text;
    });
    var speaking = document.getElementById("speakingStudioBuild");
    var speakingText = "ROYAL PLATINUM · Build " + BUILD_ID;
    if (speaking && speaking.textContent !== speakingText) speaking.textContent = speakingText;
    ensureBuildBadge(document.querySelector(".topbar .breadcrumb"), "henryCommanderBuildLabel");
    ensureBuildBadge(document.querySelector("#clientGlassbar .client-glassbar-left"), "henryStudentBuildLabel");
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

    var params = new URLSearchParams(window.location.search);
    var commanderUrl = String(params.get("mode") || "").toLowerCase() === "commander";
    var preview = body.classList.contains("bespoke-preview") ||
      isVisible(document.getElementById("exitPreviewBtn"));
    var commander = commanderUrl && !preview;
    var gateVisible = Array.prototype.some.call(
      document.querySelectorAll(".order-ready-card, #orderUnlockForm, #orderReadyLaunch"),
      isVisible
    );
    var dock = document.getElementById("client-mobile-dock");

    if (activeDock && activeDock !== dock) restoreStyle(activeDock, "display");
    activeDock = dock;
    if (dock && (commander || gateVisible)) setImportant(dock, "display", "none");
    else if (dock) restoreStyle(dock, "display");

    var content = document.querySelector(".content");
    var app = document.querySelector(".app");
    var targets = [app, content].filter(Boolean);
    if (commander) setPadding(targets, null);
    else if (!gateVisible && !preview &&
        (body.classList.contains("client-unlocked") || body.classList.contains("unlocked"))) {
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
