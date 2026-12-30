(function () {
  "use strict";

  var HANDMADE_KEY = "henry_student_handmade";
  var DISTRIBUTED_KEY = "henry_distributed_lessons";
  var STYLE_ID = "henryStudentStoreTabsStyles";
  var panel;
  var storeTab;
  var handmadeView;
  var digitalView;
  var handmadeList;
  var handmadeStatus;
  var digitalList;
  var digitalStatus;
  var handmadeButton;
  var digitalButton;

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = element("style");
    style.id = STYLE_ID;
    style.textContent =
      ".henry-student-store-tabs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}" +
      ".henry-student-store-tab{min-height:54px;border:1px solid #00b14f;border-radius:18px;background:linear-gradient(145deg,#fff,#f0fdf4);color:#087a3b;font-weight:800;letter-spacing:.06em;box-shadow:0 4px 14px #00b14218;cursor:pointer}" +
      ".henry-student-store-tab[data-store-mode=digital]{border-color:#f97316;background:linear-gradient(135deg,#fff7ed,#fffbeb);color:#a8490a;box-shadow:0 4px 14px #f59e0b20}" +
      ".henry-student-store-tab[aria-selected=true]{outline:2px solid #00b14f;outline-offset:2px}" +
      ".henry-student-store-tab[data-store-mode=digital][aria-selected=true]{outline-color:#f59e0b}" +
      ".henry-student-store-content{margin-bottom:14px}" +
      ".henry-student-store-form,.henry-student-store-card{border:1px solid #00b14f;border-radius:18px;background:linear-gradient(145deg,#fff,#f0fdf4);padding:14px;margin:0 0 10px;box-shadow:0 5px 18px #00b14212}" +
      ".henry-student-store-card[data-tone=digital]{border-color:#f59e0b;background:linear-gradient(145deg,#fff7ed,#fffbeb)}" +
      ".henry-student-store-form input,.henry-student-store-form textarea{box-sizing:border-box;width:100%;margin:0 0 9px;padding:10px;border:1px solid #00b14f;border-radius:12px;font:inherit}" +
      ".henry-student-store-form button{border:0;border-radius:12px;padding:10px 14px;background:#00b14f;color:#fff;font-weight:800;cursor:pointer}" +
      ".henry-student-store-list{display:grid;gap:8px;margin:10px 0}" +
      ".henry-student-store-item{border-radius:14px;background:#fff;padding:11px;border:1px solid #d1fae5}" +
      ".henry-student-store-item strong,.henry-student-store-item span{display:block}" +
      ".henry-student-store-status{min-height:1.3em;color:#9a3412}";
    document.head.appendChild(style);
  }

  function setStatus(node, message) {
    node.textContent = message || "";
  }
  function readHandmade() {
    var raw = localStorage.getItem(HANDMADE_KEY);
    if (raw === null) return [];
    var entries = JSON.parse(raw);
    if (!Array.isArray(entries)) throw new Error("Handmade data is not a list.");
    return entries;
  }
  function renderHandmade() {
    handmadeList.textContent = "";
    setStatus(handmadeStatus, "");
    try {
      readHandmade().forEach(function (item) {
        if (!item || typeof item !== "object") return;
        var card = element("article", "henry-student-store-item");
        card.appendChild(element("strong", "", item.title || item.name || "Tác phẩm Handmade"));
        if (item.description) card.appendChild(element("span", "", item.description));
        handmadeList.appendChild(card);
      });
    } catch (error) {
      setStatus(handmadeStatus, "Không thể đọc tác phẩm đã lưu. Dữ liệu hiện có được giữ nguyên.");
    }
  }
  function collectLessons(data, output) {
    if (!data) return;
    if (Array.isArray(data)) {
      data.forEach(function (item) { collectLessons(item, output); });
      return;
    }
    if (typeof data === "string") {
      output.push(data);
      return;
    }
    if (typeof data !== "object") return;
    if (data.value && typeof data.value === "object") {
      collectLessons(data.value, output);
      return;
    }
    ["lessons", "items", "packages"].forEach(function (key) {
      if (Array.isArray(data[key])) collectLessons(data[key], output);
    });
    var title = data.title || data.name || data.label || data.packageName;
    if (title) {
      output.push(String(title));
      return;
    }
    Object.keys(data).forEach(function (key) {
      if (data[key] && typeof data[key] === "object") collectLessons(data[key], output);
    });
  }
  function renderDigital() {
    digitalList.textContent = "";
    setStatus(digitalStatus, "");
    try {
      var raw = localStorage.getItem(DISTRIBUTED_KEY);
      var lessons = [];
      if (raw !== null) collectLessons(JSON.parse(raw), lessons);
      if (lessons.length) {
        digitalList.appendChild(element("h3", "", "Học liệu nhận từ Parent / Tổng hành dinh"));
        lessons.forEach(function (title) {
          digitalList.appendChild(element("article", "henry-student-store-item", title));
        });
      } else {
        setStatus(digitalStatus, "Chưa có gói học liệu được phân phối trên thiết bị này.");
      }
    } catch (error) {
      setStatus(digitalStatus, "Không thể đọc gói học liệu đã phân phối.");
    }
    digitalList.appendChild(element("h3", "", "Học liệu số tinh hoa"));
    ["21 Days Survival", "Bản Tuyên Ngôn Hoàng Gia Bạch Kim 60 Giây"].forEach(function (title) {
      var card = element("article", "henry-student-store-item");
      card.setAttribute("data-tone", "digital");
      card.textContent = title;
      digitalList.appendChild(card);
    });
  }
  function switchTab(mode) {
    if (!handmadeView || !digitalView) return;
    var handmade = mode !== "digital";
    handmadeView.hidden = !handmade;
    digitalView.hidden = handmade;
    handmadeButton.setAttribute("aria-selected", handmade ? "true" : "false");
    digitalButton.setAttribute("aria-selected", handmade ? "false" : "true");
    if (handmade) renderHandmade();
    else renderDigital();
  }
  window.__henrySwitchStudentStoreTab = switchTab;
  function mount() {
    panel = document.getElementById("studentStorePanelIndependent");
    storeTab = document.getElementById("studentStoreTabIndependent");
    if (!panel || panel.querySelector(".henry-student-store-tabs")) return;
    addStyles();
    var nav = element("div", "henry-student-store-tabs");
    nav.setAttribute("role", "tablist");
    handmadeButton = element("button", "henry-student-store-tab", "HANDMADE");
    handmadeButton.type = "button";
    handmadeButton.setAttribute("role", "tab");
    handmadeButton.setAttribute("data-store-mode", "handmade");
    handmadeButton.setAttribute("aria-controls", "henryStudentHandmadeView");
    handmadeButton.setAttribute("onclick", "window.__henrySwitchStudentStoreTab('handmade')");
    digitalButton = element("button", "henry-student-store-tab", "DIGITAL");
    digitalButton.type = "button";
    digitalButton.setAttribute("role", "tab");
    digitalButton.setAttribute("data-store-mode", "digital");
    digitalButton.setAttribute("aria-controls", "henryStudentDigitalView");
    digitalButton.setAttribute("onclick", "window.__henrySwitchStudentStoreTab('digital')");
    nav.appendChild(handmadeButton);
    nav.appendChild(digitalButton);
    var content = element("div", "henry-student-store-content");
    handmadeView = element("section");
    handmadeView.id = "henryStudentHandmadeView";
    handmadeView.setAttribute("role", "tabpanel");
    var form = element("form", "henry-student-store-form");
    var titleInput = element("input");
    titleInput.type = "text";
    titleInput.maxLength = 100;
    titleInput.required = true;
    titleInput.placeholder = "Tên tác phẩm";
    titleInput.setAttribute("aria-label", "Tên tác phẩm Handmade");
    var descriptionInput = element("textarea");
    descriptionInput.rows = 2;
    descriptionInput.maxLength = 300;
    descriptionInput.placeholder = "Mô tả ngắn";
    descriptionInput.setAttribute("aria-label", "Mô tả ngắn tác phẩm Handmade");
    var saveButton = element("button", "", "+ Lưu Handmade");
    saveButton.type = "submit";
    handmadeStatus = element("p", "henry-student-store-status");
    handmadeStatus.setAttribute("role", "status");
    handmadeList = element("div", "henry-student-store-list");
    form.appendChild(titleInput);
    form.appendChild(descriptionInput);
    form.appendChild(saveButton);
    form.appendChild(handmadeStatus);
    handmadeView.appendChild(form);
    handmadeView.appendChild(element("h3", "", "Gợi ý mẫu thực chiến"));
    ["Thẻ từ vựng vẽ tay 21 Days", "Sổ tay hành trình Tour 1: Tạm Rời Đất Mẹ"].forEach(function (title) {
      handmadeView.appendChild(element("article", "henry-student-store-item", title));
    });
    handmadeView.appendChild(handmadeList);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      try {
        var entries = readHandmade();
        entries.unshift({ title: titleInput.value.trim(), description: descriptionInput.value.trim(), createdAt: new Date().toISOString() });
        localStorage.setItem(HANDMADE_KEY, JSON.stringify(entries));
        titleInput.value = "";
        descriptionInput.value = "";
        renderHandmade();
        setStatus(handmadeStatus, "Đã lưu tác phẩm Handmade.");
      } catch (error) {
        setStatus(handmadeStatus, "Không thể lưu tác phẩm Handmade vào localStorage.");
      }
    });
    digitalView = element("section");
    digitalView.id = "henryStudentDigitalView";
    digitalView.setAttribute("role", "tabpanel");
    digitalStatus = element("p", "henry-student-store-status");
    digitalStatus.setAttribute("role", "status");
    digitalList = element("div", "henry-student-store-list");
    digitalView.appendChild(digitalStatus);
    digitalView.appendChild(digitalList);
    content.appendChild(handmadeView);
    content.appendChild(digitalView);
    panel.insertBefore(content, panel.firstChild);
    panel.insertBefore(nav, content);
    var oldEmptyState = panel.querySelector(".student-my-space-empty");
    if (oldEmptyState) oldEmptyState.hidden = true;
    switchTab("handmade");
  }
  function syncVisibility() {
    if (panel && storeTab && !panel.hidden && storeTab.getAttribute("aria-selected") === "true") mount();
  }
  function start() {
    mount();
    document.addEventListener("click", function (event) {
      if (event.target === storeTab || (storeTab && storeTab.contains(event.target))) syncVisibility();
    }, true);
    new MutationObserver(function () {
      mount();
      syncVisibility();
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["hidden", "style", "class", "aria-selected"],
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
