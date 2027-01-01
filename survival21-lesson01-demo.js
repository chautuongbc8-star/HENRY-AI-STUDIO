(function () {
  "use strict";
  var BUILD = "01.01.22a";
  var LESSON_KEY = "survival21-cycle1-lesson01-tony";
  var course = {
    id: LESSON_KEY,
    title: "SURVIVAL 21 — Chu kỳ 1: Lesson 01 (Self Introduction — Tony)",
    category: "SURVIVAL 21",
    paragraphs: ["Hello, my name is Tony.", "I work as an electrical technician, and in my free time I enjoy learning new knowledge about the electrical industry.", "I am learning English because I want to improve both my English skills and my professional knowledge to work more effectively in Australia.", "I am focused on continuous learning, gaining experience, and developing my career. I look forward to the future and hope to achieve my goals."],
    sentences: ["Hello, my name is Tony.", "I work as an electrical technician, and in my free time I enjoy learning new knowledge about the electrical industry.", "I am learning English because I want to improve both my English skills and my professional knowledge to work more effectively in Australia.", "I am focused on continuous learning, gaining experience, and developing my career.", "I look forward to the future and hope to achieve my goals."],
    labels: ["Golden-Sealed"],
    seal: "Golden-Sealed",
    protected: true,
    mode: "speaking",
    build: BUILD,
    source: "SURVIVAL 21 Cycle 1 student demo"
  };
  var words = [["electrical technician", "/ɪˈlektrɪkl tekˈnɪʃən/", "kỹ thuật viên điện"], ["technical documents", "/ˈteknɪkl ˈdɒkjʊmənts/", "tài liệu kỹ thuật"], ["electrical industry", "/ɪˈlektrɪkl ˈɪndəstri/", "ngành công nghiệp điện"], ["professional knowledge", "/prəˈfeʃənəl ˈnɒlɪdʒ/", "kiến thức chuyên môn"], ["improve", "/ɪmˈpruːv/", "cải thiện"]];
  var sentences = ["I work as an electrical technician, and in my free time I enjoy learning new knowledge about the electrical industry.", "I am learning English because I want to improve both my English skills and my professional knowledge to work more effectively in Australia."];
  var topic = [["Hello, my name is Tony.", "/həˈloʊ | maɪ neɪmɪz ˈtoʊni/"], ["I work as an electrical technician.", "/aɪ wɜːrk əz ən ɪˈlektrɪkl tekˈnɪʃən/"], ["In my free time, I enjoy learning new knowledge about the electrical industry.", "/ɪn maɪ friː taɪm | aɪ ɪnˈdʒɔɪ ˈlɜːrnɪŋ nuː ˈnɑːlɪdʒ əˈbaʊt ði ɪˈlektrɪkl ˈɪndəstri/"], ["I am learning English because I want to improve both my English skills and my professional knowledge.", "/aɪəm ˈlɜːrnɪŋ ˈɪŋɡlɪʃ | bɪˈkəz aɪ wɑːnt tə ɪmˈpruːv boʊθ maɪ ˈɪŋɡlɪʃ skɪlz ən maɪ prəˈfeʃənəl ˈnɑːlɪdʒ/"], ["I hope to work more effectively in Australia.", "/aɪ hoʊp tə wɜːrk mɔːr ɪˈfektɪvli ɪn ɑːˈstreɪliə/"], ["I am focused on continuous learning, gaining experience, and developing my career.", "/aɪəm ˈfoʊkəst ɑːn kənˈtɪnjuəs ˈlɜːrnɪŋ | ˈɡeɪnɪŋ ɪkˈspɪriəns | ən dɪˈveləpɪŋ maɪ kəˈrɪr/"], ["I look forward to the future and hope to achieve my goals.", "/aɪ lʊk ˈfɔːrwərd tə ðə ˈfjuːtʃər | ən hoʊp tə əˈtʃiːv maɪ ɡoʊlz/"]];
  var questions = [["What do you do?", "I work as an electrical technician, and I enjoy learning about my industry."], ["Why are you learning English?", "I am learning English because I want to improve my English skills and professional knowledge."], ["What do you hope to do in the future?", "I hope to live and work in Australia and achieve my goals."]];
  var extra = [["Electrical Career", ["Electrical system", "Electrical equipment", "Power supply", "Voltage", "Safety rules", "Maintenance"]], ["Learning & Development", ["Self-study", "Continuous learning", "Improve skills", "Gain experience", "Career development"]], ["Future Goals", ["Live and work in Australia", "Achieve my goals", "Look forward to the future"]]];
  course.days = { words: words, sentences: sentences, topic: topic, questions: questions, extra: extra };
  window.henrySurvival21Lesson01 = { course: course, words: words, sentences: sentences, topic: topic, questions: questions, extra: extra };
  var styles = [".s21-wrap{font:600 16px/1.5 system-ui,Segoe UI,sans-serif;color:#12352a;background:linear-gradient(145deg,#fff,#f0fdf4);border:1px solid #00b14f;border-radius:20px;padding:16px;margin:12px 0;box-shadow:0 10px 24px rgba(0,177,79,.12)}", ".s21-wrap *{box-sizing:border-box}.s21-launch{width:100%;border:0;border-radius:16px;padding:15px 18px;background:linear-gradient(100deg,#00b14f,#059669);color:#fff;font-size:19px;font-weight:900;text-align:left;cursor:pointer;box-shadow:0 7px 18px rgba(0,177,79,.2)}", ".s21-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:12px 0}.s21-head h2{margin:0;font-size:22px;color:#065f46}.s21-status{font-size:14px;color:#047857}", ".s21-nav{display:grid;grid-template-columns:repeat(4,minmax(150px,1fr));gap:8px;overflow-x:auto;padding:2px 2px 10px}.s21-nav button{min-height:62px;border:1px solid #b7e4c7;border-radius:14px;background:#fff;color:#14532d;font-size:15px;font-weight:850;cursor:pointer}.s21-nav button[aria-selected=true]{border:2px solid #00b14f;background:#dcfce7;box-shadow:0 5px 14px rgba(0,177,79,.15)}", ".s21-panel h3{margin:12px 0 8px;font-size:20px;color:#065f46}.s21-panel p{margin:7px 0}.s21-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}.s21-card{min-width:0;padding:14px;border:1px solid #cdebd7;border-radius:15px;background:#fff;box-shadow:0 3px 10px rgba(15,23,42,.04)}", ".s21-card strong{font-size:18px}.s21-ipa{display:block;color:#64748b;font-size:15px;margin:3px 0}.s21-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.s21-wrap button.s21-action{border:1px solid #00b14f;border-radius:12px;padding:10px 13px;background:#f0fdf4;color:#065f46;font-size:15px;font-weight:800;cursor:pointer}.s21-wrap button.s21-record{border-color:#f59e0b;background:#fffbeb;color:#92400e}.s21-wrap button:disabled{opacity:.55;cursor:wait}", ".s21-line{padding:10px 12px;border-left:3px solid #00b14f;background:#fff;border-radius:8px;margin:8px 0}.s21-line em{display:block;color:#64748b;font-size:14px;font-style:normal}.s21-feedback{margin-top:10px;padding:12px;border:1px solid #f59e0b;border-radius:14px;background:#fffbeb;color:#713f12}.s21-feedback strong{display:block;margin-bottom:4px}.s21-complete{padding:14px;border-radius:14px;background:#dcfce7;color:#065f46;font-size:18px;font-weight:900}.s21-wrap audio{width:100%;margin-top:8px}.s21-small{font-size:14px;color:#475569}", "@media(max-width:600px){.s21-wrap{padding:12px}.s21-launch{font-size:17px}.s21-head h2{font-size:19px}.s21-grid{grid-template-columns:1fr}.s21-nav{grid-template-columns:repeat(4,minmax(138px,1fr))}}"].join("");
  var mountRoot, panel, statusNode, activeRecorder, activeButton, activeStream;
  function esc(value) { return String(value).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[ch]; }); }
  function fireError(message, error) {
    if (statusNode) statusNode.textContent = message;
    console.error("[SURVIVAL 21]", message, error || "");
  }
  async function archiveLesson() {
    if (!window.HenryVault || !window.HenryVault.set) throw new Error("HenryVault lessons store is unavailable.");
    await window.HenryVault.ready;
    var saved = await window.HenryVault.get("lessons", LESSON_KEY);
    await window.HenryVault.set("lessons", LESSON_KEY, Object.assign({}, saved || {}, course));
  }
  function day1() {
    return "<h3>DAY 1 — Từ Vựng Hạt Nhân · 5 Key Words</h3><div class=\"s21-grid\">" +
      words.map(function (w, i) {
        return "<article class=\"s21-card\"><strong>" + esc(w[0]) + "</strong><span class=\"s21-ipa\">" + esc(w[1]) + "</span><p>" + esc(w[2]) + "</p>" +
          actions("w" + i, w[0]) + "</article>";
      }).join("") + "</div>";
  }
  function day2() {
    return "<h3>DAY 2 — Mẫu Câu Xương Sống · 2 Key Sentences</h3><div class=\"s21-grid\">" +
      sentences.map(function (s, i) {
        return "<article class=\"s21-card\"><strong>Key Sentence " + (i + 1) + "</strong><p>" + esc(s) + "</p>" + actions("s" + i, s) + "</article>";
      }).join("") + "</div><article class=\"s21-card\"><h3>Cấu Trúc Nền Part 2</h3><p><b>work as a/an</b> + nghề nghiệp</p><p><b>enjoy + V-ing</b> + hoạt động yêu thích</p><p><b>because</b> + lý do</p><p><b>both ... and ...</b> + hai ý song song</p></article>";
  }
  function day3() {
    return "<h3>DAY 3 — Tổng Hợp Đầy Đủ Topic</h3><article class=\"s21-card\"><h3>Mục A · Lesson 1: Self Introduction (Tony)</h3>" +
      topic.map(function (line) { return "<div class=\"s21-line\">" + esc(line[0]) + "<em>" + esc(line[1]) + "</em></div>"; }).join("") +
      actions("topic", topic.map(function (line) { return line[0]; }).join(" "), "Thu Âm Thuyết Trình (Record)") +
      "</article><h3>Mục B · 3 Key Questions — Hỏi Đáp Có Mẫu</h3><div class=\"s21-grid\">" +
      questions.map(function (q, i) {
        return "<article class=\"s21-card\"><strong>" + esc(q[0]) + "</strong><div class=\"s21-actions\"><button class=\"s21-action\" data-sample=\"q" + i + "\">Xem câu trả lời mẫu</button><button class=\"s21-action\" data-say=\"" + esc(q[1]) + "\">Nghe mẫu 11Labs</button><button class=\"s21-action s21-record\" data-record=\"q" + i + "\" data-feedback=\"free\">Record Tự Do</button></div><p class=\"s21-answer\" data-answer=\"q" + i + "\" hidden>" + esc(q[1]) + "</p><div data-audio=\"q" + i + "\"></div><div data-feedback-box=\"q" + i + "\"></div></article>";
      }).join("") + "</div><div class=\"s21-status\" role=\"status\" aria-live=\"polite\"></div>";
  }
  function day0() {
    return "<h3>DAY 0 — Ngày Thứ 4: Chuyển Hóa Tự Nhiên</h3><article class=\"s21-card\"><strong>Khép sổ chu kỳ, không phải ngày nghỉ thụ động</strong><p>Day 0 là ngày để kiến thức của Day 1, Day 2 và Day 3 lắng xuống, kết nối với trải nghiệm riêng và dần trở thành phản xạ cá nhân. Hôm nay hãy xả áp lực: không cần hoàn hảo, chỉ cần nói điều mình thật sự nghĩ. Khi khép sổ nhẹ nhàng, bạn sẵn sàng đón Lesson tiếp theo.</p></article>" +
      "<h3>Part 4 · Mở Rộng & Kết Nối Tự Nhiên</h3><div class=\"s21-grid\">" +
      extra.map(function (group, i) {
        var text = group[1].join(". ") + ".";
        return "<article class=\"s21-card\"><strong>" + esc(group[0]) + "</strong><p>" + esc(group[1].join(" · ")) + "</p><button class=\"s21-action\" data-say=\"" + esc(text) + "\">Nghe Mẫu (11Labs)</button></article>";
      }).join("") + "</div><h3>Part 5 · Talk Yourself — 3 Things Learned & Need to Try More</h3><article class=\"s21-card\"><p>Nói tự do về 3 điều bạn đã học được và điều bạn muốn rèn thêm. Không cần câu trả lời đúng mẫu.</p><button class=\"s21-action s21-record\" data-record=\"day0-final\" data-feedback=\"final\">Record Tự Do</button><div data-audio=\"day0-final\"></div><div data-feedback-box=\"day0-final\"></div><div data-complete></div></article>";
  }
  function actions(id, text, recordText) {
    return "<div class=\"s21-actions\"><button class=\"s21-action\" data-say=\"" + esc(text) + "\">Nghe Mẫu (11Labs)</button><button class=\"s21-action s21-record\" data-record=\"" + id + "\">" + (recordText || "Thu Âm (Record)") + "</button></div><div data-audio=\"" + id + "\"></div>";
  }
  function buildPanel() {
    panel = document.createElement("section");
    panel.className = "s21-wrap";
    panel.hidden = true;
    panel.innerHTML = "<div class=\"s21-head\"><h2>SURVIVAL 21 · Chu Kỳ 1: Lesson 01 (Self Introduction — Tony)</h2><span class=\"s21-status\" aria-live=\"polite\">Golden-Sealed</span></div>" +
      "<div class=\"s21-nav\" role=\"tablist\" aria-label=\"Chu kỳ học 4 nhịp\">" +
      ["Day 1: Từ Vựng", "Day 2: Mẫu Câu", "Day 3: Tổng Hợp", "Day 0: Chuyển Hóa (Ngày 4)"].map(function (name, i) {
        return "<button role=\"tab\" aria-selected=\"" + (i === 0) + "\" data-step=\"" + i + "\">" + name + "</button>";
      }).join("") + "</div>" +
      [day1(), day2(), day3(), day0()].map(function (html, i) {
        return "<div class=\"s21-panel\" role=\"tabpanel\" data-panel=\"" + i + "\"" + (i ? " hidden" : "") + ">" + html + "</div>";
      }).join("");
    panel.addEventListener("click", onPanelClick);
    statusNode = panel.querySelector(".s21-status");
  }
  function installStyles(doc) {
    if (doc.getElementById("s21-lesson01-style")) return;
    var style = doc.createElement("style");
    style.id = "s21-lesson01-style";
    style.textContent = styles;
    doc.head.appendChild(style);
  }
  function activeDispatch() {
    try { var plan = JSON.parse(localStorage.getItem("henry_s21_active_dispatch") || "null"); return plan && plan.lessonId === "01" && plan.status === "active" && Number.isInteger(plan.startDay) && plan.startDay >= 0 && plan.startDay <= 3; }
    catch (error) { console.error("[SURVIVAL 21] Invalid saved dispatch.", error); return false; }
  }
  function mount() {
    var params = new URLSearchParams(location.search), frame = document.getElementById("moduleFrame"), commander = params.get("mode") === "commander" || document.body.classList.contains("commander-mode");
    var studentEntry = !commander && (params.get("s21_lesson") === "01" || activeDispatch());
    var src = frame && (frame.getAttribute("src") || "");
    var eligible = studentEntry || (!commander && frame && /henry-(flashcard-app|dictation-app)\.html/i.test(src));
    if (!eligible) { if (mountRoot) { mountRoot.remove(); mountRoot = null; panel = null; } return; }
    var root = studentEntry ? document.getElementById("content") : frame.parentElement;
    if (!root) return;
    installStyles(document);
    if (mountRoot && mountRoot.parentElement === root) { if (studentEntry && panel) { panel.hidden = false; mountRoot.querySelector(".s21-launch").hidden = true; } return; }
    if (mountRoot) mountRoot.remove();
    mountRoot = document.createElement("div");
    mountRoot.className = "s21-mount";
    var launch = document.createElement("button");
    launch.className = "s21-launch";
    launch.type = "button";
    launch.textContent = "▶ Demo Chu Kỳ 1: Lesson 01 (Tony)";
    launch.hidden = studentEntry;
    launch.setAttribute("aria-expanded", String(studentEntry));
    launch.addEventListener("click", function () {
      if (!panel) buildPanel();
      panel.hidden = !panel.hidden;
      launch.setAttribute("aria-expanded", String(!panel.hidden));
      if (!panel.hidden) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    mountRoot.appendChild(launch);
    root.insertBefore(mountRoot, studentEntry ? root.firstChild : frame);
    if (!panel) buildPanel();
    mountRoot.appendChild(panel);
    panel.hidden = !studentEntry;
  }
  async function speak(text, button) {
    button.disabled = true;
    try {
      var voice = "21m00Tcm4TlvDq8ikWAM";
      if (window.HenryVault && window.HenryVault.get) {
        voice = await window.HenryVault.get("session", "henry_11labs_active_voice_id") ||
          await window.HenryVault.get("session", "henry_elevenlabs_voice") || voice;
      }
      if (!window.henryFetchElevenLabsWithFallback) throw new Error("Henry ElevenLabs service is unavailable.");
      var result = await window.henryFetchElevenLabsWithFallback("", String(voice), {
        text: text,
        model_id: "eleven_flash_v2_5",
        voice_settings: { stability: 0.5, similarity_boost: 0.75 }
      });
      if (!result.response.ok) throw new Error("ElevenLabs audio request failed: " + result.response.status);
      var audio = new Audio(URL.createObjectURL(await result.response.blob()));
      audio.onended = function () { URL.revokeObjectURL(audio.src); };
      await audio.play();
      statusNode.textContent = "Đang phát mẫu 11Labs.";
    } catch (error) {
      fireError("Không phát được mẫu 11Labs. Kiểm tra cấu hình API/giọng đọc rồi thử lại.", error);
    } finally { button.disabled = false; }
  }
  async function persistRecording(id, blob) {
    var record = { blob: blob, mimeType: blob.type, recordedAt: new Date().toISOString(), lessonId: LESSON_KEY };
    if (window.HenryVault && window.HenryVault.set) {
      await window.HenryVault.set("recordings", LESSON_KEY + "-" + id + "-" + Date.now(), record);
    } else throw new Error("HenryVault recordings store is unavailable.");
    var target = panel.querySelector("[data-audio=\"" + id + "\"]");
    if (target) {
      target.textContent = "";
      var audio = document.createElement("audio");
      audio.controls = true;
      audio.src = URL.createObjectURL(blob);
      target.appendChild(audio);
    }
  }
  function feedback(id, final) {
    var box = panel.querySelector("[data-feedback-box=\"" + id + "\"]");
    if (!box) return;
    box.className = "s21-feedback";
    box.innerHTML = "<strong>Phản hồi tích cực 3 lớp chuẩn Krashen</strong>" +
      "<p>1. Speak is King — bạn đã chủ động cất tiếng nói, đó là bước tiến đáng ghi nhận.</p>" +
      "<p>2. Điểm sáng: bạn đã luyện những ý chính về công việc, học tập và mục tiêu cá nhân.</p>" +
      "<p>3. Gợi ý i+1: lần tới, nối thêm một chi tiết thật về trải nghiệm hoặc kế hoạch của bạn.</p>";
    if (final) completeCycle();
  }
  async function completeCycle() {
    var now = new Date().toISOString();
    var note = {
      id: LESSON_KEY + "-completion",
      title: "SURVIVAL 21 — Hoàn Thành Chu Kỳ 1: Lesson 01 (Tony)",
      body: "Golden-Sealed · Day 1 → Day 2 → Day 3 → Day 0 (Ngày thứ 4: Chuyển Hóa Tự Nhiên). Đã hoàn thành Talk Yourself và nhận phản hồi tích cực 3 lớp Krashen.",
      createdAt: now,
      updatedAt: now
    };
    try {
      if (!window.HenryVault || !window.HenryVault.set) throw new Error("HenryVault is unavailable.");
      await window.HenryVault.ready;
      var raw = localStorage.getItem("henry_personal_notes_list");
      var notes = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(notes)) throw new Error("HenryVault Note list is not an array.");
      notes = notes.filter(function (item) { return item && item.id !== note.id; });
      notes.unshift(note);
      notes = notes.slice(0, 200);
      localStorage.setItem("henry_personal_notes_list", JSON.stringify(notes));
      await Promise.all([
        window.HenryVault.set("notes", "henry_personal_notes_list", notes),
        window.HenryVault.set("session", LESSON_KEY + "-completion", { completedAt: now, status: "Golden-Sealed", build: BUILD }),
        window.HenryVault.set("session", "henry_student_myspace_survival21_cycle1", { lessonId: LESSON_KEY, completedAt: now, status: "complete" }),
        window.HenryVault.set("lessons", LESSON_KEY, Object.assign({}, course, { completedAt: now }))
      ]);
      var completeNode = panel.querySelector("[data-complete]");
      if (completeNode) completeNode.innerHTML = "<div class=\"s21-complete\">Hoàn Thành Chu Kỳ 1 — Sẵn Sàng Input Lesson 02</div>";
      statusNode.textContent = "Thành quả đã lưu vào HenryVault / Note.";
      document.dispatchEvent(new CustomEvent("henry:notes-updated", { detail: { id: note.id } }));
    } catch (error) { fireError("Không lưu được thành quả vào HenryVault / Note; hãy thử lại.", error); }
  }
  function onPanelClick(event) {
    var step = event.target.closest("[data-step]");
    if (step) {
      panel.querySelectorAll("[data-step]").forEach(function (item) { item.setAttribute("aria-selected", String(item === step)); });
      panel.querySelectorAll("[data-panel]").forEach(function (item) { item.hidden = item.dataset.panel !== step.dataset.step; });
      return;
    }
    var sample = event.target.closest("[data-sample]");
    if (sample) {
      var answer = panel.querySelector("[data-answer=\"" + sample.dataset.sample + "\"]");
      answer.hidden = !answer.hidden;
      sample.textContent = answer.hidden ? "Xem câu trả lời mẫu" : "Ẩn câu trả lời mẫu";
      return;
    }
    var sayButton = event.target.closest("[data-say]");
    if (sayButton) { speak(sayButton.dataset.say, sayButton); return; }
    var recordButton = event.target.closest("[data-record]");
    if (recordButton) toggleRecording(recordButton);
  }
  async function toggleRecording(button) {
    if (activeRecorder) {
      if (activeButton === button) activeRecorder.stop();
      else statusNode.textContent = "Hãy dừng bản thu đang chạy trước khi bắt đầu bản mới.";
      return;
    }
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
        throw new Error("Ghi âm cần trình duyệt hỗ trợ MediaRecorder và quyền microphone trên HTTPS.");
      }
      activeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      var chunks = [];
      activeRecorder = new MediaRecorder(activeStream);
      activeButton = button;
      button.textContent = "Dừng thu âm";
      statusNode.textContent = "Đang ghi âm — hãy nói tự nhiên.";
      activeRecorder.ondataavailable = function (event) { if (event.data.size) chunks.push(event.data); };
      activeRecorder.onerror = function (event) { fireError("Bản ghi gặp lỗi.", event.error); };
      activeRecorder.onstop = async function () {
        var blob = new Blob(chunks, { type: activeRecorder.mimeType || "audio/webm" });
        var id = button.dataset.record;
        if (button.dataset.feedback) feedback(id, button.dataset.feedback === "final");
        try {
          await persistRecording(id, blob);
          if (!button.dataset.feedback) statusNode.textContent = "Đã lưu bản thu; nghe lại ngay bên dưới.";
        } catch (error) { fireError("Không lưu được bản ghi vào HenryVault.", error); }
        activeStream.getTracks().forEach(function (track) { track.stop(); });
        activeRecorder = null;
        activeButton = null;
        activeStream = null;
        button.textContent = button.dataset.record === "topic" ? "Thu Âm Thuyết Trình (Record)" : button.dataset.feedback ? "Record Tự Do" : "Thu Âm (Record)";
      };
      activeRecorder.start();
    } catch (error) {
      if (activeStream) activeStream.getTracks().forEach(function (track) { track.stop(); });
      activeStream = null;
      activeRecorder = null;
      activeButton = null;
      fireError(error.message || "Không thể bắt đầu ghi âm.", error);
    }
  }
  function start() {
    if (window.HenryVault) archiveLesson().catch(function (error) { fireError("Không thể lưu Lesson 01 đã Golden-Sealed vào HenryVault.", error); });
    window.addEventListener("storage", function (event) { if (event.key === "henry_s21_active_dispatch") mount(); });
    new MutationObserver(mount).observe(document.body, { childList: true, subtree: true });
    mount();
  }
  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
