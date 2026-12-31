(function () {
  "use strict";

  var STYLE_ID = "commander-vault-slim-style";
  var HIDDEN_ATTRIBUTE = "data-vault-slim-hidden";

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #content .view [${HIDDEN_ATTRIBUTE}="1"] { display: none !important; }
      #content .vault-card[data-vault-slim="1"] {
        box-sizing: border-box;
        border: 1px solid rgba(0, 177, 79, 0.22);
        border-radius: 16px;
        background: linear-gradient(135deg, #ffffff, #f0fdf4);
        box-shadow: 0 8px 26px rgba(0, 177, 79, 0.08);
        padding: 16px;
      }
      #content .vault-card[data-vault-slim="1"] .vault-head {
        align-items: center;
        gap: 10px 16px;
      }
      #content .vault-card[data-vault-slim="1"] .vault-head > div:first-child {
        flex: 1 1 420px;
        min-width: 0;
      }
      #content .vault-card[data-vault-slim="1"] #vaultTitleHeading {
        margin: 0;
        font-size: clamp(17px, 2vw, 22px);
      }
      #content .vault-card[data-vault-slim="1"] .vault-head > div:first-child > p:not(.eyebrow) {
        display: none;
      }
      #content .vault-card[data-vault-slim="1"] #vaultCount {
        margin: 5px 0 0;
        color: #475569;
        font-size: 12px;
      }
      #content .vault-card[data-vault-slim="1"] .vault-backup-actions {
        margin-left: auto;
      }
      #content .vault-card[data-vault-slim="1"] .vault-form {
        gap: 8px;
        margin-top: 10px;
      }
      #content .vault-card[data-vault-slim="1"] .vault-tools {
        gap: 8px;
        margin: 10px 0 6px;
      }
      #content .vault-card[data-vault-slim="1"] #vaultList {
        max-height: 34vh;
        overflow: auto;
      }
      @media (max-width: 620px) {
        #content .vault-card[data-vault-slim="1"] { padding: 12px; }
        #content .vault-card[data-vault-slim="1"] .vault-backup-actions { width: 100%; }
        #content .vault-card[data-vault-slim="1"] .vault-backup-actions .button { flex: 1; }
        #content .vault-card[data-vault-slim="1"] #vaultList { max-height: none; }
      }
    `;
    document.head.appendChild(style);
  }

  function hide(element) {
    if (!element) return;
    element.hidden = true;
    element.setAttribute(HIDDEN_ATTRIBUTE, "1");
  }

  function hideReferenceCards(view) {
    hide(view.querySelector(".krashen-core-card"));

    var masterSearch = view.querySelector("#masterSearch");
    var masterCard = masterSearch && masterSearch.closest(".card.span-12");
    if (!masterCard) {
      masterCard = Array.prototype.find.call(
        view.querySelectorAll(".card.span-12"),
        function (card) {
          var heading = card.querySelector("h2");
          var title = heading ? heading.textContent.toLowerCase() : "";
          return title.indexOf("master blueprint") !== -1 ||
            title.indexOf("cẩm nang tham chiếu tổng quát") !== -1;
        }
      );
    }
    hide(masterCard);

    view.querySelectorAll(".card.span-6 [data-copy-path]").forEach(function (button) {
      hide(button.closest(".card.span-6"));
    });

    view.querySelectorAll(".card.span-12").forEach(function (card) {
      var heading = card.querySelector("h2");
      var title = heading ? heading.textContent.toLowerCase() : "";
      if (title.indexOf("file management and sync") !== -1 ||
          title.indexOf("quản lý tệp và đồng bộ") !== -1) hide(card);
    });
  }

  function fixAudienceLabels(view) {
    var audience = view.querySelector('#vaultAudience option[value="All Audiences"]');
    var audienceVi = audience && audience.querySelector(".lang-vi");
    if (audienceVi) {
      audienceVi.textContent = audienceVi.textContent.replace(
        /Tất cả đối tượng(?:\s*·?\s*AI)?/i,
        "Tất cả đối tượng · AI"
      );
    }

    var filter = view.querySelector("#vaultAudienceFilter option[value='']");
    if (filter) filter.textContent = "Tất cả đối tượng · AI";
  }

  function applyCommanderVaultSlim() {
    var content = document.getElementById("content");
    var view = content && content.querySelector(".view");
    var heading = view && view.querySelector("#vaultTitleHeading");
    var vaultCard = heading && heading.closest(".vault-card");
    if (!vaultCard) return false;

    addStyles();
    hide(view.querySelector(".hero"));
    hideReferenceCards(view);
    fixAudienceLabels(view);
    vaultCard.setAttribute("data-vault-slim", "1");

    var count = view.querySelector("#vaultCount");
    if (count && heading.parentElement && count.parentElement !== heading.parentElement) {
      heading.parentElement.appendChild(count);
    }
    return true;
  }

  window.applyCommanderVaultSlim = applyCommanderVaultSlim;

  document.addEventListener("click", function (event) {
    var target = event.target instanceof Element ? event.target : null;
    if (target && target.closest(
      '#mainNav [data-view="resources"], #openResources, [data-open-vault]'
    )) window.setTimeout(applyCommanderVaultSlim, 0);
  }, true);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyCommanderVaultSlim, { once: true });
  } else {
    applyCommanderVaultSlim();
  }
})();
