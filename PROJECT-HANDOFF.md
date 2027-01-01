# HENRY-AI-STUDIO — BẢN ĐÓNG GÓI DI SẢN & SỔ TAY CÔNG TÁC 2027 (`Build 01.01.08a`)

## Tự động hiểu ý định tự nhiên — không cần nhớ từ khóa
- Tổng chỉ huy có thể dùng ngôn ngữ tự nhiên; tự ánh xạ yêu cầu theo ý định, không đòi hỏi từ khóa hay cú pháp cố định.
- Hỏi tình hình/tiến độ (ví dụ: “làm tiếp gì”, “đang ở đâu”, “kiểm tra”): đọc handoff này và báo cáo đúng 5 dòng: Build `main`; Build `/golden-seal/`; khu vực Khóa Vàng; việc tồn đọng; bước tiếp theo hoặc trở ngại. Không suy đoán dữ liệu thiếu.
- Yêu cầu chỉnh sửa/nâng cấp (ví dụ: “sửa chỗ này”, “nâng cấp mục kia”): làm việc trên `main` tại đúng tọa độ được yêu cầu; giữ nguyên `/golden-seal/` đang phục vụ khách hàng.
- Báo đã xong/duyệt (ví dụ: “xong rồi”, “ok rồi”, “khóa lại gửi khách”): đồng bộ nội dung đã duyệt từ `main` sang `/golden-seal/`, tạo Git Tag mới, cập nhật handoff và áp dụng lại Khóa Vàng. Chỉ đưa phần đã duyệt vào bản phát hành; không mở khóa các khu vực bị niêm phong ngoài phạm vi được chỉ định.

## Snapshot
- Chốt theo `Build 01.01.08a`; nhánh triển khai `main`.
- `COMMANDER KEY` trên mobile có ba ngăn thẳng hàng: Live Pulse/Role Switch, QR Đế Gia, và Kho Seal Vàng/Bộ 3 Quyền Lực; giữ khoảng đệm 100px cho nút Note.
- Live Pulse đọc HenryVault/localStorage; Role Switch chỉ lưu preview trong session, không điều hướng hoặc sửa hồ sơ Student/Parent.
- Cổng `STUDENT` và các khu vực Khóa Vàng được giữ nguyên; `/golden-seal/` không được cập nhật ngoài lệnh phát hành riêng.
- Chuẩn giao diện Parent MY JOB: **Bạch Kim Đế Gia (Royal Platinum)**.
- Đồng bộ version tại nhãn Cổng Chào/Banner Speaking, Thiệp QR và module active theo Build hiện hành.
- Nguyên tắc vận hành: module độc lập, kiểm tra trước khi push, giữ nguyên các giao diện đã chốt.

## Năm Trụ Cột Di Sản 2027

### I. Mốc Kỹ Thuật Khóa Vàng
- Cổng `STUDENT` trên PC và Mobile tiếp tục khóa vàng, không sửa đổi.
- Tổng Hành Dinh PC giữ `OVERVIEW` và `Digital Resource Vault` theo bố cục một trang tinh gọn.
- Nút `Note` thần thánh được bảo toàn; vùng thao tác mobile giữ `padding-bottom: 100px`.
- Thiệp QR Bạch Kim Đế Gia dùng `bespoke-qr-pass.js`/`qr-partner-card.js`, xuất ảnh PNG nguyên bản và giữ QR Student trỏ về URL gốc.
- Bộ 3 Quyền Lực dùng `commander-power-triad.js`, yêu cầu xác thực `Admin PIN`.
- `COMMANDER KEY` dùng `mobile-master-key.js`, gồm `Live Pulse & Role Switch`, thao tác trực tiếp và không có pop-up trung gian.

