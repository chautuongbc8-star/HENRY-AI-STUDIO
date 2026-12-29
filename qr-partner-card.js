(function () {
  "use strict";
  const studentUrl = window.location.origin + window.location.pathname + "?role=student&gate=checkin";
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

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    setTimeout(function () { modal.remove(); modal = null; }, 260);
  }

  function createRoyalCard() {
    var card = document.createElement("canvas");
    card.width = 600; card.height = 760;
    var ctx = card.getContext("2d");
    var gradient = ctx.createLinearGradient(0, 0, 600, 760);
    gradient.addColorStop(0, "#ffffff"); gradient.addColorStop(1, "#f0fdf4");
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, 600, 760);
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 10; ctx.strokeRect(12, 12, 576, 736);
    ctx.strokeStyle = "#00b14f"; ctx.lineWidth = 3; ctx.strokeRect(24, 24, 552, 712);
    ctx.fillStyle = "#065f46"; ctx.textAlign = "center"; ctx.font = "900 32px Arial";
    ctx.fillText("DARE TO BUILD.", 300, 82);
    ctx.fillText("DARE TO LEAD.", 300, 120);
    ctx.font = "800 15px Arial"; ctx.fillStyle = "#047857";
    ctx.fillText("HENRY EDUTECH STUDIO · ROYAL PLATINUM", 300, 158);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(135, 190, 330, 330);
    ctx.strokeStyle = "#86efac"; ctx.lineWidth = 3; ctx.strokeRect(135, 190, 330, 330);
    if (qrImage && qrImage.complete && qrImage.naturalWidth) ctx.drawImage(qrImage, 150, 205, 300, 300);
    else if (canvas) ctx.drawImage(canvas, 150, 205, 300, 300);
    ctx.fillStyle = "#065f46"; ctx.font = "800 17px Arial";
    ctx.fillText("Scan to Enter Student Sanctuary · Build 29.12.17b", 300, 582);
    ctx.fillStyle = "#065f46"; ctx.font = "900 13px Arial";
    ctx.fillText("HENRY EDUTECH · ROYAL PLATINUM", 300, 690);
    return card;
  }

  function royalCardBlob() {
    return new Promise(function (resolve, reject) {
      createRoyalCard().toBlob(function (blob) { blob ? resolve(blob) : reject(new Error("PNG export failed")); }, "image/png");
    });
  }

  function downloadBlob(blob) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "Henry-EduTech-Royal-Platinum-QR.png";
    a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  async function share() {
    try {
      var blob = await royalCardBlob();
      var file = new File([blob], "Henry-EduTech-Royal-Platinum-QR.png", { type: "image/png" });
      var shareData = { files: [file], title: "HENRY EDUTECH STUDIO" };
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        try { await navigator.share(shareData); } catch (error) { if (error.name !== "AbortError") statusText.textContent = "Không thể chia sẻ Thiệp Ảnh QR."; }
      } else {
        downloadBlob(blob); statusText.textContent = "Đã xuất Thiệp Ảnh QR Hoàng Gia!";
      }
    } catch (error) { statusText.textContent = "Không thể xuất Thiệp Ảnh QR."; }
  }

  async function download() {
    try { downloadBlob(await royalCardBlob()); } catch (error) { statusText.textContent = "Không thể tải Thiệp Ảnh QR."; }
  }

  window.openHenryPartnerQR = function () {
    injectStyles();
    if (modal) return;
    modal = document.createElement("div");
    modal.className = "henry-qr-overlay";
    modal.innerHTML = '<div class="henry-qr-card" role="dialog" aria-modal="true" aria-label="HENRY EDUTECH Partner QR"><button type="button" class="henry-qr-close" aria-label="Đóng">✕</button><h2 class="henry-qr-title">DARE TO BUILD. DARE TO LEAD.</h2><p class="henry-qr-sub">HENRY EDUTECH STUDIO · ROYAL PLATINUM · Build 29.12.17b</p><div class="henry-qr-frame"><img alt="HENRY EDUTECH Partner QR" width="240" height="240"></div><div class="henry-qr-actions"><button type="button" data-share>Chia sẻ Nguyên Bản<br>Ảnh Thiệp QR</button><button type="button" data-download>Tải Thiệp QR<br>Download</button><button type="button" data-close>Đóng / Close</button></div><p class="henry-qr-status" role="status"></p></div>';
    document.body.appendChild(modal);
    qrImage = modal.querySelector("img"); qrImage.crossOrigin = "anonymous"; qrImage.src = qrApi;
    qrImage.addEventListener("error", drawFallback, { once: true });
    statusText = modal.querySelector(".henry-qr-status");
    modal.querySelector(".henry-qr-close").addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    modal.querySelector("[data-share]").addEventListener("click", share);
    modal.querySelector("[data-download]").addEventListener("click", download);
    modal.querySelector("[data-close]").addEventListener("click", closeModal);
    requestAnimationFrame(function () { modal.classList.add("is-open"); });
  };
})();
