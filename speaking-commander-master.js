(function () {
  "use strict";
  var BUILD_ID = "01.01.10b", activeFrame = null, lastSignature = "", busy = false;
  window.HENRY_SPEAKING_MODULE_BUILD_ID = BUILD_ID;

  function isCommanderSpeaking() {
    return document.body.classList.contains("commander-mode") &&
      new URLSearchParams(location.search).get("mode") === "commander" &&
      /henry-dictation-app\.html/i.test((document.getElementById("moduleFrame") || {}).getAttribute("src") || "");
  }

  async function syncVaultDropdown() {
    if (!isCommanderSpeaking() || busy || !window.HenryVault || !window.HenryVault.getAll) return;
    var frame = document.getElementById("moduleFrame");
    try {
      if (!frame.contentDocument || frame.contentDocument.readyState !== "complete" ||
          !frame.contentDocument.getElementById("lessonSelect")) return;
    } catch (error) { return; }
    if (frame !== activeFrame) { activeFrame = frame; lastSignature = ""; }
    busy = true;
    try {
      await window.HenryVault.ready;
      var rows = await window.HenryVault.getAll("lessons");
      var signature = rows.map(function (row) {
        var value = row && row.value && typeof row.value === "object" ? row.value : row;
        return String(row && row.key || "") + "|" + JSON.stringify(value);
      }).join(";");
      if (signature !== lastSignature) {
        frame.contentWindow.postMessage({ type: "HENRY_REFRESH_SPEAKING_VAULT", build: BUILD_ID }, location.origin);
        lastSignature = signature;
      }
    } catch (error) { console.error("Could not sync HenryVault lessons to the Speaking dropdown.", error); }
    finally { busy = false; }
  }

  new MutationObserver(syncVaultDropdown).observe(document.body, {
    childList: true, subtree: true, attributes: true, attributeFilter: ["class"]
  });
  window.addEventListener("load", syncVaultDropdown);
  window.setInterval(syncVaultDropdown, 1800);
  syncVaultDropdown();
})();