### II. Chuẩn Khuôn Vàng Vận Hành (SOP v3.0 — Di Sản Bất Biến)
- Cổng 1 — Soi tọa độ Read-Only: tìm chuỗi/symbol trước khi xem vùng cần thiết; tuyệt đối không đọc toàn bộ `index.html`.
- Cổng 2 — Thực thi: module JS độc lập dưới 280 dòng, nhúng bằng một dòng script có `?v=BuildID`; không đụng vùng Khóa Vàng.
- Giữ giao diện thẳng hàng, chữ rõ, thao tác trực tiếp; tránh pop-up lồng phức tạp. Không chạy server nền hoặc Playwright.
- Đây là tóm tắt vận hành hai cổng; SOP sáu bước bắt buộc tại `.github/copilot-instructions.md` vẫn áp dụng cho kiểm định, ghi nhật ký, phát hành và rollback.
- Trước `git push origin main`, chạy `node --check` cho JS đã đổi và script JavaScript liên quan được trích từ HTML; kiểm tra diff và chỉ stage tệp thuộc Order.

### III. Dây Chuyền Vận Hành Liên Hoàn 4 Khớp Nối
`Input -> Xử Lý Có Kiểm Soát -> Output`
1. Nhà Máy Gốc: `Commander + Vault Seal Vàng` quản lý nguồn học liệu và dữ liệu được phép phát hành.
2. Trạm Nạp & Phát Âm: `Flashcard + Speaking` cung cấp nội dung và luyện nghe/nói.
3. Trạm Kiểm Định: `Exam` đặt mốc 80%; câu sai quay lại `Flashcard`, mở `Live Class` khi kết quả đạt `>= 80%`.
4. Trạm Thực Chiến & Tái Sinh: `Live Class 4 Trạm` xoay vòng để giảm nghẽn Google Meet trong phiên 60 phút; `My Space` gửi nhịp `Live Pulse` ngược về Commander.

### IV. Lộ Trình Nội Dung Q1/2027
- Thành phẩm Đóng Seal Vàng: khóa Hình ảnh + Nội dung + Âm thanh Studio tại Commander; dùng khuôn mẫu Lớp 8 với 12 Unit Global Success để nhân bản cho Lớp 6 và Lớp 7.
- Xây ngân hàng đề thi phân tầng và Ma trận đánh giá tại `Exam`.
- Hoàn thiện hệ thống kiến thức nền cốt lõi `Grammar & IPA`.
- Phát triển các nhánh `Survival 21`, `"Speak is King"`, `White-label` và `VietQR Store`.

### V. Tầm Nhìn Chiến Lược 2027 — Pháo Đài Smart Home & Robot AI
1. “Linh hồn”: Quản Gia/Chuyên Gia AI Song Ngữ (`VI/EN`) điều khiển Smart Home qua Webhook/Home Assistant.
2. “Thân xác”: triển khai trên phần cứng mở như Kiosk, ESP32 hoặc Raspberry Pi.
3. Hợp nhất Giáo dục Con cái, Tự động hóa Ngôi nhà và Kết nối Sinh kế Phụ huynh (`Parent A / Pro H`).

## Bản đồ kiến trúc

### `index.html` — ứng dụng lõi
- Single-page shell cho bốn trụ cột: Flashcard, Speaking, Exam, Live Class.
- Cổng Chào Student/Parent; luồng Commander riêng qua `?mode=commander`.
- Banner Speaking: “DARE TO BUILD. DARE TO LEAD.”
- Ngăn kéo Note hai tầng: NOTE và MINI CARD; các panel chỉ mở khi chọn tab.
- Tích hợp HenryVault cho session, hồ sơ, ghi chú, bài học và dữ liệu âm thanh; cache đọc/ghi `audio_vault` để tái sử dụng audio Blob.

### `03-CONG-CU-GIANG-DAY/Henry-Dictation-App.html` — trạm Speaking/Dictation
- App vệ tinh; ẩn header riêng khi được nhúng và hỗ trợ SpeechSynthesis/ElevenLabs.
- Bài chào mặc định chọn EN/VI theo locale qua `DEFAULT`/`VI_DEFAULT`.
- Dùng `HenryEduTechDB`; đường tương thích mở DB version 3 và tạo store `audio_vault` cùng session, notes, lessons, recordings, progress. Blob audio được cache theo key để phát lại, tránh tạo lại khi cache hit.
- Bản tuyên ngôn 60 giây dưới đây là nội dung mặc định nguyên văn trong source.

