# HENRY EDUTECH | STUDIO WORKSPACE — HỒ SƠ KẾ THỪA DỰ ÁN (PROJECT HANDOFF)
*Cập nhật gần nhất: 13/12/2026 | Kho lưu trữ: `D:\HENRY-AI-STUDIO` (`chautuongbc8-star.github.io/HENRY-AI-STUDIO/`)*

## 1. TRIẾT LÝ & QUY CHUẨN BẤT BIẾN (NON-NEGOTIABLE STANDARDS)
- **Hệ màu chủ đạo (`Emerald Luxury Edition`):**
  - Xanh ngọc lục bảo đậm (Brand Header & Sidebar): `#064e3b`
  - Xanh ngọc lục bảo chính (Primary Action & Active Accent): `#059669` (Hover: `#047857`, Accent sáng: `#10b981`, Nền nhấn nhạt: `#ecfdf5`)
  - Nền không gian làm việc (Workspace Canvas): Trắng ngọc trai `#f4f7fb` kết hợp thẻ nội dung trắng tinh khôi `#ffffff` (viền mảnh `#e2e8f0`, bo góc `16px–20px`, đổ bóng mềm).
- **Nhận diện thương hiệu:** Giữ nguyên logo gốc `EDU TECH` (mũ cử nhân kết hợp chữ E) + tiêu đề `HENRY EDUTECH | Studio Workspace`.
- **Đồng bộ cùng tông (`Unified Brand-Tone Sync`):** Logo `EDU TECH` luôn cùng tông với Theme giao diện (biến `--logo-fill` = `--brand-bright`/`--brand-main` của theme) — **Hệ Nội Bộ (`Internal Cohort`, Theme Cam Nóng `#f97316`/`#ea580c`)** dùng logo **Cam Nóng `#f97316`** đồng điệu Header/giao diện Cam Nóng; **Hệ Đối Ngoại/Vãng Lai (`External/Public`, Theme Xanh Ngọc Bích `#064e3b`/`#059669`)** dùng logo **Xanh Ngọc Bích `#059669`** đồng điệu Header/giao diện Xanh Ngọc Bích. Cơ chế tự đổi logo cùng tông theo `Theme Override` trong bảng `Customize` (`henryThemeForState()` → `data-theme` + `?theme=`/`henry_ui_theme`): chọn Cam Nóng → logo Cam Nóng `#f97316`; chọn Xanh Ngọc Bích → logo Xanh Ngọc Bích `#059669`. Mặc định `:root` = Emerald → logo `#059669`. Áp dụng tại `index.html` + `Henry-Flashcard-App.html`, `Henry-Dictation-App.html`, `Henry-Kahoot-Arena.html`, `Henry-Live-Class.html`, `Henry-Steam-Lab.html`.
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
- [x] **Declutter Flashcard:** thẻ lật + thanh Streak/XP + thử thách 60 giây (đáp án đúng chỉ +15 XP, không cộng dồn cuối giờ), mặt sau thẻ có Record câu ví dụ / ✓ Mastered / ⚑ Review; panel legacy ẩn nhưng giữ nguyên admin/TTS/Record/nộp bài.
- [x] **Dictation 2-in-1 (trạm Nghe + Tự điển tức thì):** ẩn panel ⚙️/export/footer (giữ DOM/JS), nạp `data-vocab.js`; double-click/chạm 2 lần vào từ ở đáp án/gợi ý/full-script/kết quả → popover IPA + POS + nghĩa VI + câu ví dụ + nghe audio + thêm Flashcard. Giữ nguyên TTS ElevenLabs + chunking, Record coach A/B, chấm điểm, hint, show-answer, bài tự nhập localStorage.
- [x] **Exam Commander vs Student (`?mode=` + khóa `henry_exam_mode`):** Commander giữ soạn đề/blueprint/trộn mã/in A4/xuất Word + hộp xem bài nộp `henry_submissions_db`; Student: chờ đề → **Start Exam** → countdown theo loại đề → làm bài tương tác (MCQ + viết) → **Submit & Send** (tự nộp khi hết giờ, ghi `henry_submissions_db` + postMessage về shell).
- [x] **Live Class Commander vs Student (`?mode=` + khóa `henry_live_mode`):** Commander giữ 4 link Meet, chuyển phiên 50′, cảnh báo 10′, recorder, breakout; Student chỉ còn đèn LIVE + countdown đồng bộ qua `storage` (`henry_live_class_sessions_v1`) + nút **Kết Nối Phòng Học Ngay** (`openMeetTab`).
- [x] **Shell `index.html`:** `openModule` tự gắn `&mode=commander|student` cho Exam & Live Class theo trạng thái bespoke (Commander thật → commander, preview/khách → student).
- [x] **Đồng bộ cùng tông Logo ↔ Theme (`Unified Brand-Tone Sync`):** cố định biến `--logo-fill` cùng tông tại shell + 5 module (Flashcard, Dictation, Kahoot, Live-Class, STEAM-Lab) — Theme Cam Nóng (Internal) → logo Cam Nóng `#f97316`; Theme Xanh Ngọc Bích (External) → logo Xanh Ngọc Bích `#059669`; tự đổi logo cùng tông khi Admin đổi `Theme Override` trong `Customize`, giữ nguyên `--brand-*` và quy chuẩn `VI | EN`.

