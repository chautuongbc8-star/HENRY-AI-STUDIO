(function () {
  "use strict";
  var BUILD = "01.01.22a", KEY = "henry_s21_active_dispatch", LESSON = "01";
  var DAY_NAMES = ["Day 1 (Từ Vựng)", "Day 2 (Mẫu Câu)", "Day 3 (Tổng Hợp Topic)", "Day 0 (Ngày 4: Chuyển Hóa Tự Nhiên)"];
  var studentState, studentRoot;
  window.HENRY_SURVIVAL21_DISPATCH_BUILD = BUILD;
  function isCommander() { return new URLSearchParams(location.search).get("mode") === "commander" || document.body.classList.contains("commander-mode"); }
  function esc(value) { return String(value || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]; }); }
  function courseData() { return window.henrySurvival21Lesson01; }
  function sayError(node, text, error) { if (node) node.textContent = text; console.error("[SURVIVAL 21 dispatch]", text, error || ""); }
  function injectStyle(targetDocument) {
    var target = targetDocument || document;
    if (target.getElementById("s21cd-style")) return;
    var style = target.createElement("style");
    style.id = "s21cd-style";
    style.textContent = ".s21cd{box-sizing:border-box;max-height:calc(100% - 24px);overflow:auto;margin:12px;padding:20px;border:1px solid #00b14f;border-radius:22px;background:linear-gradient(145deg,#fff,#f0fdf4);box-shadow:0 12px 30px rgba(0,177,79,.14);color:#12352a;font:600 16px/1.65 system-ui,Segoe UI,sans-serif}.s21cd h2{margin:0;color:#065f46;font-size:24px}.s21cd h3{margin:0 0 12px;color:#065f46;font-size:19px;line-height:1.35}.s21cd-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.s21cd-card{min-width:0;padding:18px;border:1px solid #ECFDF5;border-radius:18px;background:#fff;box-shadow:0 5px 16px rgba(6,95,70,.07)}.s21cd-card p{margin:9px 0;overflow-wrap:anywhere}.s21cd label{display:block;font-weight:800;margin:14px 0 6px}.s21cd select,.s21cd button{min-height:44px;border:1px solid #00b14f;border-radius:12px;padding:9px 13px;background:#fff;color:#065f46;font:inherit;font-weight:800}.s21cd button{cursor:pointer;background:#dcfce7;white-space:nowrap}.s21cd-actions{display:flex;flex-wrap:nowrap;gap:8px;margin-top:12px;overflow-x:auto;padding-bottom:4px}.s21cd .s21cd-send{flex:0 0 auto;background:#00b14f;color:#fff;font-size:17px}.s21cd-status{display:block;min-height:24px;margin-top:8px;color:#92400e}.s21cd-lock{margin:12px 0;padding:12px;border-radius:12px;background:#fffbeb;color:#92400e}.s21cd-active{outline:2px solid #00b14f;background:#dcfce7!important}.s21cd [data-s21-locked=true]{color:#64748b!important;background:#f1f5f9!important}.s21cd-progress{margin-top:16px;padding:12px;border-radius:14px;background:#f0fdf4}.s21cd-progress button{background:#00b14f;color:#fff}@media(max-width:600px){.s21cd{padding:12px}.s21cd h2{font-size:20px}.s21cd-grid{grid-template-columns:1fr}.s21cd .s21cd-send{font-size:15px}}";
    target.head.appendChild(style);
  }
  function preview(data) {
    var d = data;
    return "<div class=\"s21cd-grid\">" +
      "<article class=\"s21cd-card\"><h3>Day 1: 5 Key Words · Từ Vựng</h3>" + d.words.map(function (w) { return "<p><b>" + esc(w[0]) + "</b> <span>" + esc(w[1]) + "</span><br>" + esc(w[2]) + "</p>"; }).join("") + "</article>" +
      "<article class=\"s21cd-card\"><h3>Day 2: 2 Key Sentences · Mẫu Câu & Cấu Trúc</h3>" + d.sentences.map(function (s) { return "<p>" + esc(s) + "</p>"; }).join("") + "<p><b>work as a/an</b> · <b>enjoy + V-ing</b> · <b>because</b> · <b>both ... and ...</b></p></article>" +
      "<article class=\"s21cd-card\"><h3>Day 3: Full Topic & 3 Key Questions</h3>" + d.topic.map(function (line) { return "<p>" + esc(line[0]) + "<br><small>" + esc(line[1]) + "</small></p>"; }).join("") + d.questions.map(function (q) { return "<p><b>" + esc(q[0]) + "</b><br>" + esc(q[1]) + "</p>"; }).join("") + "</article>" +
      "<article class=\"s21cd-card\"><h3>Day 0 · Ngày 4: Chuyển Hóa Tự Nhiên</h3><p>Ngày lắng đọng và chuyển kiến thức ba ngày thành phản xạ cá nhân; không phải nghỉ thụ động, không áp lực, sẵn sàng cho Lesson tiếp theo.</p>" + d.extra.map(function (g) { return "<p><b>" + esc(g[0]) + "</b><br>" + esc(g[1].join(" · ")) + "</p>"; }).join("") + "<p><b>Talk Yourself:</b> 3 điều đã học được và điều cần rèn thêm.</p></article></div>";
  }
  function commanderPanel(data) {
    return "<section class=\"s21cd\" id=\"henryOurSpaceDispatchCard\" style=\"display:block !important;visibility:visible !important;opacity:1 !important;\">" +
      "<h2>Trạm Duyệt &amp; Điều Phối Our Space — SURVIVAL 21 · Chu Kỳ 1: Lesson 01 (Self Introduction — Tony)</h2>" +
      "<p><b>" + esc(data.course.title) + "</b></p>" +
      "<p>Xem đủ bốn ngày, chọn ngày bắt đầu, rồi đẩy trực tiếp xuống Digital Student.</p>" +
      "<label for=\"s21cd-start\">Chọn ngày bắt đầu mở khóa cho Student</label><select id=\"s21cd-start\">" +
      DAY_NAMES.map(function (name, i) { return "<option value=\"" + i + "\">" + esc(name) + "</option>"; }).join("") + "</select>" +
      "<div class=\"s21cd-actions\"><button type=\"button\" class=\"s21cd-send\" data-s21-dispatch>🚀 Update & Đẩy Thẳng Xuống Digital Student (Mở Test Ngay)</button>" +
      "<button type=\"button\" data-s21cd-recall>Recall</button><button type=\"button\" data-s21cd-cancel>Hủy (Mở lại Arena cũ)</button></div>" +
      "<span class=\"s21cd-status\" data-s21cd-status role=\"status\" aria-live=\"polite\"></span>" + preview(data) + "</section>";
  }
  function ourSpaceSignal(node) {
    if (!node) return false;
    return /arena|kahoot|our\s*space|edutainment/i.test((node.getAttribute("data-module") || "") + " " +
      (node.getAttribute("data-view") || "") + " " + (node.textContent || ""));
  }
  function arenaFrame() {
    var frame = document.querySelector(".module-shell #moduleFrame");
    return frame && /henry-kahoot-arena\.html(?:[?#]|$)/i.test(frame.getAttribute("src") || "") ? frame : null;
  }
  function hideArenaFrame(frame) {
    frame.dataset.s21cdWasHidden = String(frame.hidden);
    frame.dataset.s21cdWasDisplay = frame.style.getPropertyValue("display");
    frame.dataset.s21cdWasDisplayPriority = frame.style.getPropertyPriority("display");
    frame.hidden = true;
    frame.style.setProperty("display", "none", "important");
  }
  function restoreArenaFrame(frame) {
    if (!frame) return;
    frame.hidden = frame.dataset.s21cdWasHidden === "true";
    if (frame.dataset.s21cdWasDisplay) frame.style.setProperty("display", frame.dataset.s21cdWasDisplay, frame.dataset.s21cdWasDisplayPriority);
    else frame.style.removeProperty("display");
    delete frame.dataset.s21cdWasHidden;
    delete frame.dataset.s21cdWasDisplay;
    delete frame.dataset.s21cdWasDisplayPriority;
  }
  function restoreCommander() {
    var panel = document.getElementById("henryOurSpaceDispatchCard");
    if (!panel) return;
    var frame = panel.parentElement.querySelector("#moduleFrame");
    restoreArenaFrame(frame);
    panel.remove();
  }
  function mountCommander() {
    var mount = document.getElementById("ourSpaceSurvival21Mount"), data = courseData();
    if (mount) { if (!data || document.getElementById("henryOurSpaceDispatchCard")) return; injectStyle(); mount.innerHTML = commanderPanel(data); return; }
    if (!data || !isCommander()) return;
    var frame = arenaFrame(), view = frame && frame.closest(".client-workspace-view"), shell = frame && frame.closest(".module-shell");
    if (!frame) { restoreCommander(); return; }
    if (!view || !shell || view.dataset.s21CommanderCancelled === "true" || shell.querySelector("#henryOurSpaceDispatchCard")) return;
    injectStyle(); hideArenaFrame(frame); frame.insertAdjacentHTML("beforebegin", commanderPanel(data));
  }
  function cancelOurSpace(section) {
    if (section.parentElement && section.parentElement.id === "ourSpaceSurvival21Mount") { section.remove(); return; }
    var view = section.closest(".client-workspace-view"), frame = section.parentElement.querySelector("#moduleFrame");
    restoreArenaFrame(frame); view.dataset.s21CommanderCancelled = "true"; section.remove();
  }
  async function recallPlan(section) {
    var status = section.querySelector("[data-s21cd-status]");
    try {
      if (window.HenryVault) await window.HenryVault.ready;
      var raw = localStorage.getItem(KEY);
      var plan = raw ? JSON.parse(raw) : window.HenryVault && window.HenryVault.get ? await window.HenryVault.get("session", KEY) : null;
      if (!plan) { status.textContent = "Chưa có lộ trình đã gửi để Recall."; return; }
      if (plan.lessonId !== LESSON || !Number.isInteger(plan.startDay) || plan.startDay < 0 || plan.startDay > 3) throw new Error("Lộ trình đã lưu không hợp lệ cho Lesson 01.");
      section.querySelector("#s21cd-start").value = String(plan.startDay);
      status.textContent = "Đã Recall lộ trình đã gửi · " + DAY_NAMES[plan.startDay] + ".";
    } catch (error) { sayError(status, "Không thể Recall lộ trình từ HenryVault.", error); }
  }
  async function dispatch(section) {
    var node = section.querySelector("[data-s21cd-status]"), choice = section.querySelector("#s21cd-start");
    try {
      var data = courseData();
      if (!data) throw new Error("Lesson data is unavailable.");
      var startDay = Number(choice.value);
      if (!Number.isInteger(startDay) || startDay < 0 || startDay > 3) throw new Error("Starting day is invalid.");
      var payload = { lessonId: LESSON, title: data.course.title, build: BUILD, startDay: startDay, currentDay: startDay, completedDays: [], status: "active", dispatchedAt: new Date().toISOString() };
      var path = location.pathname.replace(/03-CONG-CU-GIANG-DAY\/Henry-Kahoot-Arena\.html$/i, "index.html"), url = new URL(path, location.origin);
      url.searchParams.set("student", "1"); url.searchParams.set("role", "student");
      url.searchParams.set("s21_lesson", LESSON); url.searchParams.set("s21_day", startDay === 3 ? "0" : String(startDay + 1));
      var previous = localStorage.getItem(KEY);
      localStorage.setItem(KEY, JSON.stringify(payload));
      var studentWindow = window.open(url.href, "_blank");
      if (!studentWindow) { if (previous === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, previous); throw new Error("Trình duyệt đã chặn cửa sổ Student mới."); }
      studentWindow.opener = null;
      node.textContent = "Đã mở Student; đang đồng bộ lộ trình vào HenryVault.";
      if (!window.HenryVault || !window.HenryVault.set) { sayError(node, "Student đã mở; HenryVault không khả dụng, lộ trình vẫn có trong localStorage.", new Error("HenryVault session store is unavailable.")); return; }
      Promise.resolve(window.HenryVault.ready).then(function () { return window.HenryVault.set("session", KEY, payload); }).then(function () { node.textContent = "Student đã mở và lộ trình đã đồng bộ vào HenryVault."; }).catch(function (error) { sayError(node, "Student đã mở; không đồng bộ được lộ trình vào HenryVault.", error); });
    } catch (error) { sayError(node, "Không thể duyệt/đẩy lộ trình. Kiểm tra HenryVault rồi thử lại.", error); }
  }
  async function loadPlan() {
    var raw = localStorage.getItem(KEY), plan = raw ? JSON.parse(raw) : null, params = new URLSearchParams(location.search);
    if (params.get("s21_lesson") === LESSON) {
      var day = params.get("s21_day"), startDay = day === "0" ? 3 : Number(day) - 1;
      if (!Number.isInteger(startDay) || startDay < 0 || startDay > 3) throw new Error("Ngày Survival 21 trên URL không hợp lệ.");
      if (!plan || plan.lessonId !== LESSON || plan.startDay !== startDay) { plan = { lessonId: LESSON, startDay: startDay, currentDay: startDay, completedDays: [], status: "active" }; localStorage.setItem(KEY, JSON.stringify(plan)); }
    }
    if (!plan && window.HenryVault && window.HenryVault.get) { await window.HenryVault.ready; plan = await window.HenryVault.get("session", KEY); }
    if (!plan || plan.lessonId !== LESSON || !Number.isInteger(plan.startDay) || plan.startDay < 0 || plan.startDay > 3 ||
        !Number.isInteger(plan.currentDay) || !Array.isArray(plan.completedDays)) throw new Error("Chưa có lộ trình Survival 21 hợp lệ do Commander chỉ định.");
    var expected = Array.from({ length: 4 - plan.startDay }, function (_, i) { return plan.startDay + i; });
    if (plan.status === "complete") {
      if (plan.currentDay !== 3 || plan.completedDays.length !== expected.length || expected.some(function (day, i) { return plan.completedDays[i] !== day; })) throw new Error("Tiến độ lộ trình không đúng thứ tự Day 1 → Day 2 → Day 3 → Day 0.");
    } else {
      var done = plan.completedDays.length;
      if (done > expected.length || plan.currentDay !== plan.startDay + done || expected.slice(0, done).some(function (day, i) { return plan.completedDays[i] !== day; }) || plan.currentDay > 3) throw new Error("Tiến độ lộ trình không đúng thứ tự Day 1 → Day 2 → Day 3 → Day 0.");
    }
    return plan;
  }
  function lockMessage(root, message) {
    var status = root.querySelector("[data-s21cd-lock-message]");
    if (!status) {
      status = document.createElement("p");
      status.className = "s21cd-lock";
      status.dataset.s21cdLockMessage = "1";
      var nav = root.querySelector(".s21-nav");
      if (nav) nav.insertAdjacentElement("afterend", status); else root.prepend(status);
    }
    status.textContent = message;
  }
  function lockAll(root, message) {
    root.querySelectorAll("[data-step]").forEach(function (button) {
      if (!button.dataset.s21Label) button.dataset.s21Label = button.textContent.replace(/^🔒\s*/, "");
      button.dataset.s21Locked = "true";
      button.setAttribute("aria-disabled", "true");
      button.textContent = "🔒 " + button.dataset.s21Label;
    });
    root.querySelectorAll("[data-record], [data-s21cd-complete]").forEach(function (button) { button.disabled = true; });
    lockMessage(root, message);
  }
  function persistPlan(plan) {
    return Promise.all([
      window.HenryVault.set("session", KEY, plan),
      window.HenryVault.set("session", "henry_student_myspace_survival21_cycle1", plan)
    ]).then(function () { localStorage.setItem(KEY, JSON.stringify(plan)); });
  }
  function renderLocks(root) {
    var completed = studentState.completedDays || [], current = studentState.currentDay;
    root.querySelectorAll("[data-step]").forEach(function (button) {
      var i = Number(button.dataset.step), allowed = i === current || completed.indexOf(i) !== -1;
      if (!button.dataset.s21Label) button.dataset.s21Label = button.textContent.replace(/^🔒\s*/, "");
      button.dataset.s21Locked = String(!allowed);
      button.setAttribute("aria-disabled", String(!allowed));
      button.title = allowed ? DAY_NAMES[i] : "Hoàn thành ngày hiện tại để mở ngày tiếp theo.";
      button.textContent = (allowed ? (i === current ? "● " : "✓ ") : "🔒 ") + button.dataset.s21Label;
    });
    root.querySelectorAll("[data-panel]").forEach(function (dayPanel) {
      var i = Number(dayPanel.dataset.panel), box = dayPanel.querySelector("[data-s21cd-progress]");
      if (!box) {
        box = document.createElement("div");
        box.className = "s21cd-progress";
        box.dataset.s21cdProgress = "1";
        dayPanel.appendChild(box);
      }
      var done = completed.indexOf(i) !== -1, active = i === current && studentState.status !== "complete";
      var html = "<b>" + esc(DAY_NAMES[i]) + (active ? " · Active" : done ? " · Hoàn thành" : " · Locked") + "</b><br><button type=\"button\" data-s21cd-complete=\"" + i + "\"" + (!active ? " disabled" : "") + ">" + (done ? "Đã Hoàn Thành" : "Hoàn Thành Ngày Hôm Nay") + "</button>";
      if (box.dataset.html !== html) { box.innerHTML = html; box.dataset.html = html; }
      dayPanel.querySelectorAll("[data-record]").forEach(function (button) { button.disabled = !active; });
    });
    var status = root.querySelector(".s21-head .s21-status");
    if (status) status.textContent = studentState.status === "complete" ? "Hoàn thành chu kỳ" : DAY_NAMES[current] + " · Active";
    var activePanel = root.querySelector('[data-panel="' + current + '"]');
    if (activePanel) activePanel.hidden = false;
    root.querySelectorAll("[data-panel]").forEach(function (item) { if (item !== activePanel) item.hidden = true; });
    root.querySelectorAll("[data-step]").forEach(function (item) { item.setAttribute("aria-selected", String(Number(item.dataset.step) === current)); });
    var message = root.querySelector("[data-s21cd-lock-message]");
    if (message) message.textContent = "";
  }
  async function completeDay(root, day) {
    if (!studentState || day !== studentState.currentDay) return;
    try {
      var next = Object.assign({}, studentState, { completedDays: studentState.completedDays.concat(day), updatedAt: new Date().toISOString() });
      if (day === 3) next.status = "complete"; else next.currentDay = day + 1;
      await persistPlan(next);
      studentState = next;
      renderLocks(root);
      var message = root.querySelector("[data-s21cd-lock-message]");
      if (message) message.textContent = studentState.status === "complete" ? "Chu Kỳ 1 hoàn tất; đã lưu tiến độ vào My Space / HenryVault." : "Đã hoàn thành ngày. Hệ thống đã mở khóa " + DAY_NAMES[studentState.currentDay] + ".";
    } catch (error) { sayError(root.querySelector(".s21-head .s21-status"), "Không lưu được tiến độ; ngày tiếp theo chưa được mở khóa.", error); }
  }
  function watchStudent() {
    var params = new URLSearchParams(location.search), stored;
    try { stored = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (error) { console.error("[SURVIVAL 21 dispatch] Invalid saved dispatch.", error); }
    var active = stored && stored.lessonId === LESSON && stored.status === "active" && Number.isInteger(stored.startDay) && stored.startDay >= 0 && stored.startDay <= 3;
    if (isCommander() || (params.get("s21_lesson") !== LESSON && !active)) return;
    var root = document.querySelector(".s21-wrap");
    if (!root) { studentRoot = null; return; }
    if (studentRoot === root) return;
    studentRoot = root;
    lockAll(root, "Đang tải lộ trình do Tổng Tư Lệnh chỉ định…");
    root.hidden = false;
    loadPlan().then(function (plan) { studentState = plan; renderLocks(root); }).catch(function (error) { lockAll(root, error.message); });
  }
  document.addEventListener("click", function (event) {
    var action = event.target.closest("#henryOurSpaceDispatchCard [data-s21-dispatch], #henryOurSpaceDispatchCard [data-s21cd-recall], #henryOurSpaceDispatchCard [data-s21cd-cancel]");
    if (action) {
      event.preventDefault();
      event.stopImmediatePropagation();
      var panel = action.closest("#henryOurSpaceDispatchCard");
      if (action.matches("[data-s21-dispatch]")) dispatch(panel);
      else if (action.matches("[data-s21cd-recall]")) recallPlan(panel);
      else cancelOurSpace(panel);
      return;
    }
    var complete = event.target.closest("[data-s21cd-complete]");
    if (complete) {
      event.preventDefault();
      event.stopImmediatePropagation();
      var root = complete.closest(".s21-wrap");
      completeDay(root, Number(complete.dataset.s21cdComplete));
      return;
    }
    var step = event.target.closest(".s21-wrap [data-step]");
    if (step && step.dataset.s21Locked === "true") {
      event.preventDefault();
      event.stopImmediatePropagation();
      lockMessage(step.closest(".s21-wrap"), "Hoàn thành nhiệm vụ của ngày hiện tại để hệ thống tự động mở khóa ngày tiếp theo theo đúng lộ trình của Tổng Tư Lệnh.");
    }
  }, true);
  function start() {
    injectStyle();
    document.addEventListener("click", function (event) {
      var moduleCard = event.target.closest("[data-open-module]");
      if (moduleCard) {
        if (moduleCard.getAttribute("data-open-module").toLowerCase() === "henry-kahoot-arena.html") window.setTimeout(mountCommander, 0);
        else restoreCommander();
        return;
      }
      var button = event.target.closest("#moduleNav .nav-button, #mainNav .nav-button");
      if (ourSpaceSignal(button)) {
        var view = document.querySelector("#content .client-workspace-view");
        if (view) view.dataset.s21CommanderCancelled = "false";
        window.setTimeout(mountCommander, 0);
      } else if (button) restoreCommander();
    }, true);
    document.addEventListener("load", function (event) { if (event.target && event.target.id === "moduleFrame") mountCommander(); }, true);
    new MutationObserver(function () { mountCommander(); watchStudent(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "data-module", "data-view", "aria-current", "src"] });
    mountCommander();
    watchStudent();
  }
  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