### `qr-partner-card.js` — module QR/thiệp
- Được gọi từ logo EDU TECH trên Cổng Chào.
- URL QR cố định là `https://chautuongbc8-star.github.io/HENRY-AI-STUDIO/` (Student); không kèm `?mode=commander`.
- Tạo thiệp PNG nguyên bản; chia sẻ `File` kiểu `image/png`, hoặc tải PNG khi Web Share không hỗ trợ.

### `parent-myjob-mini-tabs.js` — module Parent MY JOB
- Cung cấp hai Mini Tab MY LESSON và MY MISSION; giữ nguyên disclaimer và danh sách `#parentJobResources`.
- Bài học và nhiệm vụ lưu theo khóa localStorage riêng; việc phân phối được ghi thành nhật ký trên thiết bị hiện tại.

## Tuyên ngôn mặc định — văn bản nguyên bản

### EN — `DARE TO BUILD. DARE TO LEAD.`
> Dare to Build. Born to Lead. Welcome to Henry EduTech. Every line of code refined today is a resilient foundation for an intelligent educational ecosystem that connects learning spaces, living spaces, and human-centered technology in the spirit of Original Platinum. We believe technology exists to walk beside us, awakening the true Self-Commander within every individual. Henry EduTech weaves four core training pillars: Flashcard, Speaking, Exam, and Live Class — in which the Speaking Tab is the very soul of the English practice space, where you train day by day, hour by hour, to feel more confident in daily communication. Together with the private sanctuary of MY SPACE and lifelong data sovereignty on HenryVault, we steadily perfect every detail through daily discipline to create lasting value.

### VI — `DARE TO BUILD. DARE TO LEAD. (VI)`
> Dare to Build. Born to Lead. Dám Kiến Tạo. Dám Tiên Phong. Chào mừng bạn đến với Henry EduTech. Mỗi dòng mã được chắt lọc hôm nay là nền móng bền bỉ cho một hệ sinh thái giáo dục thông minh, kết nối không gian học tập, không gian sống và công nghệ hỗ trợ con người trên tinh thần Bạch Kim Nguyên Bản. Chúng tôi tin công nghệ sinh ra để đồng hành, đánh thức bản lĩnh Self-Commander trong mỗi cá nhân. Henry EduTech gắn kết bốn trạm rèn luyện cốt lõi: Flashcard, Speaking, Exam, Live Class — trong đó Tab Speaking chính là linh hồn của không gian luyện tập tiếng Anh, nơi bạn rèn luyện từng ngày, từng giờ để thấy mình tự tin hơn trong giao tiếp mỗi ngày. Cùng không gian riêng tư MY SPACE và chủ quyền dữ liệu trọn đời trên HenryVault, chúng tôi kiên định hoàn thiện từng chi tiết nhỏ bằng kỷ luật mỗi ngày để kiến tạo giá trị bền vững.

## Lộ trình tiếp theo
- Nâng cấp Exam tới chuẩn mục tiêu 80%.
- Hoàn thiện Live Class: Day 0 và Join Class.
- Chuẩn bị dữ liệu mẫu Tour 1: “Tạm Rời Đất Mẹ”.
- Hoàn thiện hồ sơ Bản quyền Tác giả Phần mềm (COV).

## Quy tắc cho phiên tiếp theo
- Không đọc toàn bộ `index.html` hoặc `Henry-Dictation-App.html`; tìm tọa độ trước, chỉ xem vùng liên quan.
- Tính năng mới: module `.js` riêng dưới 350 dòng, kèm CSS/logic có scope và nhúng `?v=BuildID`.
- Bump Build đồng bộ ở Cổng Chào, Banner Speaking, QR và query version.
- Không chạy server nền hoặc Playwright; chạy `node --check` cho JS và script HTML đã trích xuất trước commit/push.

