# HENRY-AI-STUDIO — Project Handoff

## Tự động hiểu ý định tự nhiên — không cần nhớ từ khóa
- Tổng chỉ huy có thể dùng ngôn ngữ tự nhiên; tự ánh xạ yêu cầu theo ý định, không đòi hỏi từ khóa hay cú pháp cố định.
- Hỏi tình hình/tiến độ (ví dụ: “làm tiếp gì”, “đang ở đâu”, “kiểm tra”): đọc handoff này và báo cáo đúng 5 dòng: Build `main`; Build `/golden-seal/`; khu vực Khóa Vàng; việc tồn đọng; bước tiếp theo hoặc trở ngại. Không suy đoán dữ liệu thiếu.
- Yêu cầu chỉnh sửa/nâng cấp (ví dụ: “sửa chỗ này”, “nâng cấp mục kia”): làm việc trên `main` tại đúng tọa độ được yêu cầu; giữ nguyên `/golden-seal/` đang phục vụ khách hàng.
- Báo đã xong/duyệt (ví dụ: “xong rồi”, “ok rồi”, “khóa lại gửi khách”): đồng bộ nội dung đã duyệt từ `main` sang `/golden-seal/`, tạo Git Tag mới, cập nhật handoff và áp dụng lại Khóa Vàng. Chỉ đưa phần đã duyệt vào bản phát hành; không mở khóa các khu vực bị niêm phong ngoài phạm vi được chỉ định.

## Snapshot
- Chốt theo `Build 01.01.22a`; nhánh triển khai `main`.
- Bước kế tiếp: xác nhận Pages phục vụ `Build 01.01.22a`, rồi nghiệm thu thao tác Commander → Our Space → Student trong trình duyệt khi được chia sẻ; không chạy Playwright.
- Chuẩn giao diện Parent MY JOB: **Bạch Kim Đế Gia (Royal Platinum)**.
- Đồng bộ version tại nhãn Cổng Chào/Banner Speaking, script QR và module mini-tab MY JOB.
- Nguyên tắc vận hành: module độc lập, kiểm tra trước khi push, giữ nguyên các giao diện đã chốt.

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

## 4. QUY TRÌNH THỰC THI 6 BƯỚC TOÀN NĂNG (SOP v3.0 - BẮT BUỘC)
- **Bước 1 — Soi tọa độ (Read-Only Audit):** Chỉ tìm chuỗi mục tiêu (`grep`/`search`) và báo cáo số dòng + tên ID/Class/Hàm (0 sửa đổi mã nguồn, cấm đọc toàn bộ `index.html`).
- **Bước 2 — Chốt kiến trúc tách module (`< 350 dòng`):** Mọi tính năng/giao diện mới cho Tổng hành dinh phải tách thành module độc lập `< 350 dòng`, chỉ nhúng 1 dòng gọi vào `index.html`.
- **Bước 3 — Thực thi 1 file & kiểm lỗi:** Sửa đúng 1 file mục tiêu, trích xuất các thẻ `<script>` chạy `node -c` kiểm tra 0 lỗi cú pháp (cấm chạy server nền `python -m http.server`, cấm chạy Playwright).
- **Bước 4 — Kiểm định đa mặt trận (`Mobile-first -> PC` với `?v=BuildID`):** Kiểm tra song song Cổng Student (còn nguyên dấu khóa vàng) và khu vực mới sửa trên PC.
- **Bước 5 — Cập nhật nhật ký:** Ghi nhận mốc Build mới vào `PROJECT-HANDOFF.md` và `git push origin main`.
- **Bước 6 — Dự phòng hoàn tác (1-Click Rollback):** Mỗi Order gắn 1 `git commit` độc lập để sẵn sàng `git revert` trong 5 giây.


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

## Build 01.01.08b - Happy Visuals Commander header
- Replace only the redundant Commander header QR Pass and Preview controls with a 36px pearl-white Build badge and emerald status dot; keep the Customize Modules controls, sealed Student UI, and Note control unchanged.
- Synchronize the main Build, Welcome Gate, Speaking, QR card, active Commander scripts, and cache queries to `01.01.08b`.

