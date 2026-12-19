# MEMORY.md — BẢN ĐỒ TỌA ĐỘ & KỶ LUẬT VẬN HÀNH OPENCLAW

## 1. Quy Tắc Thép Bất Di Bất Dịch (Zero Blindness)
1. **Đọc tận mắt trước khi sửa:** Chỉ đọc đúng 10–30 dòng mã liên quan, tuyệt đối không đọc toàn bộ tệp 6.000 dòng và cấm đoán mò.
2. **Một tệp — Một việc — Một lệnh:** Mỗi phiên chỉ chạm đúng **1 tệp UTF-8 duy nhất**, luôn mở phiên mới (`Start New Task`).
3. **Module tách rời (< 400 dòng/tệp):** Mọi tính năng mới (`Exam` mốc 80%, `Live Class` *Day 0* & *Join Class*, `Tour Toán Học`, giao diện `A ↔ a`, 3 nút `Update / Recall / Hủy`) phải viết ở tệp độc lập dưới 400 dòng, không nhồi thêm vào `index.html`.
4. **Mobile-first trước Laptop:** Kiểm chứng giao diện điện thoại trước, đồng thời bảo toàn tuyệt đối bản `Commander` trên PC (`?mode=commander`).
5. **Cấm ghi đè thô bạo & cấm chạy thử nghiệm tốn lượt:** Không dùng PowerShell ghi đè thô lên HTML, không chạy Playwright, và kiểm tra `0` lỗi JS trước khi `git push` lên `main`.

## 2. Bản Đồ Tệp & Tọa Độ Hiện Hành (`D:\HENRY-AI-STUDIO`)
- `SOUL.md`: Luật tối cao, triết lý `Self-Commander` và tam giác quyền lực.
- `MEMORY.md`: Bản đồ tọa độ tệp & kỷ luật thực thi.
- `index.html`: Cổng vào chính, bản `Commander` (`?mode=commander`), `HenryVault` (IndexedDB v2), `Welcome Gate`, khung vàng `Flashcard`, nút `Note` nổi, và thanh 5 tab (`Flashcard`, `Speaking`, `Exam`, `Live Class`, `My Space`).
  - *Điểm mở khóa tiếp theo:* Đọc 12 dòng quanh nút `Preview Student View` để nối công tắc mở thẳng **Thẻ Vào Nhà → 5 tab** trên điện thoại.
- `Henry-Dictation-App.html`: Trạm luyện nói `Speaking` (nhúng trong `iframe`, màn `WELCOME` + `+ ADD`).

## 3. MỐC CHỐT 19/12 (commit 346ad8f)

- **`commit 346ad8f`** đã khôi phục nguyên vẹn `Commander` trên `main`.
- **Đặc tả chuẩn module độc lập `Henry-Dictation-App.html`:**
  - Bản **Student** bỏ hẳn phần Dictation bên dưới.
  - Nút **`+ ADD`** đồng điệu 100% với màn `WELCOME`.
  - Tầng 2 có **`Save` & `Delete`** trên 1 dòng.
  - Sau khi **`Save`** hiện chọn: đọc từng câu / từng đoạn / cả bài.
  - Hiệu ứng **đọc đến đâu đổi màu chữ đến đó**.
  - Nút **Lùi / Tiến** kẹp 2 bên `Speaking`.
  - Thu âm **`🎙️ Record`** lưu `Audio Blob` vào `HenryVault`.
  - Bản **`?mode=commander`** giữ nguyên phần Dictation.

## 4. LỘ TRÌNH 4 CHẶNG TỪ 20/12

| Chặng | Khoảng thời gian | Mục tiêu cốt lõi |
|------|-----------------|------------------|
| **1** | 20–22/12 | Hoàn thiện module độc lập `Henry-Dictation-App.html` (Student + Commander), tích hợp `HenryVault` Audio Blob, sao lưu `.backup.html`, `node --check` 0 lỗi. |
| **2** | 23–25/12 | Nốt thẻ `Exam` 80%, `Live Class` (Day 0 & Join Class), `My Space` Self-Commander sinh tồn/mưu sinh. |
| **3** | 26–28/12 | Triển khai chuyển đổi **3-mặt-1-lời**: `Parent (A/Pro H) ↔ Student (a/H) ↔ Self-Commander` qua `My Space`, 3 nút quyền `Update / Recall / Hủy`. |
| **4** | 29–31/12 | Mở rộng nền tảng: **White-label Q1/2027**, **Tour Toán Học**, **VietQR**, **Digital Satchel**, chuẩn UTF-8, song ngữ `VI | EN`. |