## NHẬT KÝ LỊCH SỬ & TÀI NGUYÊN RECAP SIÊU DỰ ÁN — MỐC ĐÓNG DẤU KHÓA VÀNG STUDENT (`Build 30.12.12b` · 30/12/2026)

### Ba Hạng Bạch Kim của hệ sinh thái
- **Bạch Kim Nguyên Bản**
- **Bạch Kim Hoàng Gia**
- **Bạch Kim Đế Gia**

### Thành quả Cổng `STUDENT` được niêm phong
- Cổng Check-in `STUDENT` định danh Lớp học qua `#orderUnlockClass`, đồng bộ tức thì tên lớp lên Header và `MY SPACE`.
- Giao diện `MY SPACE` của `STUDENT` và `PARENT` đồng bộ chuẩn **Bạch Kim Đế Gia**, với ba Tone Màu Thần Thánh `#00b14f` · `#f97316` · `#f59e0b`.
- Module `student-mystore-tabs.js` có hai mục `HANDMADE` và `DIGITAL` phản hồi 0ms; `qr-partner-card.js` cung cấp Thiệp QR Đế Gia.
- Kiến trúc Tuần hoàn 2 chiều & đa cấp (`Commander ↔ Parent ↔ Student ↔ Public`), Lá chắn an ninh Zero-Exposure, cơ chế chống cache (`?v=BuildID`) và Tự động giải phóng phần tử rác (Auto-GC) được ghi nhận trong bộ kiến trúc nền tảng phục vụ Recap Siêu Dự Án và bảo hộ Bản quyền COV.
- Toàn bộ giao diện Cổng `STUDENT` được ĐÓNG DẤU KHÓA VÀNG tại `Build 30.12.12b`; không chỉnh sửa các khu vực đã khóa nếu không có lệnh chỉ định trực tiếp vị trí cụ thể từ Tổng chỉ huy.

### Ghi chú kỹ thuật chờ lệnh mới
1. Đồng bộ API Key 11Labs dùng chung vào nút loa `Mini Card`.
2. Tối ưu phản hồi 0ms cho `MY LESSON` / `MY MISSION` bên `PARENT`.

## 4. SOP v3.0 — Quy trình phát hành bắt buộc
- Tóm tắt hai cổng tại Mục II giúp giữ quy trình rõ gọn; khi phát hành vẫn thực hiện đủ sáu bước bắt buộc trong `.github/copilot-instructions.md`, bao gồm kiểm định, cập nhật nhật ký, push theo yêu cầu và commit độc lập để rollback.


## Build 31.12.07a - Dock visibility guard
- Added `dock-visibility-guard.js` to hide the dock over the Check-in gate and in Commander mode, then restore safe content spacing after Student check-in.
- Loaded the module from `index.html` with `?v=31.12.07a`.
- Current live UI Build: `31.12.08a` (Check-in, Student, Commander).

## Build 31.12.08b - Correct dock visibility guard target
- Target the actual `#henryIronLawBottomDock` and hide it for Check-in and Commander states.
- Detect `mode=commander` anywhere in the query string (case-insensitive), except in Student Preview; restore `96px` content spacing when the gate is dismissed.
- Bump the guard script cache query and synchronized UI Build labels to `Build 31.12.08b`.

## Build 31.12.09a - Desktop Check-in and Commander dock guard
- Detect Commander mode from the URL or visible Commander controls/sidebar, excluding Student Preview.
- Force-hide `#henryIronLawBottomDock` with inline important display while Commander or Check-in is active.
- Tighten desktop Check-in card spacing so the `#orderReadyLaunch` action fits more comfortably in the viewport.