## Build 01.01.09a - Commander Platinum desktop correction
- Gate the Platinum theme by Commander URL/body state, hide the Student quick dock only in Commander, and remove Commander bottom padding.
- Brighten the hero/stat cards, widen the sidebar, and keep all nine navigation labels readable; leave Student and Note controls unchanged.
- Synchronize Build/cache markers across the main page, Commander theme, and QR card.

## Build 01.01.09b - Commander header Build pill cleanup
- Hide the duplicate Build pill appended to the Commander breadcrumb while retaining the single right-side `commanderHeaderBuildBadge`.
- Synchronize the shared Build ID and cache markers without changing the Student glassbar structure or Note control.

## Build 01.01.10a - Commander Speaking master resource
- Add `speaking-commander-master.js` to Commander Speaking only; register the protected `welcome-default` manifesto in HenryVault with the Golden-Sealed label and list Vault lessons/audio above the Speaking iframe.
- Route playback and recording through the existing Speaking controls; ElevenLabs uses the currently configured runtime voice and caches sentence audio locally after playback. First playback may require a configured API key and network access; no pre-recorded Commander voice file is included in the repository.
- Preserve existing HenryVault lessons before the Speaking app's first-run cleanup, restore missing records, and keep the Student portal and Note controls unchanged.
- Synchronize the header, Welcome/Speaking badges, QR card, dock guard, and module cache URL to `01.01.10a`.

## Build 01.01.10b - Native Speaking dropdown master lesson
- Remove the extra Commander Speaking resource card; keep Vault lesson synchronization behind the native lesson selector, without adding UI around the `+ ADD` row.
- Add the protected `DARE TO BUILD. DARE TO LEAD.` manifesto to the app's built-in lesson list, ending with “Today is our day!”, and cache its sentence audio through the existing ElevenLabs player.
- Replace the first-run lesson-vault wipe with non-destructive built-in seeding and merge saved Vault lessons into the native dropdown; preserve existing local custom lessons.
- Synchronize the app, header/Welcome/Speaking badges, QR card, dock guard, and module cache URL to `01.01.10b`; leave sealed Student UI and Note controls unchanged.

## Build 01.01.11a - Four Commander Speaking scripts
- Add the four SCRIPT_TEST lessons as protected Commander-only built-ins in the native `#lessonSelect`; preserve each provided line as a displayed and spoken unit.
- Seed the four lessons into HenryVault and route dropdown selection through the existing ElevenLabs playback, without adding UI or changing Student/Note surfaces.
- Synchronize the app, header/Welcome/Speaking badges, QR card, dock guard, and module cache URL to `01.01.11a`.

## Build 01.01.13a - SURVIVAL 21 Cycle 1 Lesson 01 student demo
- Add `survival21-lesson01-demo.js` as an independent demo launcher on the Student Flashcard and Speaking module views; keep the locked Student apps and Note drawer source unchanged.
- Seed `SURVIVAL 21 — Chu kỳ 1: Lesson 01 (Self Introduction — Tony)` in HenryVault `lessons` with the `Golden-Sealed` label, and present Day 1 vocabulary, Day 2 sentence patterns, Day 3 topic/questions, and Day 0 natural assimilation.
- Use the existing ElevenLabs configuration for model playback and HenryVault `recordings` for microphone takes; write Cycle 1 completion to the personal Note list and Student My Space session record.
- The repository did not contain a canonical Tony Lesson 01 text; the demo topic was composed from the sentences and vocabulary specified in this Order.
- Synchronize the main Build, Welcome/Speaking labels, QR card, dock guard, and demo module cache query to `01.01.13a`.

## Build 01.01.16a - Commander direct dispatch and strict Survival 21 progression
- Add `survival21-commander-dispatch.js` to Commander Digital Resource Vault / Customize Modules; let Commander review all four days, choose the starting day, and persist the dispatch before opening the Student route.
- Add `role=student` alongside the requested `student=1&s21_lesson=01&s21_day=...` parameters so the existing Student role gate clears Commander state correctly.
- Enforce Day 1 → Day 2 → Day 3 → Day 0 through the active dispatch record; persist completed days in HenryVault and the Student My Space session state.
- Synchronize the main, lesson demo, dispatch module, dock guard, QR card, and cache query to `01.01.16a`.
- The Pages API returns 404; the homepage still serves old `Build 01.01.13a` and the new dispatch asset returns 404, so this `main` push is not Live yet.

