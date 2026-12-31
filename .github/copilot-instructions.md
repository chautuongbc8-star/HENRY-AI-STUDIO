# HENRY-AI-STUDIO — Quy tắc bắt buộc cho Copilot

Áp dụng cho mọi phiên Copilot Agent làm việc trong repository này. Khi yêu cầu mới xung đột với quy tắc, dừng và xin xác nhận thay vì tự ý mở rộng phạm vi.

## Tự động hiểu ý định tự nhiên — không cần nhớ từ khóa
- Tổng chỉ huy không cần nhớ từ khóa hay cú pháp cố định; diễn giải yêu cầu ngôn ngữ tự nhiên theo ý định và tự chọn một trong ba chế độ:
  1. **Hỏi tình hình/tiến độ** (ví dụ: “làm tiếp gì”, “đang ở đâu”, “kiểm tra”): đọc `PROJECT-HANDOFF.md`, báo cáo đúng 5 dòng gồm Build `main`, Build `/golden-seal/`, khu vực Khóa Vàng, việc tồn đọng, và bước tiếp theo hoặc trở ngại. Không suy đoán dữ liệu thiếu.
  2. **Chỉnh sửa/nâng cấp** (ví dụ: “sửa chỗ này”, “nâng cấp mục kia”): thực hiện trên `main` tại đúng tọa độ yêu cầu; giữ nguyên `/golden-seal/` phục vụ khách hàng.
  3. **Đã xong/duyệt** (ví dụ: “xong rồi”, “ok rồi”, “khóa lại gửi khách”): đồng bộ phần đã duyệt từ `main` sang `/golden-seal/`, tạo Git Tag mới, cập nhật `PROJECT-HANDOFF.md` và áp dụng lại Khóa Vàng. Chỉ phát hành phần đã duyệt; không mở khóa các khu vực bị niêm phong ngoài phạm vi được chỉ định.

## 1. Soi trước — sửa sau
- Không đọc toàn bộ `index.html` hoặc `03-CONG-CU-GIANG-DAY/Henry-Dictation-App.html`.
- Dùng `rg`/`Select-String` tìm selector, symbol hoặc chuỗi mục tiêu trước; chỉ xem khoảng 30–60 dòng liên quan.
- Không suy diễn handler hoặc selector chưa xác minh. Giữ nguyên thay đổi người dùng có sẵn.

## 2. Module độc lập
- Tính năng mới được tách thành tệp `.js` riêng dưới 350 dòng, tự đóng gói logic và CSS theo scope/module.
- Nhúng module bằng `<script src="...js?v=BuildID">`; tăng query version cùng Build để phá cache.
- Không mở rộng `index.html` thành nơi chứa thêm khối logic lớn; giữ giao diện lõi gọn.

## 3. Bump Build đồng bộ
- Mỗi cập nhật chuẩn bị đẩy Live phải dùng `Build DD.MM.HHx` theo ngày thực tế và ký tự revision phù hợp.
- Đồng bộ version tại nhãn Cổng Chào, Banner Speaking, Thiệp QR (`qr-partner-card.js`) và query `?v=...` của module.
- Baseline repository được chốt trong handoff hiện tại: `Build 29.12.21c` (29/12/2026); mỗi Order sau phải bump tiếp, không tái sử dụng version.

## 4. Bạch Kim Nguyên Bản
- Giữ bề mặt sáng `#ffffff` → `#f0fdf4`, viền Xanh Ngọc `#00b14f` và hiệu ứng hào quang nhẹ.
- Palette thương hiệu: Emerald `#00b14f`, Amber `#f97316`, Gold `#f59e0b`.
- Ưu tiên mobile-first, Progressive Disclosure và chỉ hiển thị nút cần thiết; không đổi giao diện đã chốt nếu chưa có Order.

## 5. QR và phân quyền
- QR/thiệp mời chia sẻ hoặc tải dưới dạng ảnh PNG nguyên bản; không gửi URL thô thay cho ảnh.
- QR Cổng Chào luôn trỏ tới `https://chautuongbc8-star.github.io/HENRY-AI-STUDIO/`.
- Giữ luồng Student tách biệt với Tổng hành dinh `?mode=commander`; không gắn query commander vào QR Student.

## 6. An toàn và kiểm tra trước khi push
- Không chạy server nền (`python -m http.server`), không chạy Playwright, không ghi đè HTML bằng PowerShell.
- Trước commit, chạy `node --check` cho các `.js` đã đổi và từng script JavaScript trích xuất từ HTML liên quan; xử lý mọi lỗi cú pháp.
- Kiểm tra diff, stage đúng các tệp thuộc Order, rồi chỉ push `origin main` khi validation đạt.
- Không commit credentials, secrets, file build tạm hoặc thay đổi ngoài phạm vi.

## 7. ĐÓNG DẤU KHÓA VÀNG CỔNG STUDENT (GOLDEN SEAL LOCK — Build 30.12.12b)
- Toàn bộ giao diện Cổng `STUDENT` đã được ĐÓNG DẤU KHÓA VÀNG, bao gồm Cổng Check-in `STUDENT` có trường lớp học, Header đồng bộ tên lớp, Ngăn kéo `Note` Thần Thánh chuẩn Bạch Kim Đế Gia, không gian `MY SPACE` đã giải tỏa trắng `MY COLOR`, và module `student-mystore-tabs.js` với hai mục `HANDMADE` và `DIGITAL` phản hồi 0ms.
- Cấm tuyệt đối tự ý chỉnh sửa, tái cấu trúc hoặc thêm bớt bất kỳ chi tiết nào trong các khu vực `STUDENT` đã khóa vàng nếu không có lệnh chỉ định trực tiếp từng vị trí cụ thể từ Tổng chỉ huy.

## 4. QUY TRÌNH THỰC THI 6 BƯỚC TOÀN NĂNG (SOP v3.0 - BẮT BUỘC)
- **Bước 1 — Soi tọa độ (Read-Only Audit):** Chỉ tìm chuỗi mục tiêu (`grep`/`search`) và báo cáo số dòng + tên ID/Class/Hàm (0 sửa đổi mã nguồn, cấm đọc toàn bộ `index.html`).
- **Bước 2 — Chốt kiến trúc tách module (`< 350 dòng`):** Mọi tính năng/giao diện mới cho Tổng hành dinh phải tách thành module độc lập `< 350 dòng`, chỉ nhúng 1 dòng gọi vào `index.html`.
- **Bước 3 — Thực thi 1 file & kiểm lỗi:** Sửa đúng 1 file mục tiêu, trích xuất các thẻ `<script>` chạy `node -c` kiểm tra 0 lỗi cú pháp (cấm chạy server nền `python -m http.server`, cấm chạy Playwright).
- **Bước 4 — Kiểm định đa mặt trận (`Mobile-first -> PC` với `?v=BuildID`):** Kiểm tra song song Cổng Student (còn nguyên dấu khóa vàng) và khu vực mới sửa trên PC.
- **Bước 5 — Cập nhật nhật ký:** Ghi nhận mốc Build mới vào `PROJECT-HANDOFF.md` và `git push origin main`.
- **Bước 6 — Dự phòng hoàn tác (1-Click Rollback):** Mỗi Order gắn 1 `git commit` độc lập để sẵn sàng `git revert` trong 5 giây.