## 4. LỘ TRÌNH TIẾP THEO (NEXT MILESTONES)
1. **Bảo mật nâng cao & Cổng Đặt Thêm Order tại chỗ:** Mã hóa tham số link (`?token=...`), băm mật khẩu `SHA-256`, cổng chặn mở trần file con, đổi mã PIN kèm khôi phục khẩn cấp, sao lưu `.JSON` 1-chạm, và nút `+ Mở Rộng Học Phần` cho khách xem trước & order thêm Unit/module.
2. **Khép kín luồng Input → Output & Báo cáo Tiến độ:** Đồng bộ 12 Unit Tiếng Anh 8 + nhận xét nộp bài kèm sticker cho `Dictation` và xuất Phiếu Báo Cáo Tiến Độ tại `Student & Personalization`.
3. **Recap & Xuất bản Series Video Hành Trình Dự Án:** Tổng hợp tư liệu từ khi khởi tạo, các lần tái thiết kiến trúc cho đến bản vận hành hoàn chỉnh để demo cộng đồng.
4. **Đồng bộ countdown Live Class đa thiết bị:** hiện đồng bộ qua `localStorage` (cùng máy/tab); nâng cấp lên đồng bộ đa máy qua cloud khi có hạ tầng.
5. **Flashcard legacy cleanup:** sau khi ổn định, gỡ hẳn panel legacy + các hàm phụ thuộc (`autoPronTip`/`autoGrammar`/`syllablesOf`) khi không còn dùng.

## 5. QUY CHUẨN KHUNG VÀNG HỌC VIÊN (STUDENT GOLDEN FRAME — LOCKED)
- **Trạng thái chính thức:** `index.html` và `03-CONG-CU-GIANG-DAY/Henry-Flashcard-App.html` là **STUDENT GOLDEN FRAME (KHUNG CHUẨN HỌC VIÊN — ĐÃ KHÓA BỐ CỤC)**. Mốc an toàn: Git tag `v1.0-flashcard-golden-frame` trên nhánh `main`.
- **Nguyên tắc bất biến 1 — Khóa bố cục:** Tuyệt đối không phá vỡ bố cục, khoảng cách, thanh điều hướng đáy 4 cột đều nhau (`Flashcard`, `Dictation`, `Exam`, `Live Class`) và cấu trúc đã khóa của `Henry-Flashcard-App.html` & `index.html` trong mọi phiên làm việc sau; chỉ thay đổi nội dung/dữ liệu bài học bên trong khung, không tự ý viết lại CSS/layout.
- **Nguyên tắc bất biến 2 — Đổi tone linh hoạt, giữ Bộ Ba Sắc Màu:** Hỗ trợ đổi linh hoạt 2 tone màu chủ đạo từ Tổng Hành Dinh (`Cam Nóng #f97316` cho Nội bộ / `Xanh Ngọc Bích #059669` cho Đối ngoại) trong khi vẫn giữ nguyên Bộ Ba Sắc Màu Thương Hiệu (`Cam #f97316` · `Vàng #f59e0b` · `Xanh Ngọc Bích #00b14f`) cho cụm 3 nút hành động cuối bài.
- **Nguyên tắc bất biến 3 — Kế thừa cho các tab tiếp theo:** Các tab tiếp theo (`Dictation`, `Exam`, `Live Class`) khi tinh chỉnh phải kế thừa đúng tỷ lệ khung hình, mật độ thoáng đãng và chuẩn ngôn ngữ 1 chiều `VI | EN` của Khung Vàng này.