## Build 31.12.09b - Student Check-in desktop fit
- Make a visible `#orderUnlockForm` take precedence over Commander detection, so the Check-in gate gets the centered layout and no empty sidebar.
- Reduce desktop gate banner/form spacing and input heights to fit the three-field Student form more comfortably in one viewport.
- Bump the dock guard script cache query and synchronized UI Build to `31.12.09b`.

## Build 31.12.10a - Commander platinum sidebar
- Add `commander-platinum-theme.js` for Commander-only three-tone styling, full-width sidebar labels, and live VI/EN synchronization without changing the nine navigation items.
- Expose the guard's verified Commander state to the theme module; Check-in and Student Preview remain excluded.
- Synchronize the main, QR, Speaking, welcome, and Commander build labels to `31.12.10a`; add spacing protection between Student Preview and 11Labs.

## Build 31.12.11a - Refined Commander emerald surface
- Remove the unauthorized Commander badge and retain the original sidebar brand area.
- Apply the bright emerald gradient, gold accents, ivory workspace, and translucent glass styling to the Commander topbar and overview hero.
- Compact Commander topbar controls and synchronize the main, QR, Speaking, welcome, and theme module build versions.

## Build 31.12.11b - Remove duplicate Commander footer box
- Hide the existing `.side-footer` only while the Commander theme is active, leaving the `Commander Return` control as the sole footer item.
- Synchronize the main, QR, Speaking, welcome, and Commander theme cache versions to `31.12.11b`.

## Build 31.12.11c - Porcelain-platinum Commander sidebar
- Replace the Commander sidebar's dark green surface with a white porcelain gradient and gold divider; align its brand, headings, navigation, hover, and active states with the emerald workspace.
- Update the main Build ID and Commander guard/theme cache versions to `31.12.11c`; Student UI remains unchanged.

## Build 31.12.12a - Restore Royal Emerald Commander sidebar
- Restore the Commander sidebar's original `#0E4D32` surface with gold trim and glow, light menu text, emerald active state, and gold headings/icons; retain the clean footer and bilingual navigation.
- Update the main Build ID and Commander guard/theme cache versions to `31.12.12a`; Student UI remains unchanged.

## Build 31.12.12b - Vibrant emerald Commander sidebar
- Replace the Commander sidebar's dark green surface with the bright emerald gradient, gold divider, luminous group headings and icons, white menu text, translucent hover state, and amber active state.
- Synchronize the main, welcome, Speaking, QR, dock guard, and Commander theme Build/cache versions to `31.12.12b`; Student UI remains unchanged.

## Build 31.12.12c - Refined Porcelain-Platinum Commander sidebar
- Replace the vivid Commander sidebar with a porcelain-white body, emerald brand header, slate headings, emerald navigation accents, and a pale active state with a thin emerald border; retain the 256px width, bilingual navigation, and clean footer.
- Synchronize the main, welcome, Speaking, QR, dock guard, and Commander theme Build/cache versions to `31.12.12c`; Student UI remains unchanged.

## Build 31.12.12d - Prune redundant Commander Overview cards
- Hide the Member Stories and Raw Material Intake sections while Commander mode is active; preserve the Overview hero, Krashen standard strip, and quick-action controls.
- Synchronize the main, welcome, Speaking, QR, dock guard, and Commander theme Build/cache versions to `31.12.12d`; Student UI remains unchanged.

## Build 31.12.12e - Remove duplicate Overview resource card
- Hide the Overview Digital Resource Vault summary card only in Commander mode, preserve the left navigation tab, and expand the neighboring Canva card across the grid.
- Synchronize the main, welcome, Speaking, QR, dock guard, and Commander theme Build/cache versions to `31.12.12e`; Student UI remains unchanged.

## Build 31.12.12f - Prune Google Drive and Canva Overview cards
- Hide the Overview Google Drive and Canva cards only in Commander mode; preserve the Overview hero, Krashen standard strip, quick actions, and all non-Overview tabs.
- Synchronize the main, welcome, Speaking, QR, dock guard, and Commander theme Build/cache versions to `31.12.12f`; Student UI remains unchanged.

