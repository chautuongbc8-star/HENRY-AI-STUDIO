# HENRY EDUTECH | STUDIO WORKSPACE — HỒ SƠ KẾ THỪA DỰ ÁN (PROJECT HANDOFF)
*Cập nhật gần nhất: 13/12/2026 | Kho lưu trữ: `D:\HENRY-AI-STUDIO` (`chautuongbc8-star.github.io/HENRY-AI-STUDIO/`)*

## 1. TRIẾT LÝ & QUY CHUẨN BẤT BIẾN (NON-NEGOTIABLE STANDARDS)
- **Hệ màu chủ đạo (`Emerald Luxury Edition`):**
  - Xanh ngọc lục bảo đậm (Brand Header & Sidebar): `#064e3b`
  - Xanh ngọc lục bảo chính (Primary Action & Active Accent): `#059669` (Hover: `#047857`, Accent sáng: `#10b981`, Nền nhấn nhạt: `#ecfdf5`)
  - Nền không gian làm việc (Workspace Canvas): Trắng ngọc trai `#f4f7fb` kết hợp thẻ nội dung trắng tinh khôi `#ffffff` (viền mảnh `#e2e8f0`, bo góc `16px–20px`, đổ bóng mềm).
- **Nhận diện thương hiệu:** Giữ nguyên logo gốc `EDU TECH` (mũ cử nhân kết hợp chữ E) + tiêu đề `HENRY EDUTECH | Studio Workspace`.
- **Quy chuẩn ngôn ngữ (`Strict Single-Language Toggle`):** Nút `VI | EN` chuyển đổi độc lập 100% sang Tiếng Việt HOẶC Tiếng Anh trên toàn giao diện; **TUYỆT ĐỐI KHÔNG** hiển thị ghép song ngữ gạch chéo (`VI / EN`) trên cùng một nhãn và không để chú thích ngoặc đơn thừa.
- **Quy tắc thực thi cho Cline/Copilot:** Không chạy Playwright test tự động; luôn chỉnh sửa có chọn lọc đúng tệp mục tiêu, giữ bố cục tinh gọn tối ưu cho cả di động (Android/iOS) lẫn máy tính, và đẩy thẳng lên nhánh `main`.

## 2. KIẾN TRÚC HỆ SINH THÁI & CÁC TỆP CỐT LÕI
- `index.html`: Cổng Tổng Hành Dinh (`Commander` — khóa bảo mật bằng `PIN: 8888`), Cổng Chào & Mở Khóa 1-Chạm cho 2 phân khúc (**Cá nhân**: `Student A0–A1`, `Student A2–B1`, `Student B2–C1` vs. **Doanh nghiệp & Đối tác**: `School Partner`, `Investor Showcase`), Dải chuyển học phần đã order cố định dưới đáy di động (`#client-mobile-dock`), và Trung tâm Triệu hồi (`Commander-only Recall Hub`).
- `03-CONG-CU-GIANG-DAY/Henry-Flashcard-App.html` & `02-KHO-HOC-LIEU/data-flashcard.js`: Trạm Input 12 Unit Tiếng Anh 8, khóa Unit theo gói order & duyệt mở khóa nối tiếp tại chỗ (`PIN: 8888`), thu âm đối chiếu giọng nói A/B, sóng âm dẫn chữ đồng bộ tốc độ (`0.65x–1.2x`), và nộp bài về kho trung tâm.
- `03-CONG-CU-GIANG-DAY/Henry-Dictation-App.html`: Trạm Output nghe – chép chính tả tối ưu không gian di động (ẩn ô API key mặc định), sóng âm dẫn chữ trọn câu, `Show answer` từng câu hiện tại, và chấm điểm nộp bài.
- `03-CONG-CU-GIANG-DAY/Henry-Steam-Lab.html`: Phòng thí nghiệm tiếng Anh STEAM & nhà thông minh (`Tuya`, `Google Home`, `Home Assistant`) kèm chứng nhận.
- `03-CONG-CU-GIANG-DAY/Henry-Live-Class.html`: Trạm điều phối lớp học trực tuyến nối chuỗi phòng họp & đếm ngược 50 phút.
- `03-CONG-CU-GIANG-DAY/Henry-Kahoot-Arena.html`: Đấu trường Edutainment tương tác tốc độ.

## 3. CÁC HẠNG MỤC ĐÃ HOÀN THÀNH (ĐẾN 13/12/2026)
- [x] Chuyển đổi toàn bộ giao diện từ cổng ngoài vào nội thất bên trong sang chuẩn **Emerald Luxury Edition**.
- [x] Phân tách 2 kịch bản trải nghiệm **Cá nhân** và **Doanh nghiệp / Đối tác**; ẩn toàn bộ công cụ Admin và nút phản hồi khỏi màn hình khách hàng.
- [x] Khóa chặt dải nút Order trước khi nhập mật khẩu; cố định `#client-mobile-dock` ở đáy màn hình di động sau khi mở khóa và kéo tràn chiều cao `iframe` bài học.
- [x] Chặn truy cập trái phép vào Tổng Hành Dinh bằng `Commander PIN: 8888`.
- [x] Cấp quyền micro xuyên khung `iframe`, nâng cấp nhận dạng giọng nói đa phương án kèm phân tích sóng âm dự phòng, và đồng bộ sóng âm dẫn chữ theo tốc độ (`0.65x–1.2x`).
- [x] Tinh gọn thanh công cụ đầu trang `Dictation` trên di động và giới hạn `Show answer` chỉ hiện đáp án câu hiện tại.

## 4. LỘ TRÌNH TIẾP THEO (NEXT MILESTONES)
1. **Bảo mật nâng cao & Cổng Đặt Thêm Order tại chỗ:** Mã hóa tham số link (`?token=...`), băm mật khẩu `SHA-256`, cổng chặn mở trần file con, đổi mã PIN kèm khôi phục khẩn cấp, sao lưu `.JSON` 1-chạm, và nút `+ Mở Rộng Học Phần` cho khách xem trước & order thêm Unit/module.
2. **Khép kín luồng Input → Output & Báo cáo Tiến độ:** Đồng bộ 12 Unit Tiếng Anh 8 + nhận xét nộp bài kèm sticker cho `Dictation` và xuất Phiếu Báo Cáo Tiến Độ tại `Student & Personalization`.
3. **Recap & Xuất bản Series Video Hành Trình Dự Án:** Tổng hợp tư liệu từ khi khởi tạo, các lần tái thiết kiến trúc cho đến bản vận hành hoàn chỉnh để demo cộng đồng.