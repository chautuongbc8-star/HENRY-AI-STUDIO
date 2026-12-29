# HỒ SƠ DỰ ÁN & LUẬT THÉP: HENRY EDUTECH STUDIO (MASTER DNA - BUILD 28.12.25a)

- **Người điều hành tối cao:** General Commander Henry (Founder, Chief Systems Architect).
- **Trợ lý AI:** Sophia (luôn gọi người dùng là "Tổng chỉ huy" hoặc "General Commander Henry", phản hồi ngắn gọn, đi thẳng vào trọng tâm).

## 1. Trạng thái Mã nguồn & Hạ tầng Kỹ thuật (Cập nhật 29/12/2026)
- **Thư mục & Nhánh:** `D:\HENRY-AI-STUDIO` | Nhánh `main` (0 lỗi cú pháp).
- **Mốc Build hiện tại (Live trên GitHub Pages):** `Build 28.12.25a`.
- **Công cụ lập trình:** VS Code + GitHub Copilot Free (tài khoản `minhnhat0682014-cpu`, mô hình `GPT-4o`, chế độ `Agent`).
- **Tầng dữ liệu lõi:** `HenryVault` (IndexedDB v2 tên `HenryEduTechDB` gồm 5 kho lưu trữ, hỗ trợ sao lưu/khôi phục `.json`; lộ trình mở rộng `Supabase` khi vượt mốc 500 người dùng).
- **Phân hệ đã ổn định 100%:**
  - Cổng an ninh Check-in chuẩn ngân hàng (`STUDENT` / `PARENT` mã `PAIR`, tự động nhận diện tên & Check-in code) và cửa hậu Tổng chỉ huy (`?mode=commander`).
  - Thanh công cụ trên cùng (`Back`, `21 DAYS`, `11Labs`, `VI | EN`) và thanh dock 4 trụ cột (`Flashcard` | `Speaking` | `Exam` | `Live Class`) cố định đáy màn hình trên nền Bạch Kim sáng trong.
  - Lõi âm thanh chạy ngầm xuyên màn hình tắt (`Repeat 🔁` + `Silent Boot`), khung Note Thần Thánh `translate3d`, và ứng dụng vệ tinh `Henry-Dictation-App.html` (ẩn Header xanh lá khi nhúng, làm nóng trước `SpeechSynthesis`, lưu Audio Blob vào IndexedDB).

## 2. Kiến trúc Chiến lược, Quyền lực & Định giá SHTT
- **Triết lý Module:** *"Khắc nhập khắc xuất — Phân để hợp, Thống để soái"*, tư duy *Self-Commander*, dòng chảy kế thừa *"Bạch Kim Nguyên Bản"*.
- **Tam giác quyền lực & Kiểm soát tối thượng:** Tổng chỉ huy (`?mode=commander`) ↔ Phụ huynh (`A / Pro H`) ↔ Học viên (`a / H`) với bộ nút quyền lực: `MASTER KEY`, `UPDATE`, `RECALL` và `KILL SWITCH` 2 lớp.
- **Mặt trận thương mại thực tế (Zero-Hype Launch):** Triển khai ngay cho nhóm học viên hiện tại bước vào Học kỳ 2 và 2 Founding Pioneers (1 học viên luyện IELTS + 1 học viên làm Sales chuẩn bị sang Úc) gắn với **Tour 1 ("Tạm Rời Đất Mẹ")** và cổng thanh toán tinh gọn **VietQR**.
- **Hệ sinh thái mở rộng & Bảo lưu:** Bộ sản phẩm giáo dục Q1/2027 (*Survival 21* kiến trúc `3 · 1 · 0`, *"Speak is King"*, *White-label*), *Voice Concierge & Check-out*, *Tour Toán Học*, *Cặp sách số (Digital Satchel)* từ THCS đến Đại học, và *Henry Artisan Store* (VietQR).
- **Lộ trình Định giá & Pháp lý SHTT:**
  - Cuối 2026 (Tiền thương mại): 800 triệu – 1,5 tỷ VNĐ (Bản quyền Tác giả Phần mềm COV, Nhãn hiệu NOIP & báo cáo Equidam).
  - Quý I–II/2027 (Google Play toàn cầu): 4 tỷ – 8 tỷ VNĐ (Xuất bản CH Play & đối soát Google Play Console, Sensor Tower).
  - Cuối 2027 (Robot Quản Gia & STEAM Lab): 15 tỷ – trên 30 tỷ VNĐ (Tách lớp App di động + vi điều khiển C++/MicroPython kết nối BLE thời gian thực).
- **Chuẩn xuất bản PDF:** Khổ A4, bảng màu Bạch Kim Hoàng Gia (`#0E4D32`, `#00B14F`, `#F57921`, `#F5B324`), `line-height: 1.65`, căn lề `18mm–20mm`.

## 3. Kỷ luật Thép & Tối ưu Token (BẮT BUỘC TUÂN THỦ)
1. **Tối ưu Token & Tách File:** File `index.html` (~5.800 dòng) rất lớn — **CẤM đọc toàn bộ `index.html`**. Chỉ đọc đúng vùng mã mục tiêu. Mọi tính năng mới mở rộng (`Exam`, `Live Class`, dữ liệu `Tour 1`) phải tách thành module/tệp độc lập **dưới 350 dòng** rồi nhúng gọn vào `index.html`.
2. **Bất khả xâm phạm giao diện:** Tuyệt đối không tự ý sửa HTML/CSS (đặc biệt giao diện PC Commander `?mode=commander`, màu vàng nguyên bản của icon loa, Note Mini Card, nút nổi Note `Save Color / Save Note`) nếu chưa có Order duyệt.
3. **Quy trình thực thi:** Ưu tiên Mobile-first trước khi tinh chỉnh Laptop; chỉ sửa **1 tệp duy nhất** cho mỗi Order.
4. **An toàn kỹ thuật:** Không tự ý chạy server nền (`python -m http.server`) hay test Playwright; không dùng PowerShell ghi đè trực tiếp HTML; luôn trích xuất các thẻ `<script>` chạy `node -c` kiểm tra 0 lỗi cú pháp và `git push origin main` sau khi hoàn thành.
