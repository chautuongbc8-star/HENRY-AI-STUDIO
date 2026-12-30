(function () {
  "use strict";

  var DISTRIBUTED_KEY = "henry_distributed_lessons";
  var MISSIONS_KEY = "henry_parent_missions";
  var DEFAULT_LESSONS = ["21 Days Survival", "Khóa Học Dành Cho Người Cao Tuổi (Royal Senior)", "Tuyên Ngôn Hoàng Gia Bạch Kim 60 Giây (EN/VI)", "Tour 1: Tạm Rời Đất Mẹ"];
  var DEFAULT_MISSIONS = [
    { id: "review-progress", title: "Xem tiến độ học tập hôm nay", done: false }, { id: "share-lesson", title: "Chọn học liệu phù hợp để chia sẻ", done: false },
    { id: "encourage-student", title: "Gửi lời động viên cho học viên", done: false }
  ];
  var STYLE_ID = "parentJobMiniTabsStyles";
  var storedMiniTab = "";
  try { storedMiniTab = localStorage.getItem("henry_parent_job_subtab") || ""; }
  catch (error) { console.warn("Could not restore the MY JOB sub-tab.", error); }
  var activeMiniTab = window.__henryParentJobSubTab === "lesson" || window.__henryParentJobSubTab === "mission"
    ? window.__henryParentJobSubTab
    : storedMiniTab === "mission" ? "mission" : "lesson";
  window.__henryParentJobSubTab = activeMiniTab;

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      ".parent-job-mini-tabs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 14px;padding-top:12px;border-top:1px dashed rgba(0,177,79,.25)}",
      ".parent-job-mini-tab{min-height:54px;padding:12px;border:1.5px solid #00b14f;border-radius:16px;background:linear-gradient(145deg,#fff 0%,#f0fdf4 100%);color:#047857;font-weight:900;box-shadow:0 6px 16px rgba(0,177,79,.12);cursor:pointer;transition:all .16s cubic-bezier(.22,1,.36,1);touch-action:manipulation;-webkit-tap-highlight-color:transparent}",
      ".parent-job-mini-tab[aria-selected=true],.parent-job-mini-tab.active{border-color:#00b14f;background:linear-gradient(145deg,#fff 0%,#dcfce7 100%);box-shadow:0 0 0 2px rgba(0,177,79,.12),0 8px 20px rgba(0,177,79,.2)}",
      ".parent-job-mini-tab[data-tab=mission]{border-color:#f59e0b;color:#c2410c;background:linear-gradient(145deg,#fff 0%,#fff7ed 100%)}",
      ".parent-job-mini-tab[data-tab=mission][aria-selected=true],.parent-job-mini-tab[data-tab=mission].active{border-color:#f97316;background:linear-gradient(145deg,#fff 0%,#ffedd5 100%);box-shadow:0 0 0 2px rgba(249,115,22,.12),0 8px 20px rgba(249,115,22,.18)}",
      ".parent-job-mini-pane{padding:14px;border:1px solid #a7f3d0;border-radius:18px;background:linear-gradient(155deg,#fff 0%,#f0fdf4 100%);box-shadow:0 8px 24px rgba(4,120,87,.09)}", ".parent-job-mini-pane[hidden]{display:none}",
      ".parent-job-mini-pane h3{margin:0 0 6px;color:#065f46;font-size:1.05rem}", ".parent-job-mini-pane p{margin:0 0 12px;color:#475569}",
      ".parent-job-mini-pane label{display:block;margin:10px 0 5px;color:#065f46;font-size:.88rem;font-weight:800}",
      ".parent-job-mini-pane select,.parent-job-mini-pane input{box-sizing:border-box;width:100%;min-height:44px;padding:9px 11px;border:1px solid #86efac;border-radius:12px;background:#fff;color:#064e3b;font:inherit}",
      ".parent-job-mini-action{min-height:44px;margin-top:12px;padding:10px 15px;border:0;border-radius:13px;background:linear-gradient(110deg,#00b14f,#059669);color:#fff;font-weight:900;box-shadow:0 5px 12px rgba(0,177,79,.22);cursor:pointer}",
      ".parent-job-mini-mission .parent-job-mini-action{background:linear-gradient(110deg,#f97316,#f59e0b)}", ".parent-job-mini-status{min-height:1.4em;margin:10px 0;color:#047857;font-weight:800}",
      ".parent-job-mini-history,.parent-job-mini-missions{display:grid;gap:8px;margin:12px 0 0;padding:0;list-style:none}",
      ".parent-job-mini-row{display:flex;align-items:center;gap:9px;padding:10px;border:1px solid #d1fae5;border-radius:13px;background:rgba(255,255,255,.86);color:#334155}",
      ".parent-job-mini-row small{display:block;color:#64748b;font-size:.78rem}", ".parent-job-mini-row button{margin-left:auto;border:0;background:transparent;color:#b45309;font-weight:800;cursor:pointer}",
      ".parent-job-mini-row input{width:18px;min-height:18px;accent-color:#f97316}",
      ".parent-job-mini-mission.done .parent-job-mini-mission-title{text-decoration:line-through;color:#64748b}",
      "@media(max-width:420px){.parent-job-mini-tabs{gap:8px}.parent-job-mini-tab{min-height:54px;padding:9px;font-size:.82rem}}"
    ].join("");
    document.head.appendChild(style);
  }

  function escapeHtml(value) { return String(value).replace(/[&<>"']/g, function (char) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]; }); }

  function readList(key, fallback) { var raw = localStorage.getItem(key); if (raw === null) return JSON.parse(JSON.stringify(fallback)); var value = JSON.parse(raw); if (!Array.isArray(value)) throw new Error("Stored value is not a list: " + key); return value; }

  function addLessonEntries(data, source, out) {
    if (!data) return;
    if (Array.isArray(data)) { data.forEach(function (item) { addLessonEntries(item, source, out); }); return; }
    if (typeof data !== "object") return;
    if (data.value && typeof data.value === "object") { addLessonEntries(data.value, source, out); return; }
    ["lessons", "items", "packages"].forEach(function (key) { if (Array.isArray(data[key])) addLessonEntries(data[key], source, out); });
    var title = data.title || data.name || data.label || data.packageName;
    if (title) { out.push({ title: String(title), source: source }); return; }
    Object.keys(data).forEach(function (key) { if (data[key] && typeof data[key] === "object") addLessonEntries(data[key], source, out); });
  }

  async function loadLessons() {
    var lessons = DEFAULT_LESSONS.map(function (title) { return { title: title, source: "default" }; });
    var warnings = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (key && /(?:commander|shared|synced).*(?:lesson|course|package)|(?:lesson|course|package).*(?:commander|shared|synced)/i.test(key))
          try { addLessonEntries(JSON.parse(localStorage.getItem(key)), "localStorage", lessons); }
          catch (error) { warnings.push("Không đọc được học liệu từ " + key + "."); }
      }
    } catch (error) { warnings.push("Không thể đọc kho localStorage của học liệu."); }
    if (window.HenryVault && typeof window.HenryVault.getAll === "function") {
      try { addLessonEntries(await window.HenryVault.getAll("lessons"), "HenryVault", lessons); }
      catch (error) { warnings.push("Không thể đọc kho bài học HenryVault."); }
    }
    var unique = [];
    var seen = Object.create(null);
    lessons.forEach(function (lesson) {
      var key = lesson.title.trim().toLocaleLowerCase();
      if (key && !seen[key]) { seen[key] = true; unique.push(lesson); }
    });
    return { lessons: unique, warnings: warnings };
  }

  function setStatus(element, message) {
    if (element) element.textContent = message;
  }

  function createInterface(content) {
    var previousNodes = Array.prototype.slice.call(content.childNodes);
    var lessonPane = document.createElement("section");
    var missionPane = document.createElement("section");
    lessonPane.className = "parent-job-mini-pane";
    missionPane.className = "parent-job-mini-pane parent-job-mini-mission";
    lessonPane.setAttribute("role", "tabpanel");
    missionPane.setAttribute("role", "tabpanel");
    lessonPane.id = "parentJobMiniLessonPanel";
    missionPane.id = "parentJobMiniMissionPanel";
    lessonPane.setAttribute("aria-labelledby", "parentJobMiniLessonTab");
    missionPane.setAttribute("aria-labelledby", "parentJobMiniMissionTab");
    previousNodes.forEach(function (node) { missionPane.appendChild(node); });
    content.appendChild(lessonPane);
    content.appendChild(missionPane);

    lessonPane.innerHTML = '<h3><span class="lang-vi">Kho Học Liệu Nhận Từ Tổng Hành Dinh</span><span class="lang-en">Lessons from Commander</span></h3>' +
      '<p><span class="lang-vi">Chọn gói học liệu và đối tượng nhận.</span><span class="lang-en">Choose a lesson package and recipient.</span></p>' +
      '<label for="parentJobLessonChoice"><span class="lang-vi">Gói học liệu</span><span class="lang-en">Lesson package</span></label>' +
      '<select id="parentJobLessonChoice" data-role="lesson"></select>' +
      '<label for="parentJobRecipientChoice"><span class="lang-vi">Đối tượng nhận</span><span class="lang-en">Recipient</span></label>' +
      '<select id="parentJobRecipientChoice" data-role="recipient"><option value="pair">Học viên PAIR ID</option><option value="elders">Người Cao Tuổi / Ông Bà</option><option value="family">Người Thân / Bạn Bè</option></select>' +
      '<button class="parent-job-mini-action" type="button" data-action="distribute"><span class="lang-vi">Phân phối học liệu →</span><span class="lang-en">Distribute lesson →</span></button>' +
      '<p class="parent-job-mini-status" data-role="lesson-status" role="status" aria-live="polite"></p>' +
      '<h3><span class="lang-vi">Nhật ký học liệu đã lan tỏa</span><span class="lang-en">Distribution log</span></h3><ul class="parent-job-mini-history" data-role="lesson-history"></ul>';
    missionPane.insertAdjacentHTML("afterbegin", '<section class="parent-job-mini-mission-board"><h3><span class="lang-vi">Bảng Vận Hành Sứ Mệnh Hằng Ngày</span><span class="lang-en">Daily Parent Mission Board</span></h3><p><span class="lang-vi">Theo dõi các việc cần làm của Parent.</span><span class="lang-en">Track Parent tasks for today.</span></p><form data-role="mission-form"><label for="parentJobMissionInput"><span class="lang-vi">Nhiệm vụ mới</span><span class="lang-en">New mission</span></label><input id="parentJobMissionInput" data-role="mission-input" maxlength="180" required><button class="parent-job-mini-action" type="submit">+ <span class="lang-vi">Thêm</span><span class="lang-en">Add</span></button></form><p class="parent-job-mini-status" data-role="mission-status" role="status" aria-live="polite"></p><ul class="parent-job-mini-missions" data-role="mission-list"></ul></section>');

    return { lessonPane: lessonPane, missionPane: missionPane };
  }

  function activateMiniTab(panel, tab, persist) {
    if (!panel) return;
    tab = tab === "mission" ? "mission" : "lesson";
    activeMiniTab = window.__henryParentJobSubTab = tab;
    ["lesson", "mission"].forEach(function (name) {
      var selected = name === tab;
      var button = panel.querySelector('[data-tab="' + name + '"]');
      var pane = panel.querySelector("#parentJobMini" + (name === "lesson" ? "Lesson" : "Mission") + "Panel");
      if (button) { button.setAttribute("aria-selected", String(selected)); button.classList.toggle("active", selected); }
      if (pane) { pane.hidden = !selected; pane.classList.toggle("active", selected); }
    });
    if (persist) try { localStorage.setItem("henry_parent_job_subtab", tab); }
    catch (error) { setStatus(panel.querySelector('[data-role="' + tab + '-status"]'), "Không thể lưu lựa chọn tab trên thiết bị này."); }
  }

  function renderDistributionRow(item) { return '<li class="parent-job-mini-row"><span>' + escapeHtml(item.title || "") + '<small>' + escapeHtml(item.recipientLabel || item.recipientType || "") + " · " + escapeHtml(item.createdAt ? new Date(item.createdAt).toLocaleString() : "") + "</small></span></li>"; }

  function renderDistributionHistory(list, rows) {
    rows.innerHTML = list.length ? list.slice().reverse().map(renderDistributionRow).join("") :
      '<li class="parent-job-mini-row"><span class="lang-vi">Chưa có gói nào được ghi nhận.</span><span class="lang-en">No packages recorded yet.</span></li>';
  }

  function setupLessons(pane) {
    var select = pane.querySelector('[data-role="lesson"]');
    var recipient = pane.querySelector('[data-role="recipient"]');
    var status = pane.querySelector('[data-role="lesson-status"]');
    var history = pane.querySelector('[data-role="lesson-history"]');
    var pairId = "";
    try {
      var profile = JSON.parse(localStorage.getItem("henry_profile") || "{}");
      pairId = String(profile.pairId || "").trim();
    } catch (error) {
      setStatus(status, "Không đọc được PAIR ID từ hồ sơ trên thiết bị này.");
    }
    var pairOption = recipient.querySelector('[value="pair"]');
    if (pairId) pairOption.textContent = "Học viên PAIR ID · " + pairId;
    var saved = [];
    try { saved = readList(DISTRIBUTED_KEY, []); }
    catch (error) { setStatus(status, "Không đọc được nhật ký phân phối; dữ liệu hiện có được giữ nguyên."); }
    renderDistributionHistory(saved, history);

    var initialLessons = DEFAULT_LESSONS.map(function (title) { return { title: title, source: "default" }; });
    select._parentLessons = initialLessons; select.innerHTML = initialLessons.map(function (lesson, index) { return '<option value="' + index + '">' + escapeHtml(lesson.title) + "</option>"; }).join("");
    loadLessons().then(function (result) {
      var selected = select._parentLessons[Number(select.value)];
      select._parentLessons = result.lessons; select.innerHTML = result.lessons.map(function (lesson, index) { return '<option value="' + index + '">' + escapeHtml(lesson.title) + "</option>"; }).join("");
      var selectedIndex = result.lessons.findIndex(function (lesson) { return selected && lesson.title === selected.title; });
      if (selectedIndex >= 0) select.value = String(selectedIndex);
      result.warnings.forEach(function (warning) { setStatus(status, warning); });
    }).catch(function () {
      setStatus(status, "Không thể tải danh sách học liệu.");
    });

    pane._parentJobDistribute = function () {
      var selected = select._parentLessons && select._parentLessons[Number(select.value)];
      if (!selected) {
        setStatus(status, "Danh sách học liệu chưa sẵn sàng.");
        return;
      }
      if (recipient.value === "pair" && !pairId) {
        setStatus(status, "Hồ sơ chưa có PAIR ID; hãy ghép cặp trước khi phân phối.");
        return;
      }
      var labels = { pair: "Học viên PAIR ID" + (pairId ? " · " + pairId : ""), elders: "Người Cao Tuổi / Ông Bà", family: "Người Thân / Bạn Bè" };
      var entry = {
        id: "lesson-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
        title: selected.title,
        recipientType: recipient.value,
        recipientLabel: labels[recipient.value],
        pairId: recipient.value === "pair" ? pairId : "",
        createdAt: new Date().toISOString(),
        deliveryStatus: "pending"
      };
      try { saved = readList(DISTRIBUTED_KEY, []); }
      catch (error) { setStatus(status, "Không đọc được nhật ký phân phối trên thiết bị này."); return; }
      saved.push(entry);
      setStatus(status, "Đã ghi yêu cầu phân phối vào nhật ký trên thiết bị này; chưa đồng bộ tới thiết bị khác.");
      try { localStorage.setItem(DISTRIBUTED_KEY, JSON.stringify(saved)); }
      catch (error) { setStatus(status, "Không thể lưu yêu cầu phân phối trong localStorage."); return; }
      if (history.querySelector(".lang-vi")) history.innerHTML = "";
      history.insertAdjacentHTML("afterbegin", renderDistributionRow(entry));
    };
  }

  function setupMissions(pane) {
    var status = pane.querySelector('[data-role="mission-status"]');
    var listNode = pane.querySelector('[data-role="mission-list"]');
    var missions;
    try { missions = readList(MISSIONS_KEY, DEFAULT_MISSIONS); }
    catch (error) {
      missions = JSON.parse(JSON.stringify(DEFAULT_MISSIONS));
      setStatus(status, "Không đọc được danh sách nhiệm vụ đã lưu; dữ liệu hiện có được giữ nguyên.");
    }
    function save() {
      setStatus(status, "Đã cập nhật nhiệm vụ trên thiết bị này.");
      try {
        localStorage.setItem(MISSIONS_KEY, JSON.stringify(missions));
        return true;
      } catch (error) {
        setStatus(status, "Không thể lưu nhiệm vụ trong localStorage.");
        return false;
      }
    }
    function renderMissionRow(mission, index) { return '<li class="parent-job-mini-row parent-job-mini-mission' + (mission.done ? " done" : "") + '"><input type="checkbox" data-action="toggle" data-index="' + index + '"' + (mission.done ? " checked" : "") + ' aria-label="Hoàn thành nhiệm vụ"><span class="parent-job-mini-mission-title">' + escapeHtml(mission.title || "") + '</span><button type="button" data-action="delete" data-index="' + index + '"><span class="lang-vi">Xóa</span><span class="lang-en">Delete</span></button></li>'; }
    function render() {
      listNode.innerHTML = missions.map(function (mission, index) {
        return renderMissionRow(mission, index);
      }).join("");
    }
    pane._parentJobMissionSubmit = function () {
      var input = pane.querySelector('[data-role="mission-input"]');
      var title = input.value.trim();
      if (!title) return;
      missions.push({ id: "mission-" + Date.now(), title: title, done: false });
      listNode.insertAdjacentHTML("beforeend", renderMissionRow(missions[missions.length - 1], missions.length - 1));
      if (save()) {
        input.value = "";
      } else {
        missions.pop();
        if (listNode.lastElementChild) listNode.lastElementChild.remove();
      }
    };
    pane._parentJobMissionToggle = function (target) {
      var mission = missions[Number(target.dataset.index)];
      var previous = mission.done;
      mission.done = target.checked;
      var row = target.closest(".parent-job-mini-mission");
      if (row) row.classList.toggle("done", mission.done);
      if (!save()) {
        mission.done = previous;
        target.checked = previous;
        if (row) row.classList.toggle("done", previous);
      }
    };
    pane._parentJobMissionDelete = function (target) {
      var index = Number(target.dataset.index);
      var removed = missions.splice(index, 1)[0];
      if (save()) {
        target.closest(".parent-job-mini-mission").remove();
        Array.prototype.forEach.call(listNode.querySelectorAll(".parent-job-mini-mission"), function (row, rowIndex) {
          row.querySelectorAll("[data-index]").forEach(function (control) {
            control.dataset.index = String(rowIndex);
          });
        });
      } else missions.splice(index, 0, removed);
    };
    render();
  }

  function handleTabEvent(event) {
    var tab = event.target.closest && event.target.closest(".parent-job-mini-tab[data-tab]");
    if (!tab) return false;
    event.preventDefault();
    event.stopPropagation();
    activateMiniTab(tab.closest("#parentJobPanel"), tab.dataset.tab, event.type === "pointerdown" || event.detail === 0 || !window.PointerEvent);
    return true;
  }

  function installDelegation() {
    if (window.__henryParentJobMiniTabsDelegationInstalled) return;
    window.__henryParentJobMiniTabsDelegationInstalled = true;
    document.addEventListener("pointerdown", handleTabEvent, true);
    document.addEventListener("click", function (event) {
      if (handleTabEvent(event)) return;
      var control = event.target.closest && event.target.closest('[data-action="distribute"],[data-action="delete"]');
      if (!control) return;
      event.preventDefault(); event.stopPropagation();
      var pane = control.closest(".parent-job-mini-pane");
      if (pane && control.dataset.action === "distribute" && pane._parentJobDistribute) pane._parentJobDistribute();
      else if (pane && control.dataset.action === "delete" && pane._parentJobMissionDelete) pane._parentJobMissionDelete(control);
    }, true);
    document.addEventListener("submit", function (event) {
      var form = event.target.closest && event.target.closest('[data-role="mission-form"]');
      if (!form) return;
      event.preventDefault(); event.stopPropagation();
      var pane = form.closest(".parent-job-mini-pane");
      if (pane && pane._parentJobMissionSubmit) pane._parentJobMissionSubmit();
    }, true);
    document.addEventListener("change", function (event) {
      var checkbox = event.target.closest && event.target.closest('input[data-action="toggle"]');
      if (!checkbox) return;
      event.stopPropagation();
      var pane = checkbox.closest(".parent-job-mini-pane");
      if (pane && pane._parentJobMissionToggle) pane._parentJobMissionToggle(checkbox);
    }, true);
  }

  function mount(panel) {
    var content = panel.querySelector("#parentJobContent");
    var disclaimer = panel.querySelector("#parentJobDisclaimer");
    if (!content || !disclaimer) return;
    addStyles();
    var nav = panel.querySelector(".parent-job-mini-tabs");
    if (!nav) {
      nav = document.createElement("div");
      nav.className = "parent-job-mini-tabs";
      nav.setAttribute("role", "tablist");
      nav.setAttribute("aria-label", "MY JOB mini tabs");
      nav.innerHTML = '<button type="button" id="parentJobMiniLessonTab" class="parent-job-mini-tab" role="tab" data-tab="lesson" aria-selected="true" aria-controls="parentJobMiniLessonPanel">MY LESSON</button>' +
        '<button type="button" id="parentJobMiniMissionTab" class="parent-job-mini-tab" role="tab" data-tab="mission" aria-selected="false" aria-controls="parentJobMiniMissionPanel">MY MISSION</button>';
      disclaimer.insertAdjacentElement("afterend", nav);
    }
    nav.hidden = content.hidden;
    if (!content.querySelector("#parentJobMiniLessonPanel") || !content.querySelector("#parentJobMiniMissionPanel")) {
      var panes = createInterface(content);
      setupLessons(panes.lessonPane);
      setupMissions(panes.missionPane);
    }
    activateMiniTab(panel, window.__henryParentJobSubTab || activeMiniTab, false);
  }

  function scan() {
    document.querySelectorAll("#parentJobPanel").forEach(mount);
  }

  function start() {
    installDelegation();
    scan();
    new MutationObserver(function (records) { records.forEach(function (m) {
      var t = m.target, p = t.id === "parentJobPanel" ? t : t.id === "parentJobContent" ? t.closest("#parentJobPanel") : null;
      if (m.type === "attributes" && t.id === "parentJobContent") { var nav = t.parentNode.querySelector(".parent-job-mini-tabs"); if (nav) nav.hidden = t.hidden; }
      else if (m.type === "childList" && p) mount(p);
      else if (m.type === "childList" && Array.prototype.some.call(m.addedNodes, function (n) { return n.nodeType === 1 && (n.id === "parentJobPanel" || n.querySelector("#parentJobPanel")); })) scan();
    }); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start, { once: true });
})();