## Build 01.01.17a - Our Space Survival 21 review and dispatch
- Move the Commander Survival 21 review from Digital Resource Vault into the existing Our Space Kahoot module; temporarily hide its legacy header/setup and restore them with Cancel.
- Add direct Student dispatch, Recall of the last selected starting day, and Cancel without deleting an existing dispatch; retain the strict Day 1 → Day 2 → Day 3 → Day 0 Student progression.
- Synchronize the main Build badge, Welcome/Speaking labels, QR and dock versions, lesson module, and dispatch module to `01.01.17a`.
- Initial Pages fetch was stale; deployment run #523 later succeeded and served Build `01.01.17a` on the public homepage.

## Build 01.01.18a - Bind Survival 21 review to Commander Our Space
- Bind the review to the actual `arena` / Our Space destination using sidebar click, active module/title checks, and a DOM observer; render in the Commander content area rather than inside the Kahoot iframe.
- Hide the legacy Arena toolbar and iframe while the review is open; Hủy restores the old Arena view. Keep Recall, direct HenryVault/localStorage dispatch, and strict Student day progression.
- Synchronize the main Build badge, Welcome/Speaking labels, QR and dock versions, lesson module, and dispatch module to `01.01.18a`.

## Build 01.01.18b - Bind Our Space card and review inside Arena shell
- Catch the exact `data-open-module="Henry-Kahoot-Arena.html"` click and Arena iframe navigation/load; mount the review in `.module-shell` and hide only `#moduleFrame`.
- Restore the Arena iframe on Cancel or when navigating to another module; preserve Student flow and strict Day 1 → Day 2 → Day 3 → Day 0 progression.
- Synchronize Build labels and cache queries across the main page, lesson demo, dispatch module, dock guard, and QR card to `01.01.18b`.

## Build 01.01.19a - Standalone Survival 21 Arena dispatch
- Mount the Survival 21 review panel on the standalone Kahoot Arena page, hide its legacy setup card, and restore it with Hủy; keep the existing Our Space shell behavior.
- Save dispatch plans to same-origin localStorage, optionally mirror HenryVault, and open the Student route in a new tab; preserve the existing Student day-lock progression.
- Synchronize the main Build labels, QR and dock versions, lesson demo, dispatch module, and their cache queries to `01.01.19a`.

## Build 01.01.20a - Hard-hide legacy Arena setup
- Apply `display:none !important` directly to the legacy `setupTitle` section so the Our Space Survival 21 review appears first and cannot be shown by script.
- Keep the existing Day 1 → Day 2 → Day 3 → Day 0 review/dispatch and Student progression unchanged.
- Synchronize main Build labels, Arena module queries, dispatch/demo scripts, dock guard, and QR card to `01.01.20a`.

## Build 01.01.21a - Dedicated Our Space dispatch mount
- Render `#henryOurSpaceDispatchCard` into the static `#ourSpaceSurvival21Mount` directly under Arena `<main>`, outside the hard-hidden legacy setup section.
- Apply important display, visibility, and opacity styles to the review card; retain the integrated Commander shell and Student dispatch flow.
- Synchronize main Build labels, Arena module queries, dispatch/demo scripts, dock guard, and QR card to `01.01.21a`.

## Build 01.01.21b - Render dispatch inside Arena iframe
- Render the review HTML directly into `#ourSpaceSurvival21Mount` before the `mode=commander` gate so the iframe does not need Commander query parameters.
- Keep the panel's direct action handling, Day 1 → Day 2 → Day 3 → Day 0 selection, and Student dispatch flow.
- Synchronize main Build labels, Arena module queries, dispatch/demo scripts, dock guard, and QR card to `01.01.21b`.

## Build 01.01.22a - Direct Our Space dispatch and immediate Student lesson
- Refresh the Our Space review to a responsive two-column, four-day card grid and open the Student URL immediately after the dispatch is written to localStorage; synchronize HenryVault in the background.
- Mount the Survival 21 lesson at the top of `#content` for its Student URL or an active localStorage dispatch, open the panel automatically, and apply the existing ordered Day 1 → Day 2 → Day 3 → Day 0 locks.
- Preserve the existing Student Note and other sealed controls; synchronize the index/Arena Build references, dispatch/demo modules, dock guard, and QR card to `01.01.22a`.
