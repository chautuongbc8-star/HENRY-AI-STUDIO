(function () {
  "use strict";
  var BUILD_ID = "01.01.10a", MASTER_ID = "commander-master-dare-to-build";
  var MASTER_TITLE = "DARE TO BUILD. DARE TO LEAD. — Official Commander Master Voice";
  var savedLessons = [], snapshotError = "", activeFrame = null, panel = null;
  var busy = false, timer = 0, signature = "", audio = null, audioUrl = "", snapshotReady = captureLessons();
  async function captureLessons() {
    try {
      if (!window.HenryVault || !window.HenryVault.getAll) throw new Error("HenryVault unavailable");
      await window.HenryVault.ready;
      savedLessons = await window.HenryVault.getAll("lessons");
    } catch (error) { snapshotError = "Không thể sao lưu bài học HenryVault trước khi mở Speaking."; }
  }
  function valueOf(row) { return row && row.value && typeof row.value === "object" ? row.value : row; }
  function isCommander() { return document.body.classList.contains("commander-mode") && new URLSearchParams(location.search).get("mode") === "commander"; }
  function isSpeaking(frame) { return frame && /henry-dictation-app\.html/i.test(frame.getAttribute("src") || ""); }
  function status(text, error) {
    if (!panel) return;
    var node = panel.querySelector(".scm-status");
    node.textContent = text;
    node.classList.toggle("is-error", !!error);
  }
  function addStyles() {
    if (document.getElementById("scmStyles")) return;
    var css = document.createElement("style");
    css.id = "scmStyles";
    css.textContent = ".scm-card{box-sizing:border-box;margin:12px 0;padding:16px;border:1px solid #00b14f;border-radius:18px;background:linear-gradient(145deg,#fff,#f0fdf4);box-shadow:0 0 0 1px rgba(0,177,79,.08),0 8px 24px rgba(15,23,42,.08);color:#16352b}.scm-card *{box-sizing:border-box}.scm-card h2{margin:0;color:#14532d;font-size:clamp(17px,3vw,21px);line-height:1.3}.scm-seal{display:inline-block;margin:8px 0;padding:5px 9px;border:1px solid #f59e0b;border-radius:999px;background:#fffbeb;color:#92400e;font-size:11px;font-weight:800}.scm-note,.scm-status{color:#475569;font-size:12px;line-height:1.5}.scm-note{margin:7px 0 12px}.scm-status{min-height:20px;margin:10px 0 0;color:#166534}.scm-status.is-error{color:#b91c1c}.scm-script{margin:0 0 12px;padding:12px;border-left:3px solid #f59e0b;border-radius:8px;background:rgba(255,255,255,.82);font-size:14px;line-height:1.65;white-space:pre-wrap}.scm-actions{display:flex;flex-wrap:wrap;gap:8px}.scm-card button{min-height:40px;padding:8px 12px;border:1px solid #00b14f;border-radius:11px;background:#fff;color:#065f46;font-weight:750;cursor:pointer;touch-action:manipulation}.scm-actions button:first-child{border-color:#b7791f;background:linear-gradient(135deg,#fef3c7,#f59e0b);color:#422006}.scm-card h3{margin:18px 0 8px;color:#14532d;font-size:15px}.scm-list{display:grid;gap:8px}.scm-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border:1px solid #bbf7d0;border-radius:12px;background:rgba(255,255,255,.8)}.scm-copy{min-width:0}.scm-name{font-size:13px;font-weight:750;overflow-wrap:anywhere}.scm-detail{margin-top:3px;color:#64748b;font-size:11px;line-height:1.4}@media(max-width:520px){.scm-card{padding:13px;border-radius:14px}.scm-row{align-items:flex-start;flex-direction:column}.scm-row button{width:100%}}";
    document.head.appendChild(css);
  }
  function button(label, fn) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = label; b.addEventListener("click", fn);
    return b;
  }
  function makePanel(frame) {
    addStyles();
    var card = document.createElement("section");
    card.id = "speakingCommanderMaster"; card.className = "scm-card";
    card.setAttribute("aria-label", "Official Commander Speaking resources");
    card.innerHTML = '<h2></h2><div class="scm-seal">Golden-Sealed · Official Commander Master</div><p class="scm-note">Phát bằng giọng ElevenLabs đang cấu hình; đây là TTS runtime, không phải bản thu giọng định danh. Lần đầu cần mạng/API; audio được cache theo câu trong HenryVault để nghe lại nhanh.</p><p class="scm-script" aria-label="Official Commander script">Đang nạp nguyên văn kịch bản chính thức từ HenryVault…</p><div class="scm-actions"></div><p class="scm-status" role="status" aria-live="polite"></p><h3>Speaking lessons & audio in Digital Resource Vault</h3><div class="scm-list"></div>';
    card.querySelector("h2").textContent = MASTER_TITLE;
    card.querySelector(".scm-actions").append(
      button("▶ Nghe bằng 11Labs runtime", function () { playLesson(frame, true); }),
      button("● Thu âm đối chiếu", function () { recordLesson(frame); })
    );
    var banner = document.querySelector(".speaking-studio-banner"), shell = frame.closest(".module-shell");
    if (banner && banner.parentNode) banner.parentNode.insertBefore(card, banner);
    else if (shell && shell.parentNode) shell.parentNode.insertBefore(card, shell);
    return card;
  }
  async function registerMaster(frame) {
    await snapshotReady;
    if (snapshotError) throw new Error(snapshotError);
    if (!frame.contentWindow || frame.contentWindow.localStorage.getItem("v_clean_welcome_1") !== "1") return false;
    var rows = await HenryVault.getAll("lessons"), present = new Set(rows.map(function (row) { return String(row.key); }));
    for (var i = 0; i < savedLessons.length; i++) {
      var old = savedLessons[i];
      if (old && old.key != null && !present.has(String(old.key))) {
        await HenryVault.set("lessons", old.key, valueOf(old));
        present.add(String(old.key));
      }
    }
    var source = await HenryVault.get("lessons", "welcome-default");
    if (!source || !Array.isArray(source.sentences) || !source.sentences.length) return false;
    var master = await HenryVault.get("lessons", MASTER_ID);
    if (!master || !master.goldenSeal) await HenryVault.set("lessons", MASTER_ID, Object.assign({}, source, {
      id: MASTER_ID, title: MASTER_TITLE, protected: true,
      goldenSeal: "Golden-Sealed · Official Commander Master",
      voiceSource: "Configured ElevenLabs runtime; audio cached by the Speaking lesson player.",
      sourceLessonId: "welcome-default"
    }));
    return true;
  }
  function lessonText(item) {
    item = item || {};
    if (typeof item.content === "string" && item.content.trim()) return item.content.trim();
    if (Array.isArray(item.paragraphs) && item.paragraphs.length) return item.paragraphs.join("\n\n");
    return Array.isArray(item.sentences) ? item.sentences.join(" ") : "";
  }
  function audioBlob(item) {
    if (item instanceof Blob) return item;
    return item && (item.blob instanceof Blob ? item.blob : item.audioBlob instanceof Blob ? item.audioBlob : item.data instanceof Blob ? item.data : null);
  }
  function addRow(list, title, detail, action, fn) {
    var row = document.createElement("div"), copy = document.createElement("div");
    row.className = "scm-row"; copy.className = "scm-copy";
    var name = document.createElement("div"), info = document.createElement("div");
    name.className = "scm-name"; name.textContent = title;
    info.className = "scm-detail"; info.textContent = detail;
    copy.append(name, info); row.append(copy, button(action, fn)); list.appendChild(row);
  }
  async function renderResources(frame) {
    var lessons = await HenryVault.getAll("lessons"), sounds = await HenryVault.getAll("audio_vault");
    var master = await HenryVault.get("lessons", MASTER_ID);
    if (master) panel.querySelector(".scm-script").textContent = lessonText(master);
    var next = lessons.concat(sounds).map(function (row) {
      var v = valueOf(row) || {};
      return String(row && row.key || "") + "|" + String(row && row.updatedAt || "") + "|" + String(v.title || v.text || v.id || "");
    }).join(";");
    if (next === signature) return;
    signature = next;
    var list = panel.querySelector(".scm-list");
    while (list.firstChild) list.removeChild(list.firstChild);
    lessons.forEach(function (row) {
      var item = valueOf(row), key = String(row && row.key || item && item.id || ""), text = lessonText(item);
      if (!text || key === MASTER_ID || key === "welcome-default") return;
      addRow(list, String(item.title || key), text.slice(0, 170), "Nạp vào Speaking", function () {
        loadLesson(frame, String(item.title || key), text);
      });
    });
    sounds.forEach(function (row) {
      var item = valueOf(row), blob = audioBlob(item);
      if (!blob) return;
      addRow(list, String(item.title || item.voiceLabel || row.key || "11Labs audio"),
        String(item.text || item.voiceId || "Cached audio in HenryVault").slice(0, 170), "▶ Play cached audio", function () { playAudio(blob); });
    });
    status("Đã đồng bộ " + lessons.length + " bài học và " + sounds.length + " mục audio trong HenryVault.", false);
  }
  async function hasApiKey() {
    var key = "";
    try { key = String(localStorage.getItem("henry_elevenlabs_key") || localStorage.getItem("henry_elevenlabs_api_key") || localStorage.getItem("elevenlabs_api_key") || "").trim(); } catch (error) {}
    if (!key && HenryVault.get) key = String(await HenryVault.get("session", "henry_elevenlabs_key") || "").trim();
    return key.length >= 10;
  }
  function selectLesson(frame, official) {
    var doc = frame.contentDocument, select = doc && doc.getElementById("lessonSelect");
    if (!select || !select.options.length) throw new Error("Speaking lesson selector is not ready.");
    if (official) {
      select.value = select.options[0].value;
      select.dispatchEvent(new frame.contentWindow.Event("change", { bubbles: true }));
    }
    var scope = doc.getElementById("scopeBtn");
    if (scope && scope.getAttribute("aria-pressed") !== "true") scope.click();
  }
  async function playLesson(frame, official) {
    try {
      if (!await hasApiKey()) return status("Chưa có ElevenLabs API key. Hãy cấu hình 11Labs trong Speaking trước khi phát.", true);
      selectLesson(frame, official);
      var listen = frame.contentDocument.getElementById("listenBtn");
      if (!listen) throw new Error("Speaking audio player is not ready.");
      listen.click();
      status("Đang phát bằng voice ElevenLabs hiện cấu hình. Audio từng câu được app cache vào HenryVault.", false);
    } catch (error) { status(error.message || "Không thể phát bài Speaking.", true); }
  }
  function recordLesson(frame) {
    try {
      var record = frame.contentDocument.getElementById("recordBtn");
      if (!record) throw new Error("Speaking recorder is not ready."); var stopping = record.classList.contains("recording");
      if (!stopping) selectLesson(frame, true); record.click(); status(stopping ? "Đã dừng thu âm đối chiếu." : "Đã bắt đầu thu âm đối chiếu; bấm Thu âm trong Speaking lần nữa để dừng.", false);
    } catch (error) { status(error.message || "Không thể mở trình thu âm Speaking.", true); }
  }
  async function loadLesson(frame, title, text) {
    try {
      var doc = frame.contentDocument, add = doc.getElementById("addBtn");
      var titleInput = doc.getElementById("newLessonTitle"), bodyInput = doc.getElementById("newLessonText");
      var generate = doc.getElementById("generateBtn"), mode = doc.getElementById("speakingModeBtn");
      if (!add || !titleInput || !bodyInput || !generate) throw new Error("Speaking lesson editor is not ready.");
      add.click(); titleInput.value = title; bodyInput.value = text;
      if (mode && mode.getAttribute("aria-pressed") !== "true") mode.click();
      generate.click();
      var select = doc.getElementById("lessonSelect"), found = false;
      for (var i = 0; i < 50; i++) {
        await new Promise(function (resolve) { setTimeout(resolve, 100); });
        if (select.options[select.selectedIndex] && select.options[select.selectedIndex].textContent === title) { found = true; break; }
      }
      if (!found) throw new Error("Speaking lesson was not loaded from the Vault.");
      status("Đã nạp bài từ HenryVault. Dùng nút Nghe hoặc Thu âm trong Speaking để luyện.", false);
    } catch (error) { status(error.message || "Không thể nạp bài từ HenryVault.", true); }
  }
  function playAudio(blob) {
    try {
      if (audio) audio.pause();
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      audioUrl = URL.createObjectURL(blob); audio = new Audio(audioUrl);
      audio.onended = function () { URL.revokeObjectURL(audioUrl); audioUrl = ""; audio = null; };
      audio.onerror = function () { status("Không phát được audio cache trong HenryVault.", true); };
      audio.play().then(function () { status("Đang phát audio đã cache trong HenryVault.", false); })
        .catch(function (error) { status(error.message || "Audio cần thao tác phát lại.", true); });
    } catch (error) { status(error.message || "Không phát được audio cache trong HenryVault.", true); }
  }
  async function refresh(frame) {
    if (busy || !panel || frame !== activeFrame || !frame.isConnected) return;
    busy = true;
    try {
      if (await registerMaster(frame)) await renderResources(frame);
      else status(snapshotError || "Đang chờ bài chính thức được nạp vào HenryVault…", false);
    } catch (error) { status(error.message || "Không thể đồng bộ Digital Resource Vault.", true); }
    finally { busy = false; }
  }
  function mount(frame) {
    if (!isCommander() || !isSpeaking(frame)) return;
    var badge = document.getElementById("speakingStudioBuild");
    if (badge) badge.textContent = "ROYAL PLATINUM · Build " + BUILD_ID;
    if (activeFrame !== frame) {
      if (timer) clearInterval(timer);
      if (panel && panel.parentNode) panel.parentNode.removeChild(panel);
      activeFrame = frame; panel = makePanel(frame); signature = "";
      timer = setInterval(function () {
        if (!frame.isConnected) { clearInterval(timer); timer = 0; panel = null; activeFrame = null; return; }
        refresh(frame);
      }, 1200);
    }
    refresh(frame);
  }
  function scan() {
    if (!isCommander()) return;
    var frame = document.getElementById("moduleFrame");
    if (!isSpeaking(frame) || frame.__scmBound) return;
    frame.__scmBound = true;
    frame.addEventListener("load", function () { mount(frame); });
    if (frame.contentDocument && frame.contentDocument.readyState === "complete") mount(frame);
  }
  window.addEventListener("message", function (event) {
    if (event.data && event.data.type === "HENRY_AUDIO_VAULT_UPDATED" && activeFrame) refresh(activeFrame);
  });
  window.addEventListener("focus", function () { if (activeFrame) refresh(activeFrame); });
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  scan();
})();
