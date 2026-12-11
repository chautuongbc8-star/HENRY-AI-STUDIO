(function () {
  'use strict';

  const storageKey = 'henry_ui_lang';
  const translations = {
    'Không gian làm việc': 'Workspace',
    'Tổng quan': 'Overview',
    'Tài nguyên gốc': 'Source Repository',
    'Công cụ giảng dạy': 'Teaching Tools',
    'Cá nhân hóa & Học viên': 'Student & Personalization',
    'Học viên': 'Student',
    'Henry Flashcard': 'Flashcard',
    'Henry Dictation': 'Dictation',
    'Tạo đề kiểm tra': 'Exam Generator',
    'Phòng Học Trực Tuyến (Live Class)': 'Live Classroom (Live Class)',
    'Live Teaching Command Center · Video, học liệu & luyện nói': 'Live Teaching Command Center · Video, learning resources & speaking practice',
    'Ôn từ vựng theo Unit': 'Study vocabulary by unit',
    'Luyện nghe chép chính tả': 'Listening and dictation practice',
    'Tạo đề, mã đề và đáp án': 'Create exams, forms, and answer keys',
    'Lộ trình riêng, gói học và báo cáo phụ huynh': 'Personal learning paths, study packs, and parent reports',
    'Trung tâm học liệu và công cụ giảng dạy.': 'A hub for learning resources and teaching tools.',
    'Google Drive chưa cấu hình': 'Google Drive is not configured',
    'Không gian giảng dạy của bạn': 'Your teaching workspace',
    'Mở công cụ, quản lý học liệu và trình chiếu Canva trong cùng một không gian làm việc.': 'Launch tools, manage learning resources, and present Canva designs in one workspace.',
    'Workspace sẵn sàng': 'Workspace ready',
    'Trạm Nạp Nguyên Liệu Thô · Chuẩn hóa & Phân tầng': 'Raw Content Hub · Normalize & Organize',
    'Nhận nhiều kiểu văn bản thô, lọc nhiễu, tách Appendix và xem trước dữ liệu theo schema chuẩn trước khi đồng bộ.': 'Import raw text in multiple formats, remove noise, separate appendices, and preview normalized data before syncing.',
    'Loại dữ liệu cần nạp': 'Data type to import',
    'Từ vựng (tu-vung)': 'Vocabulary',
    'Luyện nghe (luyen-nghe)': 'Listening',
    'Ngữ pháp & Đề thi (ngu-phap-de-thi)': 'Grammar & Exams',
    'Tên Unit': 'Unit title',
    'Danh sách từ vựng thô': 'Raw vocabulary list',
    'Tên Unit / bài nghe': 'Unit / lesson title',
    'Nội dung bài nghe tiếng Anh thô': 'Raw English listening text',
    'Tên chuyên đề / Unit': 'Topic / Unit title',
    'Danh sách câu hỏi trắc nghiệm / tự luận thô': 'Raw multiple-choice / written questions',
    'Hỗ trợ dấu |, dạng “19. weave /wiːv/ (v) — dệt...” kèm ví dụ dòng sau, hoặc văn bản thô. Các mục Note / Grammar / Collocation... được tách vào Appendix.': 'Supports pipe-separated fields, numbered vocabulary entries with examples, and raw text. Note, grammar, and collocation sections are moved to the appendix.',
    'Tách đoạn theo dòng trống, tách câu theo dấu . ? !, bỏ tiêu đề / dòng nhiễu và chỉ giữ câu tiếng Anh ASCII. Appendix không đi vào bài nghe chính.': 'Paragraphs are split at blank lines and sentences at . ? !. Headings and noise are removed; only English sentences are kept. Appendix content is excluded.',
    'Hỗ trợ câu hỏi + lựa chọn A-D cùng dòng hoặc nhiều dòng, có thể đánh số. Note / Grammar / Mở rộng... được chuyển sang Appendix; các tiêu đề và dòng phân cách sẽ được lọc.': 'Supports questions with A–D choices on one or multiple lines, with optional numbering. Notes and extensions move to the appendix; headings and separators are filtered.',
    '✔ Nạp & Đồng bộ ngay': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> Import & Sync',
    '💾 Xuất tệp lưu vào 00-TAI-NGUYEN-GOC': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg> Export to 00-TAI-NGUYEN-GOC',
    '👁 Xem trước dữ liệu đã chuẩn hóa': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg> Normalized data preview',
    'Nhập nội dung để xem dữ liệu sau khi chuẩn hóa.': 'Enter content to preview the normalized data.',
    'Trình duyệt tải tệp đúng tên chuẩn xuống máy; hãy chọn thư mục gốc tương ứng khi lưu tệp. Dữ liệu localStorage chỉ dùng chung trong cùng hồ sơ trình duyệt.': 'The browser downloads the file with its standard name. Save it in the matching source folder. localStorage is shared only within the same browser profile.',
    'Công cụ giảng dạy': 'Teaching tools',
    'Mở module ngay trong khung làm việc này.': 'Open a module inside this workspace.',
    'Làm mới danh sách': 'Refresh list',
    'Google Drive': 'Google Drive',
    'Trạng thái liên kết lưu trên thiết bị này.': 'Connection status saved on this device.',
    'Chưa cấu hình liên kết': 'No link configured',
    'Liên kết thư mục chỉ là lối tắt. Đồng bộ tự động cần ứng dụng Google Drive API và xác thực OAuth.': 'The folder link is a shortcut. Automatic syncing requires the Google Drive API and OAuth authentication.',
    'Liên kết thư mục Google Drive': 'Google Drive folder link',
    'Lưu liên kết': 'Save link',
    'Mở Drive': 'Open Drive',
    'Không tải lên hay đồng bộ tệp tự động. Liên kết được lưu bằng localStorage của trình duyệt.': 'Files are not uploaded or synced automatically. The link is stored in browser localStorage.',
    'Trình chiếu Canva': 'Canva presentation',
    'Dán liên kết thiết kế Canva để nhúng trong workspace.': 'Paste a Canva design link to embed it in the workspace.',
    'Liên kết Canva': 'Canva link',
    'Nhúng trình chiếu': 'Embed presentation',
    'Xóa': 'Delete',
    'Thiết kế cần được chia sẻ với quyền xem và cho phép nhúng. Một số liên kết Canva có thể không mở trong iframe.': 'The design must be shared with view access and allow embedding. Some Canva links may not open in an iframe.',
    'Dán liên kết Canva để xem bài trình chiếu tại đây.': 'Paste a Canva link to preview the presentation here.',
    'Tài nguyên gốc': 'Source Repository',
    'Cấu trúc học liệu đã chuẩn hóa.': 'Standardized learning resource structure.',
    'Xem tất cả': 'View all',
    'Từ vựng': 'Vocabulary',
    'Luyện nghe': 'Listening',
    'Ngữ pháp & đề thi': 'Grammar & Exams',
    'Quản lý tài nguyên gốc': 'Manage source resources',
    'Thư viện học liệu': 'Learning Resource Library',
    'Các thư mục nguồn để tập hợp nội dung từ Triway và học liệu nội bộ. Chọn “Sao chép đường dẫn” để dùng trong File Explorer.': 'Source folders for Triway and internal learning materials. Select “Copy path” to use a folder in File Explorer.',
    'Sao chép': 'Copy',
    'Quản lý tệp và đồng bộ': 'File management and sync',
    'Trang HTML tĩnh không có quyền duyệt hoặc di chuyển tệp trên máy tính.': 'Static HTML pages cannot browse or move files on your computer.',
    'Mở thư mục bằng File Explorer để thêm học liệu. Trạng thái Google Drive hiện chỉ lưu liên kết chia sẻ; muốn đồng bộ thật cần cấu hình OAuth và Drive API trên một backend hoặc ứng dụng được cấp quyền.': 'Open folders in File Explorer to add resources. Google Drive currently stores only a shared link; real syncing requires OAuth and the Drive API in an authorized app or backend.',
    'Tải lại module': 'Reload module',
    'Module giảng dạy': 'Teaching module',
    'Nhập liên kết HTTPS hợp lệ.': 'Enter a valid HTTPS link.',
    'Không thể lưu liên kết Drive trong trình duyệt.': 'Could not save the Drive link in this browser.',
    'Đã lưu liên kết Drive trên thiết bị này.': 'Drive link saved on this device.',
    'Đã xóa liên kết Drive.': 'Drive link removed.',
    'Hãy nhập và lưu một liên kết Drive hợp lệ trước.': 'Enter and save a valid Drive link first.',
    'Hãy nhập liên kết HTTPS từ Canva.': 'Enter an HTTPS link from Canva.',
    'Trình duyệt không cấp quyền clipboard.': 'The browser did not grant clipboard access.',
    'Đã sao chép đường dẫn thư mục.': 'Folder path copied.',
    'Dán liên kết Canva để xem bài trình chiếu tại đây.': 'Paste a Canva link to preview the presentation here.',
    'Cá nhân hóa & Học viên.': 'Student & Personalization.',
    'Theo dõi hồ sơ, biến lỗi thường gặp thành lộ trình ôn tập riêng, đóng gói bài học độc lập và gửi báo cáo tiến độ rõ ràng tới phụ huynh.': 'Manage learner profiles, turn recurring mistakes into individual review plans, package standalone lessons, and share clear progress reports with parents.',
    '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="m12 4 10 5-10 5L2 9z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5"/></svg> Hồ sơ học viên': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>‍<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="m12 4 10 5-10 5L2 9z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5"/></svg> Student profiles',
    'Thêm, cập nhật tiến độ và lưu mục tiêu học tập trên thiết bị này.': 'Add learners, update progress, and save learning goals on this device.',
    '＋ Học viên mới': '＋ Add student',
    'Tên học viên': 'Student name',
    'Trình độ / Lớp': 'Level / Grade',
    'Mục tiêu cá nhân': 'Personal goal',
    'Lỗ hổng kiến thức cần bổ sung': 'Knowledge gaps to address',
    'Tiến độ hoàn thành (%)': 'Completion progress (%)',
    'Nhận xét của giáo viên': 'Teacher comments',
    'Lưu hồ sơ': 'Save profile',
    'Hủy chỉnh sửa': 'Cancel editing',
    'Chưa có hồ sơ. Hãy nhập thông tin phía trên để bắt đầu cá nhân hóa lộ trình.': 'No student profiles yet. Enter the details above to start creating personalized learning paths.',
    'Hồ sơ được lưu cục bộ trong trình duyệt, không tự động tải lên máy chủ.': 'Profiles are saved locally in this browser and are not uploaded to a server.',
    '🧠 Kho lỗ hổng kiến thức': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M12 4a3 3 0 0 0-3-1 4 4 0 0 0-4 4 4 4 0 0 0-1 7.9c.5 1.2 2 2.1 4 2.1v2a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2c2 0 3.5-.9 4-2.1A4 4 0 0 0 20 11a4 4 0 0 0-3-4 3 3 0 0 0-5-3z"/><path d="M12 4v17"/></svg> Knowledge Gap Bank',
    'Đồng bộ mục cần ôn từ Flashcard/Dictation hoặc nhập ghi chú của giáo viên.': 'Sync review items from Flashcard/Dictation or add teacher notes.',
    'Gắn mục ôn tập cho học viên': 'Assign review item to student',
    'Thêm hồ sơ học viên trước': 'Add a student profile first',
    'Loại lỗ hổng': 'Gap type',
    'Câu / chính tả': 'Sentence / spelling',
    'Ngữ pháp': 'Grammar',
    'Từ / câu / chủ điểm': 'Word / sentence / topic',
    'Đáp án / nghĩa / gợi ý': 'Answer / meaning / hint',
    'Ghi chú thêm': 'Additional notes',
    'Nội dung cần luyện': 'Content to practice',
    'Đáp án đúng, nghĩa hoặc gợi ý': 'Correct answer, meaning, or hint',
    'Nguồn, chủ điểm, lỗi học viên hay mắc': 'Source, topic, or recurring learner mistake',
    '＋ Thêm vào lộ trình': '＋ Add to learning path',
    '⟳ Đồng bộ lịch sử học': '⟳ Sync learning history',
    'Kho chưa có lỗi cần ôn. Chọn “Đồng bộ lịch sử học” hoặc thêm mục bên trên.': 'No review items yet. Select “Sync learning history” or add an item above.',
    '📦 Đóng gói & thương mại hóa': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg> Package & distribute',
    'Tạo một tệp HTML độc lập, có Flashcard, Dictation, bài tập vá lỗ hổng và màn hình kích hoạt.': 'Create a standalone HTML file with Flashcards, Dictation, gap exercises, and an activation screen.',
    'Mã kích hoạt (License Key)': 'Activation key (License Key)',
    'Ngày hết hạn': 'Expiration date',
    '📦 Xuất Gói Học Cá Nhân (.html)': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg> Export Personal Learning Pack (.html)',
    'Tệp xuất chứa nội dung học đã chọn và chạy độc lập, không cần kết nối Tracker. Khóa phía trình duyệt phù hợp cấp quyền cơ bản; không thể chống sửa mã nguồn khi phát hành HTML tĩnh.': 'The exported file contains selected learning content and runs without the Tracker. Browser-side licensing provides basic access control and cannot prevent source-code edits in a static HTML file.',
    '📊 Báo cáo tiến độ phụ huynh': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/></svg> Parent progress report',
    'Xem trước mức độ hoàn thành, điểm yếu đã cải thiện và nhận xét giáo viên.': 'Preview completion, improved areas, and teacher comments.',
    '🖨 In báo cáo': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg> Print report',
    '📋 Copy gửi Zalo': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> Copy for Zalo',
    'Tạo hồ sơ học viên để xem trước báo cáo.': 'Create a student profile to preview the report.',
    'Hãy tạo và chọn hồ sơ học viên trước.': 'Create and select a student profile first.',
    'Hãy nhập Mã Kích Hoạt và Ngày Hết Hạn.': 'Enter an activation key and expiration date.',
    'Đã tạo gói học cho ': 'Personal learning pack created for ',
    ' thẻ từ · ': ' vocabulary cards · ',
    ' câu nghe · ': ' dictation sentences · ',
    ' bài vá lỗ hổng.': ' gap exercises.',
    'Mở khóa gói học': 'Unlock your learning pack',
    'Gói học đã hết hạn': 'Learning pack expired',
    'Gói học đã hết hạn. Vui lòng liên hệ giáo viên để gia hạn.': 'This learning pack has expired. Contact your teacher to renew it.',
    'Nhập mã kích hoạt do giáo viên cấp. Gói học này dành riêng cho ': 'Enter the activation key provided by your teacher. This learning pack was created for ',
    '. Hạn sử dụng: ': '. Valid until: ',
    'không xác định': 'not specified',
    'Mã kích hoạt chưa chính xác.': 'The activation key is incorrect.',
    'Mã kích hoạt được xác thực trên thiết bị này. Hãy liên hệ giáo viên nếu cần cấp lại quyền truy cập.': 'The activation key is verified on this device. Contact your teacher if you need access restored.',
    'Tiến độ luyện tập': 'Practice progress',
    ' hoạt động hoàn thành · ': ' activities complete · ',
    ' · ': ' · ',
    'Tạo gói học cá nhân': 'Create a personal learning pack',
    'Gói học cá nhân · ': 'Personal learning pack · ',
    'Cá nhân hóa & Học viên': 'Student & Personalization',
    'Henry AI Studio': 'HENRY EDUTECH',
    '📥 Trạm Nạp Nguyên Liệu Thô · Chuẩn hóa & Phân tầng': '📥 Raw Content Hub · Normalize & Organize',
    'Nghe câu': 'Listen to sentence',
    'Lưu thay đổi': 'Save changes',
    'Sửa': 'Edit',
    'Đã cải thiện': 'Improved',
    'Cần ôn': 'Needs review',
    'Chưa gán': 'Unassigned',
    'Đã nhớ': 'Known',
    'Hãy tạo hồ sơ học viên trước khi thêm lỗ hổng vào lộ trình.': 'Create a student profile before adding a gap to a learning path.',
    'Đã lưu hồ sơ ': 'Profile saved for ',
    'Đã thêm mục ôn tập vào lộ trình.': 'Review item added to the learning path.',
    'Chưa có báo cáo để in.': 'No report to print.',
    'Chưa có nội dung báo cáo để sao chép.': 'No report content to copy.',
    'Đã sao chép báo cáo. Bạn có thể dán trực tiếp vào Zalo.': 'Report copied. You can paste it into Zalo.',
    'Không thể sao chép tự động. Hãy thử cấp quyền clipboard cho trình duyệt.': 'Could not copy automatically. Check the browser clipboard permission.',
    'Điểm yếu đã cải thiện': 'Areas improved',
    'Mục đang ôn tập': 'Items under review',
    'Mức độ hoàn thành': 'Completion',
    'Chưa cập nhật mục tiêu.': 'No goal provided.',
    'Chưa có nhận xét.': 'No comments yet.',
    'Các điểm tiến bộ sẽ xuất hiện khi giáo viên đánh dấu lỗ hổng đã cải thiện.': 'Improvements will appear when the teacher marks a knowledge gap as improved.',
    'HENRY EDUTECH · BÁO CÁO HỌC TẬP': 'HENRY EDUTECH · LEARNING PROGRESS REPORT',
    'Báo cáo cá nhân hóa': 'Personalized progress report',
    'Báo cáo được tổng hợp từ hồ sơ và đánh giá của giáo viên trên thiết bị này.': 'This report is based on the student profile and teacher assessments saved on this device.',
    'CHỌN UNIT HỌC TẬP (1 - 12):': 'CHOOSE A STUDY UNIT (1–12):',
    'Chọn Unit Học Tập (1 - 12):': 'Choose a Study Unit (1–12):',
    'Tổng số từ:': 'Total words:',
    'Trộn thẻ': 'Shuffle cards',
    'Đặt lại': 'Reset order',
    'Nghĩa tiếng Việt': 'Vietnamese meaning',
    'NGHĨA TIẾNG VIỆT': 'VIETNAMESE MEANING',
    'CÂU VÍ DỤ': 'EXAMPLE',
    'Câu ví dụ': 'Example sentence',
    'Khối 6': 'Grade 6',
    'Khối 7': 'Grade 7',
    'Khối 8': 'Grade 8',
    'Khối 9': 'Grade 9',
    'Khối 10': 'Grade 10',
    'Khối 11': 'Grade 11',
    'Khối 12': 'Grade 12',
    'Studio Workspace': 'Studio Workspace',
    'Flashcard Studio Pro • Smart vocabulary & pronunciation practice': 'Flashcard Studio Pro • Smart vocabulary & pronunciation practice',
    'HENRY EDUTECH': 'HENRY EDUTECH',
    'Nghe phát âm từ mới': 'Listen to word pronunciation',
    'Nghe câu ví dụ': 'Listen to example sentence',
    '📝 Cần ôn lại': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/></svg> Needs review',
    '✓ Đã nhớ': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> I know this',
    'Đang cập nhật nội dung': 'Content coming soon',
    'Từ vựng cho ': 'Vocabulary for ',
    ' sẽ sớm được cập nhật đầy đủ trong phiên bản tiếp theo.': ' will be added in a future update.',
    'Giọng đọc:': 'Voice:',
    'Anh - Mỹ (en-US)': 'American English (en-US)',
    'Anh - Anh (en-GB)': 'British English (en-GB)',
    'ElevenLabs API:': 'ElevenLabs API:',
    'Xóa Key': 'Clear key',
    'Tốc độ:': 'Speed:',
    'Rất chậm': 'Very slow',
    'Chậm': 'Slow',
    'Chuẩn': 'Normal',
    'Nhanh': 'Fast',
    'Bài luyện nghe': 'Listening lesson',
    'CHỌN BÀI LUYỆN NGHE:': 'CHOOSE A LISTENING LESSON:',
    'Đọc ngắt cụm (Chunking)': 'Chunked playback',
    'Chế độ:': 'Mode:',
    'Từng câu': 'Sentence by sentence',
    'Từng đoạn': 'Paragraph by paragraph',
    'Đọc cả dấu câu': 'Read punctuation',
    '➕ Nhập dữ liệu bài nghe trực tiếp': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg> Add listening material',
    '💾 Xuất file data-dictation.js': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg> Export data-dictation.js',
    'Danh sách bài nghe': 'Listening lessons',
    '✍️ Nhập / Cập nhật bài nghe trực tiếp': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></svg> Add / update a listening lesson',
    '✕ Đóng': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg> Close',
    'Tên bài học / Unit:': 'Lesson / Unit title:',
    'Nội dung bài nghe tiếng Anh:': 'English listening text:',
    'Dùng dòng trống để phân tách các đoạn; nếu không có dòng trống, mỗi dòng là một đoạn. Câu trong đoạn được tách theo dấu . ? !. Nội dung sau dấu | sẽ tự động được bỏ.': 'Use a blank line to separate paragraphs; without blank lines, each line is a paragraph. Sentences are split at . ? !. Text after | is discarded.',
    '✔ Lưu & Tạo bài nghe ngay': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> Save & create lesson',
    'Xóa bài tự nhập': 'Delete custom lessons',
    '◀ Câu trước': '◀ Previous sentence',
    'Câu tiếp ▶': 'Next sentence ▶',
    '📚 Phụ lục mở rộng (Tìm hiểu chuyên sâu)': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M12 7v14"/><path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13"/><path d="M3 18a2 2 0 0 0 2 2h3a4 4 0 0 1 4 2 4 4 0 0 1 4-2h3a2 2 0 0 0 2-2z"/></svg> Extended appendix',
    '🔊 Nghe câu này (Phím Ctrl)': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9.5 9.5 0 0 1 0 13"/></svg> Play this sentence (Ctrl)',
    '🔊 Nghe đoạn này (Phím Ctrl)': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9.5 9.5 0 0 1 0 13"/></svg> Play this paragraph (Ctrl)',
    '📖 Đọc cả bài': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M12 7v14"/><path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13"/><path d="M3 18a2 2 0 0 0 2 2h3a4 4 0 0 1 4 2 4 4 0 0 1 4-2h3a2 2 0 0 0 2-2z"/></svg> Play entire lesson',
    'Mẹo: Nhấn phím ': 'Tip: Press ',
    ' bất cứ lúc nào để nghe lại': ' at any time to listen again',
    'GÕ LẠI CHÍNH XÁC CÂU BẠN VỪA NGHE:': 'TYPE THE SENTENCE YOU JUST HEARD:',
    'GÕ LẠI CHÍNH XÁC ĐOẠN BẠN VỪA NGHE:': 'TYPE THE PARAGRAPH YOU JUST HEARD:',
    '✔ Kiểm tra đáp án': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> Check answer',
    '💡 Gợi ý từ tiếp theo': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5A5.5 5.5 0 1 0 7.5 11.5c.8.8 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/></svg> Hint: next word',
    '👁 Hiện đáp án': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg> Show answer',
    '↺ Làm lại': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/></svg> Try again',
    'KẾT QUẢ CHI TIẾT:': 'DETAILED RESULTS:',
    'ĐÁP ÁN CHUẨN:': 'CORRECT ANSWER:',
    'Cài đặt giọng đọc': 'Voice settings',
    'ElevenLabs API Key:': 'ElevenLabs API key:',
    'Dán API Key...': 'Paste API key...',
    'Chọn giọng đọc': 'Choose a voice',
    'Tốc độ đọc': 'Playback speed',
    'Chế độ luyện nghe': 'Listening mode',
    'Phụ lục mở rộng': 'Extended appendix',
    'Nhập câu tiếng Anh vào đây...': 'Type the English sentence here...',
    'Nhập nội dung bài nghe tiếng Anh.': 'Enter English listening content.',
    'Không tìm thấy câu tiếng Anh trong nội dung đã nhập.': 'No English sentences found in the provided content.',
    'Đã lưu bài nghe vào localStorage và sẵn sàng luyện tập.': 'Lesson saved in localStorage and ready to practice.',
    'Đã dừng đọc': 'Playback stopped',
    'Sẵn sàng': 'Ready',
    'Không lưu được lịch sử lỗi': 'Could not save mistake history',
    'Không lưu được cài đặt': 'Could not save settings',
    'Đã xóa Key': 'Key cleared',
    'Đang dùng giọng đọc dự phòng trên trình duyệt': 'Using browser voice fallback',
    'Đã lưu bài nghe': 'Listening lesson saved',
    'Thiết lập đề kiểm tra': 'Exam settings',
    'Chọn cấu trúc đề, phạm vi kiến thức và số mã đề cần tạo.': 'Choose the exam structure, content range, and number of versions.',
    'Loại đề': 'Exam type',
    'Kiểm tra 15 phút': '15-minute test',
    'Kiểm tra 60 phút': '60-minute test',
    'Đề kiểm tra học kỳ': 'Semester exam',
    'Phạm vi / Unit': 'Scope / Unit',
    'Số mã đề': 'Number of versions',
    'Trường / đơn vị': 'School / organization',
    'Tên trường': 'School name',
    'Lớp': 'Class',
    'Ví dụ: 8A1': 'e.g. 8A1',
    'Kho câu hỏi / ngữ liệu thô (Direct Input)': 'Raw question / passage bank (Direct Input)',
    '📚 Phụ lục mở rộng (Tìm hiểu chuyên sâu)': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M12 7v14"/><path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13"/><path d="M3 18a2 2 0 0 0 2 2h3a4 4 0 0 1 4 2 4 4 0 0 1 4-2h3a2 2 0 0 0 2-2z"/></svg> Extended appendix',
    'Nhập mỗi câu hỏi trên một dòng, dùng dấu ': 'Enter one question per line and use ',
    ' để ngăn cách: Câu hỏi | A. lựa chọn | B. lựa chọn | C. lựa chọn | D. lựa chọn | Đáp án | Giải thích.': ' to separate fields: Question | A. choice | B. choice | C. choice | D. choice | Answer | Explanation.',
    '[Phát âm]': '[Pronunciation]',
    '[Trọng âm]': '[Word stress]',
    '[Ngữ pháp - Từ vựng]': '[Grammar - Vocabulary]',
    '[Đoạn đọc]': '[Reading passage]',
    '[Đọc hiểu]': '[Reading comprehension]',
    '[Viết lại câu]': '[Sentence transformation]',
    'Phát âm': 'Pronunciation',
    'Trọng âm': 'Word stress',
    'Ngữ pháp - Từ vựng': 'Grammar - Vocabulary',
    'Đọc hiểu': 'Reading comprehension',
    'Viết lại câu': 'Sentence transformation',
    'Đoạn đọc': 'Reading passage',
    'Hiển thị đáp án và giải thích trên đề / bản Word': 'Show answers and explanations on the exam / Word document',
    'Tạo đề & trộn mã đề': 'Generate & shuffle exam versions',
    'In đề': 'Print exam',
    'Xuất Word': 'Export to Word',
    'Dữ liệu Unit được lấy từ kho từ vựng nếu có; Direct Input có thể bổ sung hoặc thay thế từng phần.': 'Unit data is loaded from the vocabulary bank when available; Direct Input can add or replace sections.',
    'Bản xem trước đề thi': 'Exam preview',
    'Mỗi mã đề được trộn thứ tự câu hỏi và lựa chọn.': 'Question and answer-choice order is shuffled for each version.',
    'Chọn loại đề và nhấn ': 'Choose an exam type and select ',
    ' để tạo bản xem trước. Nội dung đề được xử lý cục bộ trong trình duyệt.': ' to preview it. Exam content is processed locally in your browser.',
    'Tài liệu do giáo viên tạo cần được rà soát trước khi phát hành chính thức.': 'Teacher-created materials should be reviewed before official distribution.',
    'Số mã đề cần nằm trong khoảng 1 đến 10.': 'The number of versions must be between 1 and 10.',
    'Không đọc được dữ liệu từ vựng đồng bộ.': 'Could not read synced vocabulary data.',
    'Không đọc được dữ liệu từ vựng; đề mẫu vẫn có thể tạo bằng ngân hàng câu hỏi tích hợp.': 'Could not load synced vocabulary; sample exams can still be generated from the built-in question bank.',
    'Đã tạo ': 'Generated ',
    ' mã đề (': ' exam versions (',
    ' mục Direct Input được nhận diện.': ' Direct Input items recognized.',
    'Đang dùng ngân hàng mẫu và dữ liệu Unit.': 'Using the sample bank and Unit data.',
    'Đáp án:': 'Answer:',
    'Giải thích:': 'Explanation:',
    'Câu ': 'Question ',
    'Họ và tên:': 'Full name:',
    'Điểm:': 'Score:',
    'Số báo danh:': 'Candidate number:',
    'TRƯỜNG:': 'SCHOOL:',
    'ĐỀ KIỂM TRA MÔN TIẾNG ANH': 'ENGLISH TEST',
    'Thời gian làm bài: ': 'Time allowed: ',
    ' phút': ' minutes',
    'Mã đề:': 'Form:',
    'Hãy chọn ': 'Please choose ',
    'Lỗi: ': 'Error: ',
    'Không thể ': 'Unable to ',
    'Không tìm thấy ': 'Could not find ',
    'Đã lưu ': 'Saved ',
    'Đã xóa ': 'Deleted ',
    'Đang tải ': 'Loading ',
    'Tiếp tục': 'Continue',
    'Đóng': 'Close',
    'Lưu': 'Save',
    'Mở liên kết': 'Open link',
    'In': 'Print',
    'Gửi': 'Send',
    'Chọn': 'Select',
    'Unit ': 'Unit ',
    'Bài ': 'Lesson ',
    'Câu trước': 'Previous',
    'Câu tiếp': 'Next',
    'Trước': 'Previous',
    'Sau': 'Next',
    'Đang dùng': 'Using',
    'Điểm:': 'Score:',
    'Đáp án: ': 'Answer: ',
    'Giải thích: ': 'Explanation: ',
    'HENRY EDUTECH | Cá nhân hóa & Học viên': 'HENRY EDUTECH | Student & Personalization',
    'Flashcard Từ Vựng Tiếng Anh 8 • Global Success': 'Grade 8 English Vocabulary Flashcards • Global Success',
    'HENRY EDUTECH | Flashcard Từ Vựng Tiếng Anh 8': 'HENRY EDUTECH | Grade 8 Vocabulary Flashcards',
    'HENRY EDUTECH | Dictation Studio Pro': 'HENRY EDUTECH | Dictation Studio Pro',
    'HENRY EDUTECH | Exam Generator': 'HENRY EDUTECH | Exam Generator',
    'Trình tạo đề kiểm tra Tiếng Anh': 'English Exam Generator',
    'BẢN IN A4 · WORD .DOC': 'A4 PRINT · WORD .DOC',
    'Ví dụ: Nguyễn Minh Anh': 'e.g. Alex Morgan',
    'Ví dụ: Tiếng Anh 8 · A2': 'e.g. Grade 8 English · A2',
    'Ví dụ: Tự tin nghe hiểu và mở rộng vốn từ theo chủ đề': 'e.g. Improve listening confidence and topic-based vocabulary',
    'Mỗi dòng một từ, câu hoặc chủ điểm cần ôn': 'Enter one word, sentence, or topic per line',
    'Nhận xét ngắn cho phụ huynh': 'Brief feedback for parents',
    'Hãy chọn học viên': 'Select a student',
    'Tất cả học viên': 'All students',
    'Chưa có học viên': 'No students yet',
    'Chưa có lỗi cần ôn': 'No mistakes to review',
    'Ôn lại': 'Review again',
    'Xóa mục này?': 'Delete this item?',
    'Xóa hồ sơ ': 'Delete profile ',
    '? Các mục ôn tập sẽ được giữ lại ở trạng thái chưa gán.': '? Review items will remain and become unassigned.',
    'Chọn bài học': 'Choose a lesson',
    'Chọn Unit': 'Choose a Unit',
    'Tổng hợp / Tự nhập': 'All / Custom input',
    'Vui lòng nhập tên Unit / bài học.': 'Enter a Unit / lesson title.',
    'Vui lòng nhập nội dung bài nghe tiếng Anh.': 'Enter the English listening text.',
    'Xóa tất cả bài nghe tự nhập khỏi thiết bị này?': 'Delete all custom listening lessons from this device?',
    'Không thể đọc dữ liệu bài nghe đã lưu. Vui lòng kiểm tra bộ nhớ trình duyệt.': 'Could not read saved listening data. Check browser storage.',
    'Không thể lưu bài nghe vào localStorage. Hãy kiểm tra dung lượng hoặc cài đặt trình duyệt.': 'Could not save the lesson to localStorage. Check storage space or browser settings.',
    'Không thể phát âm thanh: ': 'Could not play audio: ',
    'Trình duyệt của bạn không hỗ trợ Web Speech API.': 'Your browser does not support the Web Speech API.',
    'Không thể lưu trạng thái ôn từ vựng. Hãy kiểm tra bộ nhớ trình duyệt.': 'Could not save vocabulary review progress. Check browser storage.',
    'Vui lòng nhập tên Unit / bài học.': 'Enter a Unit / lesson title.',
    'Vui lòng nhập nội dung bài nghe tiếng Anh.': 'Enter the English listening text.',
    'Chưa có bài nghe tự nhập để xóa.': 'There are no custom listening lessons to delete.',
    'Tải dữ liệu': 'Load data',
    'Xóa sạch API Key đã lưu': 'Clear the saved API key',
    'Trộn ngẫu nhiên danh sách thẻ': 'Shuffle the card list',
    'Khôi phục thứ tự gốc': 'Restore original order',
    'Đã lưu trạng thái ôn từ vựng': 'Vocabulary review progress saved',
    'Chưa có dữ liệu từ vựng': 'No vocabulary data available',
    'Chưa chọn Unit': 'No Unit selected',
    'Từ mới': 'New word',
    'Nghĩa': 'Meaning',
    'Từ vựng theo Unit': 'Vocabulary by Unit',
    '✍️ Nhập / Cập nhật bài nghe trực tiếp': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></svg> Add / update listening material',
    '🎧 Luyện nghe chép chính tả': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M21 14h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z"/><path d="M3 14v-2a9 9 0 0 1 18 0v2"/></svg> Listening and dictation practice',
    '📚 Chọn bài luyện nghe': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M12 7v14"/><path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13"/><path d="M3 18a2 2 0 0 0 2 2h3a4 4 0 0 1 4 2 4 4 0 0 1 4-2h3a2 2 0 0 0 2-2z"/></svg> Choose a listening lesson',
    'Câu trả lời chưa chính xác.': 'The answer is not correct.',
    'Đáp án chính xác!': 'Correct answer!',
    'Bạn đã hoàn thành bài luyện nghe.': 'You have completed the listening practice.',
    'Không có dữ liệu để hiển thị.': 'No data to display.',
    'Chọn cấu trúc đề, phạm vi kiến thức và số mã đề cần tạo.': 'Choose the exam structure, content range, and number of versions.',
    'Bản in A4': 'A4 print layout',
    'Tổng hợp / Tự nhập': 'All / Custom input',
    'Đã đồng bộ': 'Synced',
    'Chưa đồng bộ': 'Not synced',
    'Hãy chọn một học viên trước.': 'Select a student first.',
    'Lỗi đọc dữ liệu': 'Error reading data',
    'Không thể tạo tệp HTML. Vui lòng thử lại và kiểm tra dung lượng trình duyệt.': 'Could not create the HTML file. Try again and check browser storage.',
    'Gói học cá nhân': 'Personal learning pack',
    'Mã kích hoạt chưa chính xác.': 'The activation key is incorrect.',
    'Hết hạn: ': 'Expires: ',
    'Đã cải thiện': 'Improved',
    'Cần ôn': 'Needs review',
    'Ví dụ: HENRY-MA-2026': 'e.g. HENRY-MA-2026',
    'Đã đồng bộ ': 'Synced ',
    ' mục lịch sử từ Flashcard và Dictation. Gán từng mục cho học viên để cá nhân hóa.': ' learning history items from Flashcard and Dictation. Assign each item to a student to personalize their path.',
    'Đang đồng bộ lịch sử học...': 'Syncing learning history...',
    'Không tìm thấy mục lịch sử mới.': 'No new learning history items found.',
    'Lỗi lưu trữ': 'Storage error',
    'Hãy nhập nội dung cần ôn.': 'Enter the content to review.',
    'Đã thêm mục ôn tập vào lộ trình.': 'Review item added to the learning path.',
    'Không thể tạo gói học': 'Could not create the learning pack',
    'Không thể lưu hồ sơ': 'Could not save the profile',
    'Không thể lưu lỗ hổng': 'Could not save the knowledge gap',
    'Chưa có mục ôn tập nào.': 'No review items yet.',
    'Ngày hết hạn': 'Expiration date',
    'Mã kích hoạt': 'Activation key',
    'Cá nhân hóa lộ trình': 'Personalize the learning path',
    'HENRY EDUTECH · PERSONAL LEARNING PACK': 'HENRY EDUTECH · PERSONAL LEARNING PACK',
    'hoàn thành': 'complete',
    'mục cần ôn': 'items to review',
    'Tiến độ ': 'Progress ',
    'Điều hướng chính': 'Main navigation',
    'Các module': 'Modules',
    'Nhập tên Unit và nội dung để xem dữ liệu sau khi chuẩn hóa.': 'Enter a Unit title and content to preview normalized data.',
    'Ví dụ: Unit 4: Our Customs and Traditions': 'e.g. Unit 4: Our Customs and Traditions',
    'Sarah (Nữ Mỹ - Nhẹ nhàng, tự nhiên)': 'Sarah (US female - gentle, natural)',
    'Jessica (Nữ Mỹ - Thân thiện, biểu cảm)': 'Jessica (US female - friendly, expressive)',
    'Alice (Nữ Anh - Rõ ràng, chuẩn sư phạm)': 'Alice (UK female - clear, teacher-friendly)',
    'Sarah (Nữ Mỹ - Tự nhiên)': 'Sarah (US female - natural)',
    'Jessica (Nữ Mỹ - Biểu cảm)': 'Jessica (US female - expressive)',
    'Alice (Nữ Anh - Sư phạm)': 'Alice (UK female - educator)',
    'Eric (Nam Mỹ - Truyền cảm)': 'Eric (US male - expressive)',
    'George (Nam Anh - Ấm áp, trầm ổn)': 'George (UK male - warm, composed)',
    'George (Nam Anh - Ấm áp)': 'George (UK male - warm)',
    'Nữ Mỹ': 'US female',
    'Nam Mỹ': 'US male',
    'Nữ Anh': 'UK female',
    'Nam Anh': 'UK male',
    'Vừa': 'Medium',
    'Ngắt nhịp cụm': 'Chunked playback',
    'Dữ liệu bài tự nhập được lưu trên thiết bị này': 'Custom listening content is saved on this device',
    'Luyện nghe chép chính tả thông minh': 'Smart listening and dictation practice',
    'Ví dụ: Unit 4: Ethnic Groups of Viet Nam': 'e.g. Unit 4: Ethnic Groups of Viet Nam',
    'THEO DÕI HỌC VIÊN': 'STUDENT TRACKER',
    'HENRY EDUTECH • Flashcard Từ Vựng Tiếng Anh 8 · Thiết kế chuyên biệt cho Global Success': 'HENRY EDUTECH • Grade 8 English Vocabulary Flashcards · Designed for Global Success',
    'Chủ ngữ ngôi thứ ba số ít dùng goes.': 'Use goes with a third-person singular subject.',
    'Dán đoạn văn đọc hiểu tại đây. Có thể đặt câu hỏi trong phần [Reading comprehension].': 'Paste the reading passage here. Add questions under [Reading comprehension].',
    'Dán đoạn văn đọc hiểu tại đây.': 'Paste the reading passage here.',
    'Có thể đặt câu hỏi trong phần': 'You can add questions under',
    'Hướng dẫn:': 'Instructions:',
    'Làm bài trực tiếp trên đề hoặc giấy kiểm tra. Với câu trắc nghiệm, chọn một đáp án đúng nhất. Phần viết trình bày câu trả lời đầy đủ.': 'Complete the test directly on the paper or a separate answer sheet. For multiple-choice questions, select the single best answer. Write full answers for written questions.',
    'PHÁT ÂM': 'PRONUNCIATION',
    'TRỌNG ÂM': 'WORD STRESS',
    'NGỮ PHÁP - TỪ VỰNG': 'GRAMMAR - VOCABULARY',
    'ĐỌC HIỂU': 'READING COMPREHENSION',
    'VIẾT LẠI CÂU': 'SENTENCE TRANSFORMATION',
    'Hết': 'End',
    'Chưa có nội dung xem trước.': 'No preview content yet.',
    'Từ tiếng Anh | phiên âm | nghĩa tiếng Việt | câu ví dụ\ncustom | /ˈkʌstəm/ | phong tục | We have a custom of visiting our grandparents.': 'English word | phonetic transcription | Vietnamese meaning | example sentence\ncustom | /ˈkʌstəm/ | custom | We have a custom of visiting our grandparents.',
    'Ví dụ: Unit 4 - Past Simple': 'e.g. Unit 4 - Past Simple',
    'Giải thích đáp án.': 'Explain the answer.',
    'Đáp án: I have not seen him for two years.': 'Answer: I have not seen him for two years.',
    '✓ Đã ghi nhận cần ôn': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> Review marked',
    'Đúng': 'Correct',
    'Từ thừa': 'Extra word',
    'Từ tiếp theo: ': 'Next word: ',
    'Dừng đọc': 'Stop playback',
    'ElevenLabs • Đã lưu cache': 'ElevenLabs • Cached',
    'ElevenLabs • Đang hoạt động': 'ElevenLabs • Active',
    'Đang tạo giọng đọc...': 'Generating voice...',
    'Dự phòng giọng trình duyệt (11Labs hết hạn/lỗi)': 'Browser voice fallback (ElevenLabs expired or unavailable)',
    'Không xóa được Key': 'Could not clear the key',
    'Không đọc được dữ liệu đề thi đồng bộ từ localStorage.': 'Could not read synced exam data from localStorage.',
    'Đã nạp ': 'Loaded ',
    ' chuyên đề / Unit từ dữ liệu localStorage và tệp nguồn.': ' topics / Units from localStorage and source files.',
    '📘 Cẩm Nang Tham Chiếu Tổng Quát (Master Blueprint)': '📘 General Reference Guide (Master Blueprint)',
    'Tra cứu các trụ cột học thuật, phân tầng năng lực, vận hành và phòng vệ rủi ro.': 'Explore academic principles, proficiency levels, operations, and risk safeguards.',
    'Mở cẩm nang': 'Open the guide',
    'Tìm kiếm thông minh': 'Smart search',
    'Tìm Krashen, i+1, CEFR, IELTS, bản quyền...': 'Search Krashen, i+1, CEFR, IELTS, copyright...',
    'Cấp độ': 'Level',
    'Tất cả cấp độ': 'All levels',
    'Phương pháp / chủ đề': 'Method / topic',
    'Tất cả chủ đề': 'All topics',
    'Mục tiêu kép ESL': 'Dual ESL goals',
    'Vận hành': 'Operations',
    'Phòng vệ rủi ro': 'Risk safeguards',
    'Gợi ý từ khóa tra cứu nhanh': 'Quick search suggestions',
    'Không tìm thấy chủ đề phù hợp với bộ lọc.': 'No topics match these filters.',
    'Nguồn tham khảo:': 'References:',
    'A0 là nhãn chẩn đoán nội bộ/tiền-A1, không phải bậc CEFR chính thức. Các giai đoạn IELTS là lộ trình nội bộ, không quy đổi cứng sang CEFR hoặc band score. Khung rủi ro không thay thế tư vấn pháp lý.': 'A0 is an internal pre-A1 diagnostic label, not an official CEFR level. IELTS stages are internal pathways, not fixed CEFR or band-score equivalents. The risk framework is not legal advice.',
    '☁️ Xuất Gói Đồng Bộ (Publish Bundle)': '☁️ Export Sync Bundle',
    '🎨 Trạm Gọi Tài Liệu Canva Tức Thì': '🎨 Instant Canva Resource Station',
    'Thêm, sửa, xóa, phân loại, tìm nhanh và trình chiếu học liệu Canva ngay trong HENRY EDUTECH; các liên kết khác vẫn được hỗ trợ.': 'Add, edit, delete, tag, find, and present Canva resources inside HENRY EDUTECH; other link types are still supported.',
    '🔗 Kho Liên Kết Chỉ Định (Smart Link Hub)': '🔗 Curated Link Hub (Smart Link Hub)',
    'Lưu nhanh tài liệu Drive, Canva, Audio/Video và ghi chú chuyên môn trên thiết bị này.': 'Save Drive, Canva, audio/video resources, and professional notes on this device.',
    'Tên tài liệu': 'Resource title',
    'Ví dụ: Audio luyện nghe Unit 3': 'e.g. Unit 3 listening audio',
    'Đường dẫn (URL)': 'Link (URL)',
    'Phân loại': 'Category',
    'Ghi chú chuyên môn': 'Teaching notes',
    'Mục tiêu, cấp độ, cách dùng trong buổi học...': 'Goal, level, or how to use it in a lesson...',
    'Thẻ phân loại nhanh (có thể chọn nhiều)': 'Quick tags (select multiple)',
    'Thẻ phân loại nhanh': 'Quick resource tags',
    '＋ Thêm liên kết': '＋ Add link',
    '💾 Cập nhật liên kết': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg> Update link',
    'Hủy sửa': 'Cancel edit',
    '▶ Trình chiếu ngay': '▶ Present now',
    '↗ Mở tab Canva': '↗ Open Canva tab',
    'Sửa': 'Edit',
    'Lọc liên kết đã lưu...': 'Filter saved links...',
    'Lọc liên kết đã lưu': 'Filter saved links',
    'Lọc theo thẻ': 'Filter by tag',
    'Tất cả thẻ': 'All tags',
    'Lọc theo phân loại': 'Filter by category',
    'Tất cả loại': 'All categories',
    'Khác': 'Other',
    'Chưa có liên kết nào. Thêm liên kết đầu tiên ở phía trên.': 'No links saved yet. Add your first link above.',
    'Không có liên kết khớp với bộ lọc.': 'No links match these filters.',
    'Xóa liên kết': 'Delete link',
    'Mở': 'Open',
    'Đã xóa liên kết đã lưu.': 'Saved link deleted.',
    'Không thể cập nhật kho liên kết trong localStorage.': 'Could not update the link hub in localStorage.',
    'Không thể đọc kho liên kết; dữ liệu lưu có thể bị lỗi hoặc trình duyệt chặn localStorage.': 'Could not read the link hub; saved data may be invalid or the browser may block localStorage.',
    'Vui lòng nhập tên tài liệu.': 'Enter a resource title.',
    'URL không hợp lệ. Chỉ chấp nhận liên kết HTTP hoặc HTTPS.': 'Invalid URL. Only HTTP or HTTPS links are accepted.',
    'Hãy chọn một phân loại hợp lệ.': 'Select a valid category.',
    'URL không được chứa thông tin đăng nhập.': 'URLs must not contain login credentials.',
    'Đã lưu liên kết trên thiết bị này.': 'Link saved on this device.',
    'Đã cập nhật liên kết.': 'Link updated.',
    'Thẻ phân loại không hợp lệ.': 'Invalid resource tag.',
    'Canva cần đường dẫn HTTPS hợp lệ từ canva.com.': 'Canva links must be valid HTTPS URLs from canva.com.',
    'Không thể lưu kho liên kết trong localStorage.': 'Could not save the link hub in localStorage.',
    'Không thể lưu khi dữ liệu kho liên kết hiện tại chưa đọc được; hãy sao lưu hoặc sửa dữ liệu trước.': 'Cannot save while the existing link hub data is unreadable. Back up or repair the data first.',
    'Không thể hiển thị liên kết vì dữ liệu đã lưu không đọc được.': 'Links cannot be displayed because the saved data could not be read.',
    '⛶ Toàn màn hình': '⛶ Full screen',
    'Đóng': 'Close',
    'Trình duyệt không cấp quyền toàn màn hình.': 'The browser did not allow full-screen mode.',
    'Không thể áp dụng Gói Đồng Bộ; dữ liệu trên thiết bị được giữ nguyên.': 'Could not apply the Sync Bundle; existing device data was preserved.',
    'Gói này chứa hồ sơ và dữ liệu học tập của học viên. Tệp sẽ chỉ được tải về, không tự tải lên. Chỉ đưa henry-cloud-sync.js lên kho GitHub riêng tư; không đăng dữ liệu cá nhân lên kho công khai hoặc Canva. Bạn muốn tiếp tục xuất?': 'This bundle contains student profiles and learning data. The file is downloaded only; nothing is uploaded automatically. Put henry-cloud-sync.js only in a private GitHub repository; do not publish personal data in a public repository or on Canva. Continue exporting?',
    'Đã xuất henry-cloud-sync.js; hãy lưu vào 00-TAI-NGUYEN-GOC để dùng trên thiết bị khác.': 'henry-cloud-sync.js was exported. Save it in 00-TAI-NGUYEN-GOC to use it on another device.',
    'Không thể xuất gói đồng bộ; hãy kiểm tra dữ liệu đã lưu và quyền tải tệp.': 'Could not export the sync bundle. Check saved data and browser download permissions.',
    '4 thư mục chuẩn hóa': '4 standardized folders',
    'Tài liệu và dữ liệu từ vựng': 'Vocabulary resources and data',
    'Audio, transcript và bài luyện nghe': 'Audio, transcripts, and listening practice',
    'Chuyên đề ngữ pháp và ngân hàng đề': 'Grammar topics and exam bank',
    'Ảnh, video, bài trình chiếu và thiết kế': 'Images, video, presentations, and designs',
    'Đường dẫn đầy đủ: ': 'Full path: ',
    'phương pháp': 'method',
    'tiếp thu': 'acquisition',
    'mục tiêu kép': 'dual goals',
    'phòng ban': 'departments'
    ,
    'Khối ': 'Grade ',
    ' (chưa có dữ liệu)': ' (no data yet)',
    'Chưa có thẻ nào.': 'No cards yet.',
    'Chưa có thẻ nào trong Unit này.': 'There are no cards in this Unit yet.',
    'Chưa nạp được dữ liệu gốc.': 'Original data has not been loaded.',
    '⚑ Cần ôn lại': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg> Needs review',
    'Thẻ từ vựng': 'Vocabulary cards',
    'Nghe phát âm từ: ': 'Listen to the pronunciation of: ',
    'Nghe phát âm ': 'Listen to the pronunciation of ',
    'Nhấn để xem câu ví dụ.': 'Click to see the example sentence.',
    ' thẻ': ' cards',
    '⏹ Dừng đọc': '<svg style="display:inline-block;vertical-align:-3px;margin-right:4px" class="sharp-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg> Stop',
    '◀ Đoạn trước': '◀ Previous paragraph',
    'Đoạn tiếp ▶': 'Next paragraph ▶',
    'Ôn từ vựng thông minh': 'Smart vocabulary review',
    'Phát âm chuẩn': 'Standard pronunciation',
    'Chọn Khối lớp': 'Choose grade',
    'Chọn unit học tập': 'Choose a study unit'
  };
  const replacementEntries = Object.entries(translations).sort((a, b) => b[0].length - a[0].length);
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();

  function translateValue(value) {
    const source = String(value);
    const trimmed = source.trim();
    if (!trimmed) return source;
    const exact = translations[trimmed];
    if (exact) return source.replace(trimmed, exact);
    let result = source;
    replacementEntries.forEach(([vietnamese, english]) => {
      if (vietnamese.length > 2 && result.indexOf(vietnamese) !== -1) {
        result = result.split(vietnamese).join(english);
      }
    });
    return result;
  }

  function isTranslatableText(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest('[data-no-translate],script,style,noscript,textarea,code,pre')) return false;
    return true;
  }

  function translateTextNode(node, language) {
    if (!isTranslatableText(node)) return;
    let state = originalText.get(node);
    if (!state || node.nodeValue !== state.translated) {
      state = { original: node.nodeValue, translated: node.nodeValue };
      originalText.set(node, state);
    }
    const next = language === 'en' ? translateValue(state.original) : state.original;
    if (next !== node.nodeValue) node.nodeValue = next;
    state.translated = next;
  }

  function translateAttribute(element, attribute, language) {
    if (!element.hasAttribute(attribute)) return;
    let state = originalAttributes.get(element);
    if (!state) {
      state = {};
      originalAttributes.set(element, state);
    }
    let attributeState = state[attribute];
    const current = element.getAttribute(attribute);
    if (!attributeState || current !== attributeState.translated) {
      attributeState = { original: current, translated: current };
      state[attribute] = attributeState;
    }
    const next = language === 'en' ? translateValue(attributeState.original) : attributeState.original;
    if (next !== current) element.setAttribute(attribute, next);
    attributeState.translated = next;
  }

  function translateSubtree(root, language) {
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root, language);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node, language);
    if (root.nodeType === Node.ELEMENT_NODE) {
      ['placeholder', 'title', 'aria-label', 'alt'].forEach((attribute) => translateAttribute(root, attribute, language));
      root.querySelectorAll('[placeholder],[title],[aria-label],[alt]').forEach((element) => {
        ['placeholder', 'title', 'aria-label', 'alt'].forEach((attribute) => translateAttribute(element, attribute, language));
      });
    } else {
      root.querySelectorAll('[placeholder],[title],[aria-label],[alt]').forEach((element) => {
        ['placeholder', 'title', 'aria-label', 'alt'].forEach((attribute) => translateAttribute(element, attribute, language));
      });
    }
  }

  function readLanguage() {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get('lang');
      if (fromUrl) return fromUrl.toLowerCase() === 'en' ? 'en' : 'vi';
    } catch (error) { /* fall back to stored language */ }
    try { return localStorage.getItem(storageKey) === 'en' ? 'en' : 'vi'; }
    catch (error) {
      console.error('Unable to read interface language preference:', error);
      return 'vi';
    }
  }

  let language = readLanguage();

  const languageStyle = document.createElement('style');
  languageStyle.textContent = '.henry-language-toggle{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;padding:7px 10px;border:1px solid #cbd5e1;border-radius:9px;color:#334155;background:#fff;font:700 12px/1.2 Inter,"Segoe UI",Arial,sans-serif;cursor:pointer;transition:background .15s,border-color .15s}.henry-language-toggle:hover{border-color:#6366f1;background:#eef2ff}.topbar-tools{display:flex;align-items:center;gap:12px}@media(max-width:640px){.topbar-tools{gap:7px}.henry-language-toggle{padding:6px 8px;font-size:11px}}';
  document.head.appendChild(languageStyle);

  const nativeAlert = window.alert.bind(window);
  const nativeConfirm = window.confirm.bind(window);
  window.alert = (message) => nativeAlert(language === 'en' ? translateValue(message) : message);
  window.confirm = (message) => nativeConfirm(language === 'en' ? translateValue(message) : message);

  function applyLanguage(nextLanguage) {
    language = nextLanguage === 'en' ? 'en' : 'vi';
    document.documentElement.lang = language;
    translateSubtree(document.documentElement, language);
    document.querySelectorAll('[data-language-toggle]').forEach((button) => {
      button.setAttribute('aria-label', language === 'en' ? 'Switch interface language' : 'Chuyển ngôn ngữ giao diện');
      button.setAttribute('title', language === 'en' ? 'Switch interface language' : 'Chuyển ngôn ngữ giao diện');
    });
  }

  function setLanguage(nextLanguage) {
    const value = nextLanguage === 'en' ? 'en' : 'vi';
    try { localStorage.setItem(storageKey, value); }
    catch (error) { console.error('Unable to save interface language preference:', error); }
    applyLanguage(value);
  }

  document.querySelectorAll('[data-language-toggle]').forEach((button) => {
    button.addEventListener('click', () => setLanguage(language === 'vi' ? 'en' : 'vi'));
  });
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey) applyLanguage(event.newValue === 'en' ? 'en' : 'vi');
  });
  const observer = new MutationObserver((records) => {
    records.forEach((record) => {
      if (record.type === 'characterData') translateTextNode(record.target, language);
      record.addedNodes.forEach((node) => translateSubtree(node, language));
    });
  });
  observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true });

  window.HenryI18n = { getLanguage: () => language, setLanguage };
  applyLanguage(language);
}());
