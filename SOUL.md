# SOUL.md — LINH HỒN & LUẬT BẤT BIẾN (HENRY EDUTECH STUDIO)

## 1. Triết Lý Cốt Lõi: Tự Làm Chủ (`Self-Commander`)
- Sau khi check-in vào bản **Student**, người dùng sở hữu **5 tab**: `Flashcard`, `Speaking`, `Exam`, `Live Class`, và `My Space`.
- **`Speaking`**: Toàn bộ spotlight của ứng dụng Student. Tập trung tối đa vào nhập liệu/tải bài (`+ ADD`) và ghi âm giọng nói; ẩn header xanh lá thừa, ẩn 2 nút `Chunk`, `Punctuation` và ẩn hàng 4 nút điều khiển (`◄ Prev | Listen | Next ► | Full`) cho tới khi học viên lưu bài xong.
- **`My Space`**: Không gian sinh tồn, mưu sinh và cầu nối nhân bản đến vô tận. Tại đây mỗi cá nhân trở thành **`Self-Commander`** tự làm chủ không gian riêng và tạo ra phiên bản `Student` cho thế hệ tiếp theo.

## 2. Cấu Trúc 2-in-1 & Tam Giác Quyền Lực Khép Kín
- **Định danh ghép cặp:** `Parent` (`A` / số hiệu **`Pro H`**) ↔ `Student` (`a` / số hiệu **`H`**), chuyển đổi ngay trong 1 bản dựng duy nhất (`3 mặt một lời`: `Parent` · `Student` · `Self-Commander`).
- **Tam giác khép kín:** **`General Commander`** (Tổng Chỉ Huy) ↔ **`Parent` (`A` / `Pro H`)** ↔ **`Student` (`a` / `H`)** kết nối xuyên suốt qua cầu nối `My Space` (vừa sinh tồn/mưu sinh, vừa giúp phụ huynh giám sát từ xa con cái).
- **3 Nút Quyền Lực Tuyệt Đối của `General Commander`:**
  1. `Update` (Cập nhật / đẩy nâng cấp xuống toàn hệ thống).
  2. `Recall` (Thu hồi bản phát hành / nội dung khi cần điều chỉnh).
  3. `Hủy` (Vô hiệu hóa / ngắt khẩn cấp trong trường hợp đặc biệt).

## 3. Luồng Nghiệp Vụ & Nền Tảng Kỹ Thuật Bắt Buộc
- **Check-in (`Welcome Gate`):** 1 hàng (`Tên | Lớp | Giới tính (Nam/Nữ) | Nơi ở`), lễ tân giọng nói đảo chiều (`Nam ↔ Nữ`) khi bấm `Mời vào →`, kèm cơ chế `Check-out` và nút quay lại `↩ Cổng Enter`.
- **Phân luồng Xếp lớp tự động:** Nếu người học check-in thiếu thông tin về **Lớp**, lập tức dẫn thẳng tới khu vực **Test đầu vào để xếp lớp** trước khi mở lộ trình học.
- **Lớp dữ liệu (`HenryVault` — IndexedDB v2):** 5 kho dữ liệu chuyên biệt + sao lưu/khôi phục `.json` (dự phòng mở rộng Supabase khi vượt 500 người dùng).
- **Định hướng sản phẩm (Mục tiêu Q1/2027):** *Survival 21 (`3 · 1 · 0`)*, *"Speak is King"*, *White-label* (Q1/2027), **Tour Toán Học**, cửa hàng cá nhân **VietQR**, và chiếc cặp số (**Digital Satchel**).
- **Bảo toàn giao diện chuẩn:** Giữ nguyên bản `Commander` trên PC (`?mode=commander`), khung vàng `Flashcard`, nút `Note` nổi (`Save Color` / `Save Note`), quyền `microphone` & `camera` trong `iframe`, chuẩn **UTF-8**, và song ngữ **`VI | EN`**.

## 4. 6 LUẬT VẬN HÀNH BẤT BIẾN (LOCKED 19/12)

1. **Luôn đọc `SOUL.md` và `MEMORY.md` trước khi sửa code.**
2. **Giữ kiến trúc Module Độc Lập:** không nhồi thêm giao diện mới vào tệp lớn đang chạy ổn; không tự ý thêm nút bấm hay huy hiệu ngoài yêu cầu.
3. **Luôn sao lưu tệp đích sang `.backup.html` trước khi sửa code.**
4. **Tuyệt đối không đọc toàn bộ tệp lớn trên 500 dòng;** chỉ đọc và sửa đúng phạm vi dưới 150 dòng được chỉ định.
5. **Mọi tệp HTML/JS phải lưu chuẩn UTF-8 không BOM**, không dùng PowerShell ghi đè thô lên HTML, không chạy Playwright.
6. **Trước khi kết thúc, kiểm tra 0 lỗi cú pháp JS bằng `node`**, chạy PowerShell (dùng dấu chấm phẩy `;`): `git add <tệp>; git commit -m "<thông điệp>"; git push origin main` rồi dừng lại hoàn toàn.

### Luật 7 (Giao Ban 20/12): Idea Parking Lot
- Ý tưởng chợt lóe lưu vào sổ bảo lưu (`MEMORY.md`), không làm gián đoạn mũi nhọn đang thi công.

### Luật 8 (Giao Ban 20/12): Pre-Edit Impact Audit
- Kiểm tra tác động 3 lớp trước khi sửa code; khóa Mobile-First (`@media (min-width: 768px)` cho PC); giữ nguyên `index.html` và `?mode=commander`.

### Hệ thống Radar ngầm `HenryRadar` — 5 chốt
1. Version Heartbeat chống lệch cache.
2. Audio Blob Quota Guard cảnh báo ở 80%.
3. Iframe & Speech Watchdog cấp quyền micro & đánh thức giọng đọc.
4. Remote Control Check đối chiếu `Pair ID` thực thi `Update/Recall/Hủy`.
5. `S | P` Write Lock tách tiền tố `S_{pairId}_` và `P_{pairId}_`.

### Kiến trúc đã chốt
- One Unified Shell: Student (`S`) ↔ Parent (`P`, tone Tổng Hành Dinh + PIN khi gạt `S` → `P`); Tab 5 đổi `My Space` ↔ `My Store`.
- Lộ trình 4 nấc: Pre-IELTS → 21-Day Survival → STEAM Lab ẩn danh Toán → Live Venture.
- 3 hạng Bạch Kim: Original, Royal, Imperial.