## Build 31.12.12g - Calibrate Commander Overview Hero
- Refine the Overview Hero Banner and its three feature cards for desktop and mobile in Commander mode only; preserve the original HTML and Student UI.
- Synchronize the main Build ID, QR card, dock guard, and Commander theme cache versions to `31.12.12g`.

## Build 31.12.15a - Consolidate Commander role selector
- Normalize the Commander Topbar role selector to Commander, Student, Parent, Partner, and Investor; Student retains the original A0–A1 preset value and Parent inherits that preset.
- Synchronize main, welcome, Speaking, QR, dock guard, and Commander theme Build/cache versions to `31.12.15a`; preserve the Student portal UI.

## Build 31.12.15b - Client-only Platinum QR access pass
- Add `bespoke-qr-pass.js` to create a local Canvas QR pass with learner/team name, an already-issued Check-in code, and selected validity; raw share-link display is hidden.
- Pass URLs only prefill the existing Student Check-in fields and show an expiry notice. Original Check-in validation remains authoritative; this static client does not register codes or enforce expiry.
- Synchronize the main, welcome, Speaking, QR, dock guard, Commander theme, and new module Build/cache versions to `31.12.15b`; preserve the sealed Student UI and existing Check-in behavior.

## Build 31.12.15d - Hide Commander report/feedback control
- Hide `#recallFab` with a pure CSS rule in the Commander theme; leave the Note button unchanged and add no observer or popup.
- Synchronize the main Build ID and welcome, Speaking, QR, dock guard, Commander theme, and related script cache versions to `31.12.15d`; preserve the sealed Student UI.

## Build 31.12.15e - Commander Power Triad simulation
- Add `commander-power-triad.js` with a Commander Return two-tap panel and three simulation-only actions; require the existing Admin PIN through a boolean verifier that does not expose the PIN.
- Attach one direct click listener to `#commanderReturnBtn`; add no observer and make no Student/Parent data or session changes.
- Synchronize the main Build ID, welcome, Speaking, QR, dock guard, Commander theme, related cache queries, and this module to `31.12.15e`.

## Build 31.12.15f - Center Commander Power Triad modal
- Move the three-power simulation from the sidebar into a centered Platinum modal with close-button, backdrop, and Escape dismissal.
- Keep the Commander Return two-tap trigger and boolean Admin PIN verification; no Student/Parent data or session changes.
- Synchronize the main Build ID and QR, dock guard, Commander theme, and module cache versions to `31.12.15f`.

## Build 31.12.15g - Draggable floating Note button
- Add `draggable-note-fab.js` with direct Pointer Event listeners on `#henryNoteFab`, 8px viewport clamping, persisted coordinates, and resize reclamping; use no observer and leave the button HTML unchanged.
- Synchronize the welcome, Speaking, QR, dock guard, Commander theme, triad, and module cache Build versions to `31.12.15g`.

## Build 31.12.16a - Clean active-module handoff
- Synchronize active module Build/cache versions and remove stale or missing script references; retain sealed Student/Parent modules.
- Chốt snapshot lúc 15:10 ngày 31/12/2026; bước kế tiếp: **Bước 1 — Soi tọa độ `Our Space`**.

## Build 31.12.16b - Commander Digital Resource Vault slim view
- Add `commander-vault-slim.js` to present the IndexedDB vault as a compact single-page view while hiding reference/path cards; retain the vault form, filters, list, status, and JSON backup/restore controls.
- Synchronize the main, welcome, Speaking, QR, and active footer-script cache versions to `31.12.16b`; leave sealed Student/Parent modules unchanged.

## Build 31.12.19b - Mobile Master Key cockpit
- Add `mobile-master-key.js` as a mobile-only Commander cockpit with Live Pulse, session-only role preview, QR actions, Vault backup, and the existing PIN-gated command panel.
- Keep the cockpit inert outside `?mode=commander` and remove it above 768px; do not alter the sealed Student portal or PC layout.
- Synchronize the main, welcome, Speaking, QR, and active footer-script cache versions to `31.12.19b`.

