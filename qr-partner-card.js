(function () {
  "use strict";
  const studentUrl = window.location.origin + window.location.pathname + "?role=student";
  var qrApi = "https://api.qrserver.com/v1/create-qr-code/?size=240x240&color=065f46&bgcolor=ffffff&data=" + encodeURIComponent(studentUrl);
  var modal, qrImage, canvas, statusText;

  function injectStyles() {
    if (document.getElementById("henryPartnerQRStyles")) return;
    var style = document.createElement("style");
    style.id = "henryPartnerQRStyles";
    style.textContent = ".henry-qr-overlay{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;padding:20px;background:rgba(6,78,59,.72);backdrop-filter:blur(5px);opacity:0;transition:opacity .25s ease}.henry-qr-overlay.is-open{opacity:1}.henry-qr-card{position:relative;width:min(390px,calc(100vw - 40px));padding:24px;border:2px solid #00b14f;border-radius:24px;background:linear-gradient(160deg,#ffffff 0%,#f0fdf4 55%,#fffbeb 100%);box-shadow:0 24px 60px rgba(4,120,87,.38),inset 0 1px 0 #ffffff;transform:translateY(18px) scale(.96);transition:transform .42s cubic-bezier(.16,1,.3,1)}.henry-qr-overlay.is-open .henry-qr-card{transform:none}.henry-qr-close{position:absolute;top:12px;right:12px;width:36px;height:36px;border:1.5px solid #fde047;border-radius:12px;background:linear-gradient(180deg,#ffffff,#f8fafc);color:#065f46;font-size:21px;font-weight:900;box-shadow:0 3px 8px rgba(4,120,87,.22),inset 0 1px 0 #ffffff;cursor:pointer}.henry-qr-title{text-align:center;margin:8px 24px 5px;color:#065f46;font-size:17px;font-weight:900;letter-spacing:.04em}.henry-qr-sub{text-align:center;margin:0 0 18px;color:#047857;font-size:10px;font-weight:800;letter-spacing:.08em}.henry-qr-frame{display:grid;place-items:center;width:252px;height:252px;margin:auto;padding:5px;border:1.5px solid #86efac;border-radius:18px;background:#fff;box-shadow:0 8px 20px rgba(4,120,87,.18)}.henry-qr-frame img,.henry-qr-frame canvas{display:block;width:240px;height:240px;border-radius:12px}.henry-qr-actions{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:18px}.henry-qr-actions button{min-height:47px;padding:8px 5px;border:1.5px solid #fde047;border-radius:13px;background:linear-gradient(180deg,#ffffff 0%,#f8fafc 100%);color:#065f46;font-size:10px;font-weight:900;box-shadow:0 4px 10px rgba(4,120,87,.22),inset 0 1px 0 #ffffff;cursor:pointer}.henry-qr-actions button:active{transform:translateY(2px) scale(.98)}.henry-qr-status{min-height:16px;margin:10px 0 0;text-align:center;color:#047857;font-size:11px;font-weight:800}";
    document.head.appendChild(style);
  }

  function drawFallback() {
    canvas = document.createElement("canvas");
    canvas.width = 240; canvas.height = 240;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, 240, 240);
    ctx.fillStyle = "#065f46";
    var seed = 0;
    for (var i = 0; i < studentUrl.length; i++) seed = (seed * 31 + studentUrl.charCodeAt(i)) >>> 0;
    for (var y = 0; y < 30; y++) for (var x = 0; x < 30; x++) {
      var n = (seed + x * 17 + y * 31 + x * y * 3) % 100;
      if (n < 43) ctx.fillRect(x * 8, y * 8, 8, 8);
    }
    [[0,0],[216,0],[0,216]].forEach(function (p) {
      ctx.fillRect(p[0], p[1], 24, 24); ctx.fillStyle = "#ffffff"; ctx.fillRect(p[0]+6,p[1]+6,12,12);
      ctx.fillStyle="#065f46"; ctx.fillRect(p[0]+10,p[1]+10,4,4);
    });
    qrImage.replaceWith(canvas);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    return Promise.resolve();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    setTimeout(function () { modal.remove(); modal = null; }, 260);
  }

  function share() {
    var data = { title: "HENRY EDUTECH STUDIO", text: "DARE TO BUILD. DARE TO LEAD. — Không gian giáo dục thông minh Bạch Kim Nguyên Bản", url: studentUrl };
    if (navigator.share) navigator.share(data).catch(function () {});
    else copyText(studentUrl).then(function () { statusText.textContent = "Đã sao chép đường dẫn!"; });
  }

  function download() {
    fetch(qrApi).then(function (r) { if (!r.ok) throw new Error("QR fetch failed"); return r.blob(); })
      .then(function (blob) { var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="henry-partner-qr.png"; a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);},1000); })
      .catch(function () { var a=document.createElement("a"); a.href=canvas ? canvas.toDataURL("image/png") : qrImage.src; a.download="henry-partner-qr.png"; a.click(); });
  }

  function copyLink(button) {
    copyText(studentUrl).then(function () {
      var old = button.textContent; button.textContent = "Đã chép ✓";
      setTimeout(function () { button.textContent = old; }, 2000);
    });
  }

  window.openHenryPartnerQR = function () {
    injectStyles();
    if (modal) return;
    modal = document.createElement("div");
    modal.className = "henry-qr-overlay";
    modal.innerHTML = '<div class="henry-qr-card" role="dialog" aria-modal="true" aria-label="HENRY EDUTECH Partner QR"><button type="button" class="henry-qr-close" aria-label="Đóng">✕</button><h2 class="henry-qr-title">DARE TO BUILD. DARE TO LEAD.</h2><p class="henry-qr-sub">HENRY EDUTECH STUDIO · ROYAL PLATINUM · Build 29.12.15c</p><div class="henry-qr-frame"><img alt="HENRY EDUTECH Partner QR" width="240" height="240"></div><div class="henry-qr-actions"><button type="button" data-share>Chia sẻ ngay<br>Share</button><button type="button" data-download>Tải QR<br>Download</button><button type="button" data-copy>Copy Link</button></div><p class="henry-qr-status" role="status"></p></div>';
    document.body.appendChild(modal);
    qrImage = modal.querySelector("img"); qrImage.src = qrApi;
    qrImage.addEventListener("error", drawFallback, { once: true });
    statusText = modal.querySelector(".henry-qr-status");
    modal.querySelector(".henry-qr-close").addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    modal.querySelector("[data-share]").addEventListener("click", share);
    modal.querySelector("[data-download]").addEventListener("click", download);
    modal.querySelector("[data-copy]").addEventListener("click", function (e) { copyLink(e.currentTarget); });
    requestAnimationFrame(function () { modal.classList.add("is-open"); });
  };
})();
