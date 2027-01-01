(function () {
  "use strict";
  var BUILD = "01.01.08b", BASE_URL = "https://chautuongbc8-star.github.io/HENRY-AI-STUDIO/";
  var SIZE = 57, DATA_WORDS = 274, BLOCKS = [68, 68, 69, 69], canvas, status, preview;

  function styles() {
    if (document.getElementById("henryBespokeQrStyles")) return;
    var style = document.createElement("style");
    style.id = "henryBespokeQrStyles";
    style.textContent = "#henryBespokeQrMeta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;flex:1 1 100%;padding:12px;border:1px solid #00b14f;border-radius:14px;background:linear-gradient(135deg,#fff,#f0fdf4);box-shadow:0 6px 18px rgba(0,177,79,.12)}#henryBespokeQrMeta label{display:grid;gap:5px;color:#065f46;font-size:11px;font-weight:850}#henryBespokeQrMeta input,#henryBespokeQrMeta select{box-sizing:border-box;width:100%;min-width:0;height:38px;padding:0 9px;border:1px solid #86efac;border-radius:9px;background:#fff;color:#064e3b;font:700 12px Arial,sans-serif}#henryBespokeQrPreview{display:grid;justify-items:center;gap:9px;flex:1 1 100%;padding:12px;border:1px solid #f5b324;border-radius:14px;background:#fff}#henryBespokeQrPreview[hidden]{display:none}#henryBespokeQrPreview img{display:block;width:min(100%,360px);height:auto;border-radius:8px}#henryBespokeQrPreview div{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}#henryBespokeQrPreview button{min-height:38px;padding:0 13px;border:1px solid #00b14f;border-radius:999px;background:#f0fdf4;color:#065f46;font-weight:850;cursor:pointer}#henryBespokeQrStatus{flex:1 1 100%;margin:0;color:#065f46;font-size:12px;font-weight:750}#henryBespokeQrStatus[data-error=true]{color:#b91c1c}.bespoke-panel-actions .bespoke-share-row{display:none!important}@media(max-width:680px){#henryBespokeQrMeta{grid-template-columns:1fr}}";
    document.head.appendChild(style);
  }

  function gf(a, b) {
    var p = 0;
    while (b) { if (b & 1) p ^= a; a <<= 1; if (a & 256) a ^= 0x11d; b >>>= 1; }
    return p;
  }
  function bits(out, value, count) { for (var i = count - 1; i >= 0; i--) out.push((value >>> i) & 1); }
  function generator(n) {
    var p = [1], root = 1;
    for (var i = 0; i < n; i++) {
      var next = new Array(p.length + 1).fill(0);
      for (var j = 0; j < p.length; j++) { next[j] ^= p[j]; next[j + 1] ^= gf(p[j], root); }
      p = next; root = gf(root, 2);
    }
    return p;
  }
  function remainder(data, gen) {
    var out = data.concat(new Array(gen.length - 1).fill(0));
    for (var i = 0; i < data.length; i++) if (out[i]) {
      for (var j = 0; j < gen.length; j++) out[i + j] ^= gf(gen[j], out[i]);
    }
    return out.slice(data.length);
  }
  function format(m) {
    var d = 8, r = d << 10;
    for (var i = 14; i >= 10; i--) if ((r >>> i) & 1) r ^= 0x537 << (i - 10);
    var f = ((d << 10) | r) ^ 0x5412, b = function (n) { return (f >>> n) & 1; };
    for (i = 0; i <= 5; i++) m[i][8] = b(i);
    m[7][8] = b(6); m[8][8] = b(7); m[8][7] = b(8);
    for (i = 9; i < 15; i++) m[8][14 - i] = b(i);
    for (i = 0; i < 8; i++) m[8][SIZE - 1 - i] = b(i);
    for (i = 8; i < 15; i++) m[SIZE - 15 + i][8] = b(i);
    m[SIZE - 8][8] = 1;
  }
  function version(m) {
    var r = 10 << 12;
    for (var i = 17; i >= 12; i--) if ((r >>> i) & 1) r ^= 0x1f25 << (i - 12);
    var v = (10 << 12) | r;
    for (i = 0; i < 18; i++) { var x = SIZE - 11 + i % 3, y = Math.floor(i / 3), bit = (v >>> i) & 1; m[y][x] = bit; m[x][y] = bit; }
  }

  function encode(text) {
    var bytes = Array.from(new TextEncoder().encode(text)), stream = [];
    if (bytes.length > 271) throw new Error("Nội dung quá dài để tạo mã QR. Hãy rút gọn tên hoặc mã kích hoạt.");
    bits(stream, 4, 4); bits(stream, bytes.length, 16);
    bytes.forEach(function (b) { bits(stream, b, 8); });
    bits(stream, 0, Math.min(4, DATA_WORDS * 8 - stream.length));
    while (stream.length % 8) stream.push(0);
    var data = [];
    for (var i = 0; i < stream.length; i += 8) {
      var value = 0; for (var k = 0; k < 8; k++) value = (value << 1) | stream[i + k]; data.push(value);
    }
    for (i = 0; data.length < DATA_WORDS; i++) data.push(i % 2 ? 0x11 : 0xec);
    var gen = generator(18), groups = [], offset = 0;
    BLOCKS.forEach(function (length) { var d = data.slice(offset, offset + length); offset += length; groups.push({ d: d, e: remainder(d, gen) }); });
    var codewords = [];
    for (i = 0; i < 69; i++) groups.forEach(function (g) { if (i < g.d.length) codewords.push(g.d[i]); });
    for (i = 0; i < 18; i++) groups.forEach(function (g) { codewords.push(g.e[i]); });

    var m = Array.from({ length: SIZE }, function () { return new Array(SIZE).fill(null); });
    function finder(y0, x0) {
      for (var dy = -1; dy <= 7; dy++) for (var dx = -1; dx <= 7; dx++) {
        var y = y0 + dy, x = x0 + dx;
        if (y >= 0 && x >= 0 && y < SIZE && x < SIZE) m[y][x] = dy >= 0 && dy <= 6 && dx >= 0 && dx <= 6 &&
          (dy === 0 || dy === 6 || dx === 0 || dx === 6 || (dy >= 2 && dy <= 4 && dx >= 2 && dx <= 4)) ? 1 : 0;
      }
    }
    finder(0, 0); finder(0, SIZE - 7); finder(SIZE - 7, 0);
    for (i = 8; i < SIZE - 8; i++) { if (m[6][i] === null) m[6][i] = i % 2 ? 0 : 1; if (m[i][6] === null) m[i][6] = i % 2 ? 0 : 1; }
    [6, 28, 50].forEach(function (cy) { [6, 28, 50].forEach(function (cx) {
      if ((cx === 6 && cy === 6) || (cx === 6 && cy === 50) || (cx === 50 && cy === 6)) return;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) m[cy + dy][cx + dx] = Math.max(Math.abs(dx), Math.abs(dy)) === 2 || (!dx && !dy) ? 1 : 0;
    }); });
    format(m); version(m);
    var index = 0, up = true;
    for (var right = SIZE - 1; right > 0; right -= 2) {
      if (right === 6) right--;
      for (var step = 0; step < SIZE; step++) {
        var row = up ? SIZE - 1 - step : step;
        for (var side = 0; side < 2; side++) {
          var col = right - side;
          if (m[row][col] !== null) continue;
          var bit = 0;
          if (index < codewords.length * 8) { bit = (codewords[index >>> 3] >>> (7 - (index % 8))) & 1; index++; }
          m[row][col] = (row + col) % 2 === 0 ? bit ^ 1 : bit;
        }
      }
      up = !up;
    }
    return m;
  }

  function expiryDate(days) {
    if (days === "life") return "9999-12-31";
    var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + Number(days));
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }
  function drawPass(url, name, code, expiry) {
    var m = encode(url), c = document.createElement("canvas"); c.width = 760; c.height = 980;
    var x = c.getContext("2d"); x.fillStyle = "#FFFFFF"; x.fillRect(0, 0, 760, 980);
    x.strokeStyle = "#F5B324"; x.lineWidth = 8; x.strokeRect(14, 14, 732, 952);
    x.fillStyle = "#00B14F"; x.fillRect(20, 20, 720, 142);
    x.fillStyle = "#fff"; x.beginPath(); x.arc(88, 91, 39, 0, Math.PI * 2); x.fill();
    x.fillStyle = "#00B14F"; x.font = "900 35px Arial"; x.textAlign = "center"; x.fillText("HE", 88, 103);
    x.textAlign = "left"; x.fillStyle = "#fff"; x.font = "900 27px Arial"; x.fillText("HENRY EDUTECH", 148, 83);
    x.font = "800 19px Arial"; x.fillText("VIP ACCESS PASS", 148, 115);
    var scale = 5, quiet = 4, originX = Math.floor((760 - (SIZE + 8) * scale) / 2), originY = 194;
    x.fillStyle = "#fff"; x.fillRect(originX, originY, (SIZE + 8) * scale, (SIZE + 8) * scale); x.fillStyle = "#064E3B";
    for (var y = 0; y < SIZE; y++) for (var col = 0; col < SIZE; col++) if (m[y][col]) x.fillRect(originX + (col + quiet) * scale, originY + (y + quiet) * scale, scale, scale);
    x.textAlign = "center"; x.fillStyle = "#064E3B"; x.font = "800 22px Arial"; x.fillText(name, 380, 566, 650);
    x.font = "700 18px Arial"; x.fillText("CHECK-IN CODE", 380, 616);
    x.font = "900 32px Arial"; x.fillText(code, 380, 660);
    x.font = "700 18px Arial"; x.fillText("Valid until: " + expiry.split("-").reverse().join("/"), 380, 715);
    x.fillStyle = "#047857"; x.font = "800 15px Arial"; x.fillText("Build " + BUILD, 380, 770);
    x.font = "700 13px Arial"; x.fillText("Scan to open the HENRY EDUTECH Check-in page", 380, 817);
    return c;
  }
  function show(message, error) { status.textContent = message; status.dataset.error = error ? "true" : "false"; }
  function createPass() {
    var name = document.getElementById("henryBespokeQrName").value.trim();
    var code = document.getElementById("henryBespokeQrCode").value.trim();
    if (name.length < 2 || !code) { show("Vui lòng nhập Tên Học viên / Đội nhóm và Mã kích hoạt đã được cấp.", true); return; }
    var exp = expiryDate(document.getElementById("henryBespokeQrExpiry").value), url = new URL(BASE_URL);
    url.searchParams.set("role", "student"); url.searchParams.set("student", name); url.searchParams.set("code", code); url.searchParams.set("exp", exp);
    try {
      canvas = drawPass(url.toString(), name, code, exp);
      preview.querySelector("img").src = canvas.toDataURL("image/png"); preview.hidden = false;
      show("Thiệp QR đã sẵn sàng. Mã chỉ được điền sẵn; Check-in vẫn xác thực theo mã hệ thống đã cấp.", false);
      downloadPass();
    } catch (error) { canvas = null; preview.hidden = true; show(error.message || "Không thể tạo Thiệp QR.", true); }
  }
  function downloadPass() {
    if (!canvas) return;
    try {
      var a = document.createElement("a"); a.href = canvas.toDataURL("image/png"); a.download = "Henry-EduTech-VIP-Access-Pass.png"; a.click();
    } catch (error) { show("Không thể xuất ảnh PNG.", true); }
  }
  async function copyPass() {
    if (!canvas) return;
    if (!navigator.clipboard || !navigator.clipboard.write || typeof ClipboardItem === "undefined") { show("Trình duyệt không hỗ trợ sao chép ảnh. Hãy tải PNG rồi đính kèm để chia sẻ.", true); return; }
    try {
      var blob = await new Promise(function (resolve, reject) { canvas.toBlob(function (value) { value ? resolve(value) : reject(new Error("PNG export failed")); }, "image/png"); });
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); show("Đã sao chép ảnh Thiệp QR vào Clipboard.", false);
    } catch (error) { show("Không thể sao chép ảnh QR. Hãy tải PNG rồi đính kèm để chia sẻ.", true); }
  }
  function fillCheckin(params) {
    var name = params.get("student"), code = params.get("code"), exp = params.get("exp");
    if (!name && !code && !exp) return false;
    var nameInput = document.getElementById("orderUnlockName"), codeInput = document.getElementById("orderUnlockCode");
    if (!nameInput || !codeInput) return false;
    if (name) { nameInput.value = name.slice(0, 80); nameInput.dispatchEvent(new Event("input", { bubbles: true })); nameInput.dispatchEvent(new Event("change", { bubbles: true })); }
    if (code) { codeInput.value = code.slice(0, 40); codeInput.dispatchEvent(new Event("input", { bubbles: true })); codeInput.dispatchEvent(new Event("change", { bubbles: true })); }
    var msg = document.getElementById("orderUnlockMsg"), today = new Date();
    var todayIso = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
    var validExp = /^\d{4}-\d{2}-\d{2}$/.test(exp || "");
    if (validExp) validExp = !isNaN(Date.parse(exp + "T00:00:00Z")) && new Date(exp + "T00:00:00Z").toISOString().slice(0, 10) === exp;
    if (exp && msg && (!validExp || exp < todayIso)) msg.textContent = "Gói trải nghiệm/học tập đã hết hạn — Vui lòng liên hệ HENRY EDUTECH để gia hạn";
    return true;
  }
  function autofill() {
    var params = new URLSearchParams(location.search);
    if (!params.has("student") && !params.has("code") && !params.has("exp")) return;
    if (fillCheckin(params)) return;
    var observer = new MutationObserver(function () { if (fillCheckin(params)) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
  }
  function mount() {
    var actions = document.querySelector(".bespoke-panel-actions"), row = actions && actions.querySelector(".bespoke-actions-row");
    if (!actions || !row) return;
    styles();
    var shareBox = actions.querySelector(".bespoke-share-box"); if (shareBox) shareBox.hidden = true;
    var meta = document.createElement("div"); meta.id = "henryBespokeQrMeta";
    meta.innerHTML = '<label>Tên Học viên / Đội nhóm<input id="henryBespokeQrName" type="text" maxlength="80" autocomplete="off" placeholder="VD: GIA MINH · SIM ENGLISH 08"></label><label>Mã kích hoạt đã cấp<input id="henryBespokeQrCode" type="text" maxlength="40" autocomplete="off" placeholder="Nhập mã đã được Admin cấp"></label><label>Thời hạn hiệu lực gói<select id="henryBespokeQrExpiry"><option value="7">7 ngày (Trải nghiệm)</option><option value="30" selected>30 ngày (1 Tháng)</option><option value="90">90 ngày (1 Quý)</option><option value="365">365 ngày (1 Năm)</option><option value="life">Trọn đời</option></select></label>';
    preview = document.createElement("div"); preview.id = "henryBespokeQrPreview"; preview.hidden = true;
    preview.innerHTML = '<img alt="Bản xem trước Thiệp QR HENRY EDUTECH"><div><button type="button" data-qr-download>Tải ảnh Thiệp QR (.PNG)</button><button type="button" data-qr-copy>Sao chép ảnh QR</button></div>';
    status = document.createElement("p"); status.id = "henryBespokeQrStatus"; status.setAttribute("role", "status"); status.setAttribute("aria-live", "polite");
    actions.insertBefore(meta, row); actions.insertBefore(preview, row); actions.insertBefore(status, row);
    preview.querySelector("[data-qr-download]").addEventListener("click", downloadPass);
    preview.querySelector("[data-qr-copy]").addEventListener("click", copyPass);
    ["bespokeGenerate", "bespokeCopyShare"].forEach(function (id) {
      var button = document.getElementById(id); if (!button) return;
      button.title = "Tạo và tải Thiệp QR; Check-in vẫn xác thực theo mã đã cấp";
      button.innerHTML = '<span class="lang-vi">Tạo &amp; Tải Thiệp QR</span><span class="lang-en">Create &amp; Download QR Pass</span>';
      button.addEventListener("click", function (event) { event.preventDefault(); event.stopImmediatePropagation(); createPass(); }, true);
    });
    autofill();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
