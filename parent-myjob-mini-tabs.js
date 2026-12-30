(function () {
  "use strict";
  var DISTRIBUTED_KEY = "henry_distributed_lessons";
  var MISSIONS_KEY = "henry_parent_missions";
  var SUBTAB_KEY = "henry_parent_job_subtab";
  var STYLE_ID = "parentJobMiniTabsStyles";
  var DEFAULT_LESSONS = ["21 Days Survival", "Khóa Học Dành Cho Người Cao Tuổi (Royal Senior)", "Tuyên Ngôn Hoàng Gia Bạch Kim 60 Giây (EN/VI)", "Tour 1: Tạm Rời Đất Mẹ"];
  var DEFAULT_MISSIONS = [
    { id: "review-progress", title: "Xem tiến độ học tập hôm nay", done: false },
    { id: "share-lesson", title: "Chọn học liệu phù hợp để chia sẻ", done: false },
    { id: "encourage-student", title: "Gửi lời động viên cho học viên", done: false }
  ];
  var missions = [];
  let isInjecting = false;
  var activeTab = window.__henryParentJobSubTab === "mission" ? "mission" : "lesson";
  try { var savedTab = localStorage.getItem(SUBTAB_KEY); if (!window.__henryParentJobSubTab && savedTab === "mission") activeTab = "mission"; }
  catch (error) { console.warn("Could not restore the MY JOB sub-tab.", error); }
  window.__henryParentJobSubTab = activeTab;
  function status(panel, role, message) { var node = panel && panel.querySelector('[data-role="' + role + '"]'); if (node) node.textContent = message || ""; }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function readList(key, fallback) {
    var raw = localStorage.getItem(key), value = raw === null ? JSON.parse(JSON.stringify(fallback)) : JSON.parse(raw);
    if (!Array.isArray(value)) throw new Error("Stored value is not a list: " + key);
    return value;
  }
  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent =
      ".parent-job-mini-tabs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 14px;padding-top:12px;border-top:1px dashed #00b14340}" +
      ".parent-job-mini-tab{min-height:54px;padding:10px;border:1.5px solid #00b14f;border-radius:16px;background:linear-gradient(145deg,#fff,#f0fdf4);color:#047857;font-weight:900;box-shadow:0 6px 16px #00b14220;cursor:pointer;touch-action:manipulation}" +
      ".parent-job-mini-tab[data-tab=mission]{border-color:#f59e0b;color:#c2410c;background:linear-gradient(145deg,#fff,#fff7ed)}.parent-job-mini-tab[aria-selected=true]{outline:2px solid #00b14f}.parent-job-mini-tab[data-tab=mission][aria-selected=true]{outline-color:#f97316}" +
      ".parent-job-mini-pane{padding:14px;border:1px solid #a7f3d0;border-radius:18px;background:linear-gradient(155deg,#fff,#f0fdf4);box-shadow:0 8px 24px #04785718}.parent-job-mini-pane[hidden]{display:none}.parent-job-mini-pane h3{margin:0 0 6px;color:#065f46;font-size:1.05rem}" +
      ".parent-job-mini-pane p{margin:0 0 12px;color:#475569}.parent-job-mini-pane label{display:block;margin:10px 0 5px;color:#065f46;font-weight:800}.parent-job-mini-pane select,.parent-job-mini-pane input[type=text]{box-sizing:border-box;width:100%;min-height:44px;padding:9px 11px;border:1px solid #86efac;border-radius:12px;background:#fff;color:#064e3b;font:inherit}" +
      ".parent-job-mini-action{min-height:44px;margin-top:12px;padding:10px 15px;border:0;border-radius:13px;background:linear-gradient(110deg,#00b14f,#059669);color:#fff;font-weight:900;cursor:pointer}.parent-job-mini-mission .parent-job-mini-action{background:linear-gradient(110deg,#f97316,#f59e0b)}.parent-job-mini-status{min-height:1.4em;margin:10px 0;color:#047857;font-weight:800}" +
      ".parent-job-mini-history,.parent-job-mini-missions{display:grid;gap:8px;margin:12px 0 0;padding:0;list-style:none}.parent-job-mini-row{display:flex;align-items:center;gap:9px;padding:10px;border:1px solid #d1fae5;border-radius:13px;background:#ffffffdd;color:#334155}" +
      ".parent-job-mini-row small{display:block;color:#64748b;font-size:.78rem}.parent-job-mini-row button{margin-left:auto;border:0;background:transparent;color:#b45309;font-weight:800;cursor:pointer}.parent-job-mini-row input[type=checkbox]{width:18px;height:18px;accent-color:#f97316}.parent-job-mini-mission.done .parent-job-mini-mission-title{text-decoration:line-through;color:#64748b}@media(max-width:420px){.parent-job-mini-tabs{gap:8px}.parent-job-mini-tab{font-size:.82rem}}";
    document.head.appendChild(style);
  }
  function activateTab(tab, persist) {
    tab = activeTab = window.__henryParentJobSubTab = tab === "mission" ? "mission" : "lesson";
    var panel = document.getElementById("parentJobPanel");
    if (panel) ["lesson", "mission"].forEach(function (name) {
      var selected = name === tab, button = panel.querySelector('[data-tab="' + name + '"]');
      var pane = panel.querySelector("#parentJobMini" + (name === "lesson" ? "Lesson" : "Mission") + "Panel");
      if (button) button.setAttribute("aria-selected", String(selected)); if (pane) pane.hidden = !selected;
    });
    if (persist) try { localStorage.setItem(SUBTAB_KEY, tab); } catch (error) { status(panel, tab + "-status", "Không thể lưu lựa chọn tab trên thiết bị này."); }
  }
  window.__henrySwitchParentJobTab = function (tab) { activateTab(tab, true); };
  function addLessonEntries(data, source, output) {
    if (Array.isArray(data)) { data.forEach(function (item) { addLessonEntries(item, source, output); }); return; }
    if (!data || typeof data !== "object") return;
    if (data.value && typeof data.value === "object") return addLessonEntries(data.value, source, output);
    ["lessons", "items", "packages"].forEach(function (key) { if (Array.isArray(data[key])) addLessonEntries(data[key], source, output); });
    var title = data.title || data.name || data.label || data.packageName;
    if (title) { output.push({ title: String(title), source: source }); return; }
    Object.keys(data).forEach(function (key) { if (data[key] && typeof data[key] === "object") addLessonEntries(data[key], source, output); });
  }
  async function loadLessons() {
    var lessons = DEFAULT_LESSONS.map(function (title) { return { title: title, source: "default" }; });
    var warnings = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (key && /(?:commander|shared|synced).*(?:lesson|course|package)|(?:lesson|course|package).*(?:commander|shared|synced)/i.test(key)) try {
          addLessonEntries(JSON.parse(localStorage.getItem(key)), "localStorage", lessons);
        } catch (error) { warnings.push("Không đọc được học liệu từ " + key + "."); }
      }
    } catch (error) { warnings.push("Không thể đọc kho localStorage của học liệu."); }
    if (window.HenryVault && typeof window.HenryVault.getAll === "function") try {
      addLessonEntries(await window.HenryVault.getAll("lessons"), "HenryVault", lessons);
    } catch (error) { warnings.push("Không thể đọc kho bài học HenryVault."); }
    var seen = Object.create(null);
    return {
      lessons: lessons.filter(function (lesson) { var key = lesson.title.trim().toLocaleLowerCase(); if (!key || seen[key]) return false; seen[key] = true; return true; }),
      warnings: warnings
    };
  }
  function renderHistory(rows, list) {
    rows.innerHTML = list.slice().reverse().map(function (item) {
      return '<li class="parent-job-mini-row"><span>' + escapeHtml(item.title || "") + "<small>" + escapeHtml(item.recipientLabel || item.recipientType || "") +
        " · " + escapeHtml(item.createdAt ? new Date(item.createdAt).toLocaleString() : "") + "</small></span></li>";
    }).join("") || '<li class="parent-job-mini-row"><span>Chưa có gói nào được ghi nhận.</span></li>';
  }
  function setupLessons(panel) {
    var select = panel.querySelector('[data-role="lesson"]'), recipient = panel.querySelector('[data-role="recipient"]'), profile = {};
    try { profile = JSON.parse(localStorage.getItem("henry_profile") || "{}") || {}; }
    catch (error) { status(panel, "lesson-status", "Không đọc được hồ sơ trên thiết bị này."); }
    var pairId = String(profile.pairId || "").trim(); if (pairId) recipient.options[0].textContent = "Học viên PAIR ID · " + pairId;
    var saved = [];
    try { saved = readList(DISTRIBUTED_KEY, []); }
    catch (error) { status(panel, "lesson-status", "Không đọc được nhật ký phân phối; dữ liệu hiện có được giữ nguyên."); }
    renderHistory(panel.querySelector('[data-role="lesson-history"]'), saved);
    function setLessons(items) {
      select._parentLessons = items;
      select.innerHTML = items.map(function (item, index) { return '<option value="' + index + '">' + escapeHtml(item.title) + "</option>"; }).join("");
    }
    setLessons(DEFAULT_LESSONS.map(function (title) { return { title: title, source: "default" }; }));
    loadLessons().then(function (result) {
      if (!select.isConnected) return;
      var selected = select._parentLessons[Number(select.value)];
      setLessons(result.lessons);
      var index = result.lessons.findIndex(function (item) { return selected && item.title === selected.title; });
      if (index >= 0) select.value = String(index);
      if (result.warnings.length) status(panel, "lesson-status", result.warnings[0]);
    }).catch(function () { status(panel, "lesson-status", "Không thể tải danh sách học liệu."); });
  }
  window.__henryDistributeParentLesson = function () {
    var panel = document.getElementById("parentJobPanel");
    var select = panel && panel.querySelector('[data-role="lesson"]'), recipient = panel && panel.querySelector('[data-role="recipient"]');
    if (!select || !recipient) return;
    var selected = select._parentLessons && select._parentLessons[Number(select.value)];
    var profile = {};
    try { profile = JSON.parse(localStorage.getItem("henry_profile") || "{}") || {}; }
    catch (error) { status(panel, "lesson-status", "Không đọc được hồ sơ trên thiết bị này."); return; }
    var pairId = String(profile.pairId || "").trim();
    if (!selected) { status(panel, "lesson-status", "Danh sách học liệu chưa sẵn sàng."); return; }
    if (recipient.value === "pair" && !pairId) { status(panel, "lesson-status", "Hồ sơ chưa có PAIR ID; hãy ghép cặp trước khi phân phối."); return; }
    var labels = { pair: "Học viên PAIR ID" + (pairId ? " · " + pairId : ""), elders: "Người Cao Tuổi / Ông Bà", family: "Người Thân / Bạn Bè" };
    var entry = { id: "lesson-" + Date.now(), title: selected.title, recipientType: recipient.value, recipientLabel: labels[recipient.value], pairId: recipient.value === "pair" ? pairId : "", createdAt: new Date().toISOString(), deliveryStatus: "pending" }, saved;
    try { saved = readList(DISTRIBUTED_KEY, []); } catch (error) { status(panel, "lesson-status", "Không đọc được nhật ký phân phối trên thiết bị này."); return; }
    saved.push(entry);
    try { localStorage.setItem(DISTRIBUTED_KEY, JSON.stringify(saved)); } catch (error) { status(panel, "lesson-status", "Không thể lưu yêu cầu phân phối trong localStorage."); return; }
    status(panel, "lesson-status", "Đã ghi yêu cầu phân phối trên thiết bị này; chưa đồng bộ tới thiết bị khác.");
    renderHistory(panel.querySelector('[data-role="lesson-history"]'), saved);
  };
  function renderMissions(panel) {
    var list = panel.querySelector('[data-role="mission-list"]');
    list.innerHTML = missions.map(function (item, index) {
      return '<li class="parent-job-mini-row parent-job-mini-mission' + (item.done ? " done" : "") + '" id="parentJobMissionRow' + index + '">' +
        '<input id="parentJobMissionToggle' + index + '" type="checkbox" onclick="window.__henryToggleParentMission(' + index + ')"' + (item.done ? " checked" : "") +
        ' aria-label="Hoàn thành nhiệm vụ"><span class="parent-job-mini-mission-title">' + escapeHtml(item.title || "") +
        '</span><button type="button" onclick="window.__henryDeleteParentMission(' + index + ')">Xóa / Delete</button></li>';
    }).join("");
  }
  function saveMissions(panel) {
    try {
      localStorage.setItem(MISSIONS_KEY, JSON.stringify(missions));
      status(panel, "mission-status", "Đã cập nhật nhiệm vụ trên thiết bị này.");
      return true;
    } catch (error) {
      status(panel, "mission-status", "Không thể lưu nhiệm vụ trong localStorage.");
      return false;
    }
  }
  function setupMissions(panel) {
    try { missions = readList(MISSIONS_KEY, DEFAULT_MISSIONS); }
    catch (error) { missions = JSON.parse(JSON.stringify(DEFAULT_MISSIONS)); status(panel, "mission-status", "Không đọc được danh sách đã lưu; dữ liệu hiện có được giữ nguyên."); }
    renderMissions(panel);
  }
  window.__henryAddParentMission = function () {
    var panel = document.getElementById("parentJobPanel");
    var input = panel && panel.querySelector('[data-role="mission-input"]');
    if (!input || !input.value.trim()) return;
    missions.push({ id: "mission-" + Date.now(), title: input.value.trim(), done: false });
    if (saveMissions(panel)) { input.value = ""; renderMissions(panel); }
    else missions.pop();
  };
  window.__henryToggleParentMission = function (index) {
    var panel = document.getElementById("parentJobPanel");
    var checkbox = document.getElementById("parentJobMissionToggle" + index);
    if (!missions[index] || !checkbox) return;
    var previous = missions[index].done;
    missions[index].done = checkbox.checked;
    if (saveMissions(panel)) {
      var row = document.getElementById("parentJobMissionRow" + index);
      if (row) row.classList.toggle("done", missions[index].done);
    } else { missions[index].done = previous; checkbox.checked = previous; }
  };
  window.__henryDeleteParentMission = function (index) {
    var panel = document.getElementById("parentJobPanel");
    if (!missions[index]) return;
    var removed = missions.splice(index, 1)[0];
    if (saveMissions(panel)) renderMissions(panel);
    else missions.splice(index, 0, removed);
  };
  function mount(panel) {
    try {
      if (!panel || panel.dataset.henryMyjobMounted === "1") return;
      var content = panel.querySelector("#parentJobContent"), disclaimer = panel.querySelector("#parentJobDisclaimer");
      if (!content || !disclaimer) return;
      panel.dataset.henryMyjobMounted = "1";
      addStyles();
      var nav = panel.querySelector(".parent-job-mini-tabs");
      if (!nav) {
        nav = document.createElement("div"); nav.className = "parent-job-mini-tabs";
        nav.setAttribute("role", "tablist"); nav.setAttribute("aria-label", "MY JOB mini tabs");
      }
      if (!nav.querySelector('[data-tab="lesson"]') || !nav.querySelector('[data-tab="mission"]')) {
        nav.innerHTML = '<button type="button" id="parentJobMiniLessonTab" class="parent-job-mini-tab" role="tab" data-tab="lesson" aria-controls="parentJobMiniLessonPanel" onclick="window.__henrySwitchParentJobTab(\'lesson\')">MY LESSON</button>' +
          '<button type="button" id="parentJobMiniMissionTab" class="parent-job-mini-tab" role="tab" data-tab="mission" aria-controls="parentJobMiniMissionPanel" onclick="window.__henrySwitchParentJobTab(\'mission\')">MY MISSION</button>';
      }
      if (nav.parentNode !== disclaimer.parentNode || nav.previousElementSibling !== disclaimer) disclaimer.insertAdjacentElement("afterend", nav);
      nav.hidden = content.hidden;
      if (!content.querySelector("#parentJobMiniLessonPanel") || !content.querySelector("#parentJobMiniMissionPanel")) {
        var original = Array.prototype.filter.call(content.childNodes, function (node) { return !(node.nodeType === 1 && node.classList.contains("parent-job-mini-pane")); });
        content.textContent = "";
        var lesson = document.createElement("section"), mission = document.createElement("section");
        lesson.id = "parentJobMiniLessonPanel"; mission.id = "parentJobMiniMissionPanel";
        lesson.className = "parent-job-mini-pane"; mission.className = "parent-job-mini-pane parent-job-mini-mission";
        lesson.setAttribute("role", "tabpanel"); mission.setAttribute("role", "tabpanel");
        lesson.setAttribute("aria-labelledby", "parentJobMiniLessonTab"); mission.setAttribute("aria-labelledby", "parentJobMiniMissionTab");
        original.forEach(function (node) { mission.appendChild(node); });
        lesson.innerHTML = '<h3><span class="lang-vi">Kho Học Liệu Nhận Từ Tổng Hành Dinh</span><span class="lang-en">Lessons from Commander</span></h3>' +
          '<p><span class="lang-vi">Chọn gói học liệu và đối tượng nhận.</span><span class="lang-en">Choose a lesson package and recipient.</span></p>' +
          '<label for="parentJobLessonChoice"><span class="lang-vi">Gói học liệu</span><span class="lang-en">Lesson package</span></label>' +
          '<select id="parentJobLessonChoice" data-role="lesson"></select><label for="parentJobRecipientChoice">Đối tượng nhận / Recipient</label>' +
          '<select id="parentJobRecipientChoice" data-role="recipient"><option value="pair">Học viên PAIR ID</option><option value="elders">Người Cao Tuổi / Ông Bà</option><option value="family">Người Thân / Bạn Bè</option></select>' +
          '<button class="parent-job-mini-action" type="button" onclick="window.__henryDistributeParentLesson()"><span class="lang-vi">Phân phối học liệu →</span><span class="lang-en">Distribute lesson →</span></button>' +
          '<p class="parent-job-mini-status" data-role="lesson-status" role="status" aria-live="polite"></p><h3>Nhật ký học liệu đã lan tỏa / Distribution log</h3><ul class="parent-job-mini-history" data-role="lesson-history"></ul>';
        mission.insertAdjacentHTML("beforeend", '<section><h3><span class="lang-vi">Bảng Vận Hành Sứ Mệnh Hằng Ngày</span><span class="lang-en">Daily Parent Mission Board</span></h3>' +
          '<p><span class="lang-vi">Theo dõi các việc cần làm của Parent.</span><span class="lang-en">Track Parent tasks for today.</span></p>' +
          '<label for="parentJobMissionInput">Nhiệm vụ mới / New mission</label><input id="parentJobMissionInput" type="text" data-role="mission-input" maxlength="180">' +
          '<button type="button" class="parent-job-mini-action" onclick="window.__henryAddParentMission()">+ Thêm / Add</button>' +
          '<p class="parent-job-mini-status" data-role="mission-status" role="status" aria-live="polite"></p><ul class="parent-job-mini-missions" data-role="mission-list"></ul></section>');
        content.appendChild(lesson); content.appendChild(mission);
        setupLessons(panel); setupMissions(panel);
      }
      activateTab(window.__henryParentJobSubTab || activeTab, false);
    } catch (err) { console.error(err); }
  }
  function scan() {
    if (isInjecting) return;
    try {
      isInjecting = true;
      var panel = document.getElementById("parentJobPanel");
      if (panel && panel.dataset.henryMyjobMounted !== "1") mount(panel);
    } catch (err) { console.error(err); }
    finally { isInjecting = false; }
  }
  function start() {
    try {
      scan();
      new MutationObserver(function () {
        if (isInjecting) return;
        try { scan(); } catch (err) { console.error(err); }
      }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "style", "class"] });
    } catch (err) { console.error(err); }
  }
  try {
    if (document.body) start();
    else document.addEventListener("DOMContentLoaded", start, { once: true });
  } catch (err) { console.error(err); }
})();