## Build 31.12.20b - Commander Key Welcome Gate visual refresh
- Refine the isolated mobile Commander cockpit with the platinum-white/gold/emerald Welcome Gate treatment, three-column Live Pulse, one-row role pills, and three compact power actions.
- Keep the cockpit card clear of the lower floating Note control; do not select, hide, restyle, move, or bind handlers to `#noteFab`.
- Synchronize main, welcome, Speaking, QR labels and active footer-script cache queries to `31.12.20b`.

## Build 31.12.20c - Pure thumb-friendly Commander Key
- Consolidate the mobile Commander surface into one white card with a single-line Live Pulse, three full-width touch actions, and an unboxed role switch.
- Keep the transparent overlay clear of the lower Note area; do not target, style, hide, move, or bind click handlers to the Note control.
- Synchronize main, welcome, Speaking, QR labels and active footer-script cache queries to `31.12.20c`.

## Build 31.12.20d - Floating Commander Key drawer
- Replace the always-visible card with a bottom-left Commander trigger and an animated, dismissible slide-up drawer.
- Show the mobile trigger only in Commander mode or after Admin PIN unlock; keep it beneath the Note controls in stacking order and keep it absent on PC and Student/check-in routes.
- Synchronize main, welcome, Speaking, QR labels and active footer-script cache queries to `31.12.20d`.

## Build 31.12.20e - Standalone mobile Commander station
- Replace the floating trigger/drawer with a full-screen mobile-only station for Commander sessions, leaving the Note control untouched and restoring the original PC interface on wider screens.
- Add four large pillar menus for Pulse/role preview, QR Pass export history, Vault actions, and the existing PIN-gated simulated command triad.
- Keep QR export history local and limited to action type and timestamp; do not store names or activation codes.
- Synchronize main, welcome, Speaking, QR labels and active footer-script cache queries to `31.12.20e`.

## Build 31.12.21a - Commander Key direct-action layout
- Replace the numbered pillar/menu layout with three vertically arranged cards for identity, Live Pulse/role preview, and direct Commander actions.
- Use Welcome Gate platinum/emerald styling, a two-button Vault/command row, and 100px bottom spacing without touching the Note controls.
- Remove intermediate Commander Key popups and synchronize build labels plus active footer-script cache versions to `31.12.21a`.

## Build 01.01.07a - Open Door Welcome 2027
- Arrange `COMMANDER KEY` as three direct-action sections: Live Pulse/Role Switch, QR Pass, and the Vault/Update-Recall-Cancel row; retain the 100px Note clearance.
- Synchronize the main Build, Welcome Gate, Speaking, QR card, module scripts and cache queries to `01.01.07a`.
- Record the five 2027 pillars: Golden Seal baseline, operating standard, four-link learning chain, Q1 content roadmap, and Smart Home/AI strategy.

## Build 01.01.07b - Commander header build badge
- Replace the Commander header QR Pass and Preview controls with a pearl-and-gold badge populated from `CURRENT_BUILD`; keep both controls in the `Customize Modules` panel unchanged.
- Synchronize the welcome and Speaking labels, QR artwork and modal, mobile Commander Key Build, and active module cache queries to `01.01.07b`; preserve the sealed Student UI.

## Build 01.01.08a - Restore bright Platinum UI
- Restore the main `index.html` styling and behavior to the `01.01.07a` baseline; that baseline's CSS/UI was unchanged by `01.01.07b`.
- Replace only the two Commander header controls with the specified white-and-emerald Build badge; keep the `Customize Modules` controls, sealed Student UI, and Note control unchanged.
- Synchronize the main Build, Welcome Gate, Speaking, QR artwork/modal, mobile Commander Key, and active module cache queries to `01.01.08a`.
