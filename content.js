export const normalizeLocale = value => value === 'en' ? 'en' : 'vi';
export function readLocale(storage) {
  try { return normalizeLocale(storage.getItem('minhvu-language')); } catch { return 'vi'; }
}

export const translations = {
  vi: {
    siteTitle: 'Minh Vũ — Hệ thống AI, Học máy & Thị giác máy tính',
    siteDescription: 'Portfolio kỹ thuật của Từ Hữu Minh Vũ: thị giác máy tính thời gian thực, học máy chống rò rỉ dữ liệu, AI Agent trên BigQuery và hệ thống phần mềm.',
    navWork: 'Dự án AI',
    navEngineering: 'Phần mềm',
    navAbout: 'Về mình',
    navContact: 'Liên hệ',
    skip: 'Đến nội dung',
    heroTitleLine1: 'Hệ thống AI',
    heroTitleLine2: 'và thị giác máy tính',
    heroTitle: 'Hệ thống AI và thị giác máy tính',
    heroBody: 'Từ Hữu Minh Vũ, sinh viên Công nghệ Thông tin Đại học Phenikaa. Tám hệ thống mã nguồn mở về thị giác máy tính thời gian thực, học máy chống rò rỉ dữ liệu và AI Agent thực thi trên BigQuery.',
    explore: 'Xem dự án AI',
    heroSecondary: 'Mở QueryPilot live',
    github: 'GitHub @thmvu',

    leadTitle: 'QueryPilot — Hỏi BigQuery bằng tiếng Việt',
    leadBody: 'Dự án nhóm 4 thành viên trên kho dữ liệu TheLook E-Commerce (>3,2 triệu dòng), nơi mình đảm nhận Tech Lead, DevOps và Core Backend (161 commit BE, 12 commit FE). Hệ thống dùng LangGraph, pgvector RAG, kiểm tra SQLGlot AST chỉ đọc và duyệt chi phí HITL theo BigQuery dry_run.',
    leadMetric1Value: '83.6%',
    leadMetric1Label: 'EX trên 110 câu hỏi tiếng Việt',
    leadMetric2Value: '90.6%',
    leadMetric2Label: 'Consistency@3 · Faithfulness 0.986',
    leadMetric3Value: '10/10 · 852',
    leadMetric3Label: 'OWASP LLM bị chặn · Pytest BE',
    leadNote: 'Báo cáo ghi nhận trung thực EX 83,6% thấp hơn mục tiêu 85% (đa số lệch do trả thêm cột hạng) và nhóm chủ động bỏ tầng dbt để giữ kiến trúc gọn trong 18 ngày.',
    leadReadCase: 'Đọc hồ sơ QueryPilot',
    leadOpenLive: 'Mở bản chạy thật',

    compareTitle: 'Thị giác thời gian thực dưới giới hạn phần cứng',
    compareIntro: 'So sánh hai bài toán thị giác: một hệ thống phân bổ 6 mô hình trong 4 GB VRAM GPU, hệ thống kia xử lý 21 điểm khớp tay ngay trên trình duyệt để giảm độ trễ.',
    compareSwitchLabel: 'Chọn hệ thống thị giác để so sánh',
    compareTabTraffic: 'AI Traffic Monitor (ITS Pro)',
    compareTabVsl: 'Vietnamese Sign Language Platform',
    compareSpecBudget: 'Ràng buộc chính',
    compareSpecMechanism: 'Cơ chế xử lý lõi',
    compareSpecRuntime: 'Kiến trúc vận hành',
    compareTrafficSummary: 'Phát hiện vượt đèn đỏ, không đội mũ bảo hiểm và đọc biển số qua WebSocket trên GPU phổ thông 4 GB VRAM. SAM2 tách đa giác vạch dừng ở các frame đầu (Magic Frame) rồi giải phóng ngay khỏi bộ nhớ.',
    compareTrafficBudget: '4 GB VRAM (RTX 3050) cho chuỗi 6 mô hình YOLO11 + SAM2 + RapidOCR',
    compareTrafficMechanism: 'Kiểm chứng mật độ màu HSV vùng đèn đỏ và điểm tiếp xúc bánh xe (Bottom-Edge) thay vì tâm hộp',
    compareTrafficRuntime: 'FastAPI WebSocket + React 19 và chế độ Streamlit Desktop, tự xuất ảnh bằng chứng + CSV',
    compareVslSummary: 'Nền tảng học ngôn ngữ ký hiệu Việt Nam tích hợp nhận diện cử chỉ qua webcam. MediaPipe chạy trực tiếp trên trình duyệt trích xuất 21 khớp tay bất biến khoảng cách gửi về dịch vụ LSTM.',
    compareVslBudget: '21 điểm khớp × 100 khung hình (tensor 100 × 42) chuẩn hóa bất biến vị trí và tỷ lệ',
    compareVslMechanism: 'Dịch gốc tọa độ về tâm bàn tay ngay phía client, giảm băng thông truyền ảnh thô về máy chủ',
    compareVslRuntime: '3 dịch vụ tách biệt: React 19 (:5173), Express/MySQL + Gemini (:5000), FastAPI LSTM (:8000)',
    compareReadCase: 'Đọc hồ sơ kỹ thuật',
    compareAltLinkTraffic: 'Xem thêm hồ sơ Traffic Monitor',
    compareAltLinkVsl: 'Xem thêm hồ sơ VSL Platform',

    churnTitle: 'Biểu đồ đánh giá xuất từ pipeline thực nghiệm',
    churnIntro: 'Biểu đồ Precision-Recall gốc (AP = 0,67) sinh từ tập Fixed Evaluation trong Customer-Churn-Analysis. Toàn bộ bước tiền xử lý, chọn đặc trưng và ngưỡng quyết định được gói kín trong từng fold.',
    churnFigureCaption: 'Đường cong Precision-Recall gốc từ repository Customer-Churn-Analysis (n = 1.409, sàn Precision ≥ 0,50).',
    churnMetric1Value: '0.7359',
    churnMetric1Label: 'Fixed-Eval F2 Score',
    churnMetric2Value: '83.16%',
    churnMetric2Label: 'Recall (311 / 374 khách rời bỏ)',
    churnMetric3Value: '0.6697',
    churnMetric3Label: 'Fixed-Eval PR-AUC',
    churnMetric4Value: 'τ = 0.460',
    churnMetric4Label: 'Ngưỡng OOF · 132 cấu hình · 5×3 Nested-CV',
    churnScopeNote: 'Phạm vi thực nghiệm: Fixed Evaluation là bước xác nhận trên dữ liệu phát triển; cần kiểm định ngoài mẫu theo thời gian trước khi triển khai thương mại.',
    churnReadCase: 'Đọc hồ sơ Churn Pipeline',

    handTitle: 'Cấu trúc không gian 21 điểm khớp bàn tay',
    handMeta: 'Hình học 21 điểm khớp MediaPipe (minh họa, không phải camera trực tiếp).',
    handLabel: 'Di chuột hoặc dùng phím mũi tên để xoay góc nhìn 3D.',
    pause: 'Dừng chuyển động',
    resume: 'Bật chuyển động',
    reset: 'Đặt lại góc nhìn',
    activate: 'Bật tương tác 3D',

    ktTitle: 'Kiểm định mô hình kiến thức và Agent cục bộ',
    ktIntro: 'Đề tài nghiên cứu khoa học sinh viên trên 1,61 triệu tương tác FoundationalASSIST (chia 70/15/15 tách biệt học sinh). Khóa cứng tập TEST để so sánh 5 mô hình Knowledge Tracing và kiểm tra độ ổn định của Qwen2.5:1.5b cục bộ.',
    ktMetric1Value: '0.7884',
    ktMetric1Label: 'ROC-AUC XGBoost · Brier 0.1782 (238.330 TEST)',
    ktMetric2Value: '240 / 240',
    ktMetric2Label: 'Lượt Qwen2.5:1.5b trả đúng schema hợp lệ',
    ktMetric3Value: '5/40 – 6/40',
    ktMetric3Label: 'Độ ổn định 3 hoán vị (dưới ngưỡng 32/40 → dừng TEST RQ2)',
    ktNote: 'Thay vì chọn lọc số liệu đẹp, đề tài khóa kết quả trung thực theo Protocol v4 và dừng mở TEST RQ2 khi kiểm định hoán vị chỉ ra giới hạn của LLM nhỏ.',
    ktReadCase: 'Đọc hồ sơ nghiên cứu',

    workTitle: 'Tám hệ thống AI và học máy',
    workIntro: 'Thị giác máy tính, học máy dữ liệu bảng và AI Agent. Mỗi mục đều dẫn đến hồ sơ kiến trúc, bảng kiểm định và mã nguồn công khai trên GitHub.',
    all: 'Tất cả',
    cv: 'Computer vision',
    ml: 'Machine learning',
    ai: 'AI & Agent',
    viewProject: 'Đọc hồ sơ kỹ thuật',
    source: 'Mở mã nguồn',
    liveDemo: 'Mở bản chạy thật',
    backendRepo: 'Mã nguồn Backend',
    frontendRepo: 'Mã nguồn Frontend',

    engTitle: 'Phần mềm web, desktop và di động',
    engColSystem: 'Hệ thống',
    engColScope: 'Phạm vi và vai trò',
    engColStack: 'Công nghệ',
    engIntro: 'Ba ứng dụng phần mềm phát triển song song để hoàn thiện năng lực kỹ sư hệ thống: phân quyền web, kết nối cơ sở dữ liệu cloud và ứng dụng di động đa ngôn ngữ.',
    engAllRepos: 'Xem toàn bộ 30+ repository trên GitHub',

    aboutTitle: 'Cách tiếp cận kỹ thuật và bộ công cụ',
    aboutBody: 'Mình là Từ Hữu Minh Vũ, sinh viên Công nghệ Thông tin tại Đại học Phenikaa. Mình tập trung đưa mô hình học máy ra khỏi notebook để kết nối với backend, luồng dữ liệu thời gian thực và giao diện sử dụng được.',
    aboutBody2: 'Dù là tối ưu 4 GB VRAM cho 6 mô hình giao thông, chuẩn hóa chuỗi 21 khớp tay trên trình duyệt hay khóa tập TEST chống rò rỉ dữ liệu, mình ưu tiên số liệu kiểm chứng được và báo cáo trung thực giới hạn.',
    learning: 'Hướng nghiên cứu hiện tại',
    learningText: 'AI hỗ trợ ra quyết định dựa trên bằng chứng kiểm chứng được, AI Agents có kiểm soát chi phí/quyền truy cập và thị giác máy tính thời gian thực.',
    practicesTitle: 'Nguyên tắc kỹ thuật',
    pillar1Title: 'Thực nghiệm chống rò rỉ',
    pillar1Body: 'Đóng gói tiền xử lý trong từng fold, khóa tập TEST, chọn ngưỡng từ OOF và nêu rõ phạm vi áp dụng.',
    pillar2Title: 'Thị giác và chuỗi thời gian',
    pillar2Body: 'Kết hợp YOLO11, SAM2, MediaPipe và LSTM với ràng buộc hình học để giảm báo động giả.',
    pillar3Title: 'Triển khai trọn luồng',
    pillar3Body: 'Kết nối dịch vụ suy luận FastAPI/WebSocket với React, Next.js, Node.js, Spring Boot và cơ sở dữ liệu.',
    tools: 'Bộ công cụ kỹ thuật',
    toolGroup1: 'Thị giác máy tính & học sâu',
    toolGroup2: 'Học máy bảng, khai phá & Agent',
    toolGroup3: 'Full-stack, desktop & di động',

    contactTitle: 'Trao đổi công việc và hợp tác',
    contactBody: 'Liên hệ về thực tập AI/ML, cộng tác dự án kỹ thuật hoặc trao đổi mã nguồn mở.',
    email: 'Gửi email',
    copy: 'Sao chép email',
    copied: 'Đã sao chép minhvu6723@gmail.com',
    copyFailed: 'Không thể sao chép tự động; vui lòng nhấn trực tiếp vào địa chỉ email.',
    footerNote: 'Xây dựng từ các dự án mã nguồn mở đã kiểm chứng trên GitHub.',

    back: 'Về danh sách dự án',
    overview: 'Bài toán và mục tiêu',
    approach: 'Kiến trúc và phương pháp',
    pipelineTitle: 'Luồng xử lý hệ thống',
    highlightsTitle: 'Điểm nhấn kỹ thuật từ mã nguồn',
    benchmarkTitle: 'Số liệu và cấu hình từ repository',
    role: 'Vai trò và đóng góp',
    stack: 'Công nghệ sử dụng',
    repoMap: 'Cấu trúc repository',
    artifacts: 'Artifacts và giới hạn thực nghiệm',
    artifactPlotTitle: 'Biểu đồ đánh giá xuất trực tiếp từ pipeline',
    prevProject: 'Dự án trước',
    nextProject: 'Dự án tiếp theo',
    details: 'Hồ sơ kỹ thuật',
    notFound: 'Không tìm thấy dự án',
    noScript: 'Bật JavaScript để dùng bộ lọc và xem hồ sơ chi tiết. Toàn bộ repository vẫn truy cập trực tiếp bên dưới.',
    menu: 'Mở điều hướng',
    closeMenu: 'Đóng điều hướng'
  },
  en: {
    siteTitle: 'Minh Vũ — AI, Machine Learning & Computer Vision Portfolio',
    siteDescription: 'Technical portfolio of Từ Hữu Minh Vũ: real-time computer vision, leakage-free machine learning, cost-gated BigQuery AI agents, and production software.',
    navWork: 'AI Work',
    navEngineering: 'Software',
    navAbout: 'About',
    navContact: 'Contact',
    skip: 'Skip to content',
    heroTitleLine1: 'AI systems and',
    heroTitleLine2: 'computer vision',
    heroTitle: 'AI systems and computer vision',
    heroBody: 'Từ Hữu Minh Vũ, Computer Science student at Phenikaa University. Eight open-source systems spanning real-time computer vision, leakage-free machine learning, and cost-gated BigQuery AI agents.',
    explore: 'Inspect AI work',
    heroSecondary: 'Open QueryPilot live',
    github: 'GitHub @thmvu',

    leadTitle: 'QueryPilot — Vietnamese SQL on BigQuery',
    leadBody: 'A 4-person team system querying the TheLook E-Commerce warehouse (>3.2M rows), where I served as Tech Lead, DevOps, and Core Backend Developer (161 BE commits, 12 FE commits). Combines LangGraph, pgvector RAG, read-only SQLGlot AST checks, and BigQuery dry_run HITL cost gates.',
    leadMetric1Value: '83.6%',
    leadMetric1Label: 'EX across 110 Vietnamese queries',
    leadMetric2Value: '90.6%',
    leadMetric2Label: 'Consistency@3 · Faithfulness 0.986',
    leadMetric3Value: '10/10 · 852',
    leadMetric3Label: 'OWASP LLM blocked · BE pytest',
    leadNote: 'Candidly reports that 83.6% EX sits just below the 85% target (mostly extra rank columns) and that dbt was intentionally omitted to keep the 18-day architecture lean.',
    leadReadCase: 'Read QueryPilot case',
    leadOpenLive: 'Open live demo',

    compareTitle: 'Real-time vision under hardware limits',
    compareIntro: 'Compare two computer vision architectures: one budgets six models inside 4 GB GPU VRAM, while the other normalizes 21 hand landmarks in the browser.',
    compareSwitchLabel: 'Choose a computer vision system to inspect',
    compareTabTraffic: 'AI Traffic Monitor (ITS Pro)',
    compareTabVsl: 'Vietnamese Sign Language Platform',
    compareSpecBudget: 'Primary constraint',
    compareSpecMechanism: 'Core geometric mechanism',
    compareSpecRuntime: 'Runtime architecture',
    compareTrafficSummary: 'Detects red-light running, missing helmets, and license plates over WebSocket inside a 4 GB VRAM budget. SAM2 segments the angled stop-line during initial Magic Frames and unloads immediately.',
    compareTrafficBudget: '4 GB VRAM (RTX 3050) across 6 models (YOLO11 + SAM2 + RapidOCR)',
    compareTrafficMechanism: 'HSV red-density verification inside signal boxes and Bottom-Edge wheel-contact checks instead of centroids',
    compareTrafficRuntime: 'FastAPI WebSocket + React 19 and Streamlit Desktop modes, exporting annotated snapshots and CSV logs',
    compareVslSummary: 'Vietnamese Sign Language learning platform with live webcam gesture recognition. In-browser MediaPipe extracts 21 center- and scale-normalized hand joints before sending sequences to an LSTM service.',
    compareVslBudget: '21 keypoints × 100 frames (100 × 42 tensor) with spatial and scale invariance',
    compareVslMechanism: 'Centers and scales coordinates client-side so camera distance changes do not break inference or flood bandwidth',
    compareVslRuntime: '3 decoupled services: React 19 (:5173), Express/MySQL + Gemini (:5000), FastAPI LSTM (:8000)',
    compareReadCase: 'Read case study',
    compareAltLinkTraffic: 'Inspect Traffic Monitor case',
    compareAltLinkVsl: 'Inspect VSL Platform case',

    churnTitle: 'Evaluation plot exported from the pipeline',
    churnIntro: 'Original Precision-Recall plot (AP = 0.67) exported from the Fixed Evaluation split in Customer-Churn-Analysis. Imputation, scaling, feature selection, and OOF threshold choice remain strictly inside each fold.',
    churnFigureCaption: 'Original Precision-Recall curve from Customer-Churn-Analysis (n = 1,409, Precision ≥ 0.50 floor).',
    churnMetric1Value: '0.7359',
    churnMetric1Label: 'Fixed-Eval F2 Score',
    churnMetric2Value: '83.16%',
    churnMetric2Label: 'Recall (311 / 374 churners)',
    churnMetric3Value: '0.6697',
    churnMetric3Label: 'Fixed-Eval PR-AUC',
    churnMetric4Value: 'τ = 0.460',
    churnMetric4Label: 'OOF threshold · 132 candidates · 5×3 Nested-CV',
    churnScopeNote: 'Scope note: Fixed Evaluation is documented as development confirmation and requires an external temporal split before production use.',
    churnReadCase: 'Read Churn case study',

    handTitle: '3D structure of 21 hand landmarks',
    handMeta: 'Stylized 21-joint MediaPipe geometry (illustration, not live camera inference).',
    handLabel: 'Move pointer or use arrow keys to rotate the 3D view.',
    pause: 'Pause motion',
    resume: 'Play motion',
    reset: 'Reset view',
    activate: 'Enable interactive 3D',

    ktTitle: 'Knowledge tracing and local agent audit',
    ktIntro: 'Independent student research across 1.61M FoundationalASSIST interactions under a strict student-disjoint 70/15/15 split. Benchmarks 5 Knowledge Tracing models on locked TEST data and audits local Qwen2.5:1.5b selection stability.',
    ktMetric1Value: '0.7884',
    ktMetric1Label: 'XGBoost ROC-AUC · Brier 0.1782 (238,330 TEST)',
    ktMetric2Value: '240 / 240',
    ktMetric2Label: 'Schema-valid local Qwen2.5:1.5b responses',
    ktMetric3Value: '5/40 – 6/40',
    ktMetric3Label: '3-permutation stability (below 32/40 bar → halted RQ2 TEST)',
    ktNote: 'Rather than cherry-picking metrics, Protocol v4 halted RQ2 TEST evaluation once permutation testing exposed small-LLM order sensitivity.',
    ktReadCase: 'Read research case',

    workTitle: 'Eight AI and machine learning systems',
    workIntro: 'Computer vision, tabular machine learning, and AI agents. Every entry links to its architecture notes, verified benchmarks, and public GitHub repository.',
    all: 'All work',
    cv: 'Computer vision',
    ml: 'Machine learning',
    ai: 'AI & Agents',
    viewProject: 'Read case study',
    source: 'Open source code',
    liveDemo: 'Open live demo',
    backendRepo: 'Backend repo',
    frontendRepo: 'Frontend repo',

    engTitle: 'Web, desktop, and mobile software',
    engColSystem: 'System',
    engColScope: 'Scope and role',
    engColStack: 'Stack',
    engIntro: 'Three full-stack, desktop, and mobile applications built alongside the ML systems: role-based web workflows, cloud TLS MySQL operations, and bilingual mobile software.',
    engAllRepos: 'Browse all 30+ repositories on GitHub',

    aboutTitle: 'Engineering practice and toolkit',
    aboutBody: 'I’m Từ Hữu Minh Vũ, a Computer Science student at Phenikaa University. I focus on moving machine learning models out of isolated notebooks and into backends, real-time pipelines, and usable interfaces.',
    aboutBody2: 'Whether budgeting 4 GB VRAM across six traffic models, normalizing 21 hand joints in the browser, or locking TEST splits against leakage, I prioritize reproducible measurements and candid scope limits.',
    learning: 'Current research focus',
    learningText: 'Evidence-grounded decision-support AI, policy- and cost-gated AI agents, and real-time computer vision.',
    practicesTitle: 'Engineering practices',
    pillar1Title: 'Leakage-free evaluation',
    pillar1Body: 'Fold-safe preprocessing, locked TEST splits, OOF threshold tuning, and candid scope reporting.',
    pillar2Title: 'Vision and temporal modeling',
    pillar2Body: 'Combining YOLO11, SAM2, MediaPipe, and LSTM with geometric constraints to cut false positives.',
    pillar3Title: 'End-to-end delivery',
    pillar3Body: 'Connecting FastAPI/WebSocket inference services to React, Next.js, Node.js, Spring Boot, and SQL databases.',
    tools: 'Technical toolkit',
    toolGroup1: 'Computer vision & deep learning',
    toolGroup2: 'Tabular ML, data mining & agents',
    toolGroup3: 'Full-stack, desktop & mobile',

    contactTitle: 'Work and technical collaboration',
    contactBody: 'Reach out regarding AI/ML internships, engineering collaborations, or open-source systems.',
    email: 'Send email',
    copy: 'Copy email',
    copied: 'Copied minhvu6723@gmail.com',
    copyFailed: 'Copy failed; use the direct email link instead.',
    footerNote: 'Built from verified open-source repositories on GitHub.',

    back: 'Back to all projects',
    overview: 'Problem and objective',
    approach: 'Architecture and methodology',
    pipelineTitle: 'System pipeline',
    highlightsTitle: 'Engineering highlights',
    benchmarkTitle: 'Verified repository metrics and specs',
    role: 'Role and attribution',
    stack: 'Tech stack',
    repoMap: 'Repository structure',
    artifacts: 'Artifacts and scope notes',
    artifactPlotTitle: 'Evaluation chart exported directly from pipeline',
    prevProject: 'Previous project',
    nextProject: 'Next project',
    details: 'Case study',
    notFound: 'Project not found',
    noScript: 'Enable JavaScript for interactive filters and full case studies. Direct repository links remain accessible below.',
    menu: 'Open navigation',
    closeMenu: 'Close navigation'
  }
};

const text = (vi, en) => ({ vi, en });

export const projects = [
  {
    id: 'traffic',
    category: 'cv',
    year: '2026',
    name: 'AI Traffic Monitor (ITS Pro)',
    repo: 'Giamsatgiaothong2',
    visual: 'traffic',
    tags: ['YOLO11m', 'SAM2', 'RapidOCR', 'FastAPI', 'WebSocket', 'React 19'],
    cardMetrics: [
      text('6 mô hình AI chuyên biệt', '6 specialized AI models'),
      text('SAM2 Magic Frame · 4 GB VRAM', 'SAM2 Magic Frame · 4 GB VRAM'),
      text('FastAPI WebSocket + React 19', 'FastAPI WebSocket + React 19')
    ],
    title: text('Giám sát vi phạm giao thông thời gian thực', 'Real-time traffic violation monitoring'),
    description: text(
      'Hệ thống giám sát giao thông thời gian thực kết hợp phát hiện vượt đèn đỏ, không đội mũ bảo hiểm, tự động căn chỉnh vạch dừng SAM2 và đọc biển số OCR qua WebSocket.',
      'Real-time traffic monitoring combining red-light and helmet violation detection, SAM2 auto stop-line calibration, and OCR plate reading over WebSocket.'
    ),
    overview: text(
      'Xây dựng hệ thống ITS giám sát video giao thông thực tế với hai chế độ vận hành (Web App React 19 + FastAPI WebSocket và Streamlit Desktop), giải quyết bài toán góc quay nghiêng, nhiễu ánh sáng đèn tín hiệu và giới hạn VRAM 4 GB trên GPU phổ thông.',
      'Build a dual-mode Intelligent Transportation System (React 19 + FastAPI WebSocket and Streamlit Desktop) handling angled camera perspectives, ambient red-light glare, and a 4 GB laptop GPU VRAM budget.'
    ),
    approach: text(
      'Sử dụng kiến trúc 6 mô hình phối hợp: YOLO11m + ByteTrack theo vết phương tiện, các model YOLO chuyên biệt kiểm tra đèn và mũ bảo hiểm, SAM2 phân vùng chính xác vạch dừng ở những frame đầu (Magic Frame) rồi giải phóng khỏi GPU, và RapidOCR đọc biển số trên CPU.',
      'Orchestrates 6 specialized models: YOLO11m + ByteTrack for multi-object tracking, custom YOLO detectors for signals and helmets, SAM2 for initial Magic Frame stop-line segmentation before unloading from VRAM, and CPU-side RapidOCR for license plates.'
    ),
    engineering: [
      text('Instant Calibration (Magic Frame): kết hợp YOLO hộp vạch + SAM2 tách đa giác vạch dừng ở vài frame đầu tiên rồi giải phóng SAM2 khỏi RAM/GPU để dồn tài nguyên cho tracking.', 'Instant Calibration (Magic Frame): pairs stop-line detection with SAM2 polygon segmentation on initial frames, then frees SAM2 from VRAM to maximize tracking throughput.'),
      text('Chống báo sai vượt đèn đỏ bằng kiểm chứng mật độ màu HSV trong vùng đèn và logic Bottom-Edge (tính điểm tiếp xúc bánh xe với vạch dừng thay vì tâm bounding box).', 'Eliminates false red-light triggers via HSV red-density verification inside signal boxes and Bottom-Edge wheel-contact geometry rather than box centroids.'),
      text('Tối ưu phần cứng RTX 3050 (4 GB VRAM): chạy các mô hình YOLO (.pt / .onnx) trên CUDA 12.6, điều phối RapidOCR trên CPU và xuất tự động ảnh bằng chứng kèm CSV tại thư mục evidence/.', 'Tuned for 4 GB VRAM GPUs: runs YOLO .pt/.onnx weights on CUDA 12.6 while offloading RapidOCR to CPU, automatically saving annotated violation snapshots and CSV logs.')
    ],
    metrics: [
      { value: '6 Models', label: text('Chuỗi YOLO11 + SAM2 + OCR', 'YOLO11 + SAM2 + OCR chain') },
      { value: '4 GB', label: text('Ngân sách VRAM tối ưu', 'Target GPU VRAM budget') },
      { value: '2 Modes', label: text('React WebSocket & Streamlit', 'React WebSocket & Streamlit') },
      { value: 'Auto CSV', label: text('Lưu ảnh bằng chứng vi phạm', 'Annotated evidence export') }
    ],
    pipeline: [
      { step: '01', name: text('Magic Frame Calibration', 'Magic Frame Calibration'), detail: text('YOLO + SAM2 tách vạch dừng nghiêng, sau đó giải phóng VRAM.', 'YOLO + SAM2 segment angled stop-line, then unload SAM2.') },
      { step: '02', name: text('Tracking & Kiểm tra lỗi', 'Tracking & Violation Logic'), detail: text('YOLO11m + ByteTrack, kiểm tra HSV đèn đỏ, bánh xe chạm vạch & mũ.', 'YOLO11m + ByteTrack with HSV signal & wheel-edge checks.') },
      { step: '03', name: text('Super-Res & RapidOCR', 'Super-Res & RapidOCR'), detail: text('Cắt vùng biển số, tăng nét và nhận dạng ký tự qua ONNX PaddleOCR.', 'Crop plate ROI, enhance clarity, and decode via ONNX RapidOCR.') },
      { step: '04', name: text('FastAPI WebSocket → UI', 'FastAPI WebSocket → UI'), detail: text('Truyền luồng frame nén, console log và thẻ vi phạm sang React 19.', 'Stream compressed frames, live logs, and evidence cards to React 19.') }
    ],
    table: {
      caption: text('Danh mục 6 mô hình thành phần trong pipeline Giamsatgiaothong2', 'Inventory of the 6 specialized models in Giamsatgiaothong2'),
      headers: [text('Thành phần', 'Module'), text('Mô hình / Trọng số', 'Model / Weights'), text('Thiết bị & Vai trò', 'Runtime & Role')],
      rows: [
        ['Vehicle Tracking', 'YOLO11m + ByteTrack', text('GPU · Phát hiện & giữ ID phương tiện qua các frame', 'GPU · Multi-class vehicle detection & persistent IDs')],
        ['Traffic Signal', 'YOLO (phathienden.pt) + HSV', text('GPU + OpenCV · Nhận diện đèn & lọc nhiễu biển quảng cáo', 'GPU + OpenCV · Signal detection & HSV glare filtering')],
        ['Helmet Check', 'YOLO (phathienmu1.pt)', text('GPU · Phát hiện người đi xe máy không đội mũ bảo hiểm', 'GPU · Detect motorcyclists riding without helmets')],
        ['Stop-Line Mask', 'phathienvachmoi.onnx + sam2_b.pt', text('One-shot · Căn chỉnh vạch dừng tự động rồi giải phóng bộ nhớ', 'One-shot · Calibrate stop-line polygon then free memory')],
        ['Plate & OCR', 'biensoxe.onnx + RapidOCR', text('GPU + CPU · Phát hiện khung biển số & đọc ký tự tốc độ cao', 'GPU + CPU · Plate localization & lightweight ONNX OCR')]
      ]
    },
    repoTree: [
      { path: 'backend/main.py & processor.py', desc: text('FastAPI server, luồng nền xử lý AI và truyền tải WebSocket', 'FastAPI server, background AI worker thread, and WebSocket stream') },
      { path: 'core/plate_reader.py', desc: text('Module phát hiện biển số, tiền xử lý tăng nét và RapidOCR', 'License plate detector, image enhancement, and RapidOCR reader') },
      { path: 'utils/violation.py & drawing.py', desc: text('Hình học khoảng cách vạch dừng và vẽ overlay bằng chứng', 'Geometric stop-line violation math and evidence rendering') },
      { path: 'frontend/src/App.jsx', desc: text('Giao diện điều khiển giám sát thời gian thực React 19 + Tailwind', 'React 19 + Tailwind real-time monitoring dashboard') }
    ],
    role: text(
      'Thiết kế toàn bộ kiến trúc hệ thống, huấn luyện/tích hợp chuỗi mô hình Computer Vision, tối ưu bộ nhớ GPU, xây dựng FastAPI WebSocket backend và giao diện giám sát React.',
      'Designed system architecture, integrated the multi-model computer vision pipeline, optimized GPU memory lifecycle, and built the FastAPI WebSocket backend and React dashboard.'
    ),
    artifacts: text(
      'Mã nguồn Web App (React + FastAPI) và Streamlit app, script tự động cấu hình CUDA 12.6 / smoke test (check_environment.py), logic hình học bắt lỗi và cơ chế xuất bằng chứng tự động.',
      'Full React + FastAPI and Streamlit source code, automated CUDA 12.6 setup and smoke-test scripts, geometric violation modules, and automated evidence exporters.'
    )
  },
  {
    id: 'querypilot',
    category: 'ai',
    year: '2026',
    name: 'QueryPilot (Text-to-SQL Agent)',
    repo: 'thanhpro82/QueryPilot-BE',
    extraRepos: [
      { label: 'frontendRepo', repo: 'thanhpro82/QueryPilot-FE' }
    ],
    liveUrl: 'https://query-pilot-fe.vercel.app',
    visual: 'querypilot',
    tags: ['FastAPI', 'LangGraph', 'SQLGlot', 'BigQuery', 'Supabase pgvector', 'Next.js 16'],
    cardMetrics: [
      text('Tech Lead & Core BE · Nhóm 4 người', 'Tech Lead & Core BE · 4-person team'),
      text('EX 83.6% · Consistency@3 90.6%', 'EX 83.6% · Consistency@3 90.6%'),
      text('4 lớp Guardrails · BigQuery HITL', '4-layer Guardrails · BigQuery HITL')
    ],
    title: text('Hỏi dữ liệu BigQuery có duyệt chi phí', 'Vietnamese Text-to-SQL with BigQuery HITL'),
    description: text(
      'Hệ thống AI Agent Self-Service Analytics (dự án nhóm 4 thành viên) cho phép đặt câu hỏi tiếng Việt tự nhiên, truy xuất pgvector RAG, kiểm tra SQLGlot AST, duyệt chi phí HITL trên BigQuery (>3,2 triệu dòng) và trả bảng + biểu đồ + nhận định.',
      'A 4-person Self-Service Analytics AI Agent turning Vietnamese business questions into policy-checked BigQuery SQL (>3.2M rows) via LangGraph, pgvector RAG, SQLGlot AST guardrails, and cost-gated HITL approval.'
    ),
    overview: text(
      'Giúp người dùng nghiệp vụ (Analyst) tự khai thác kho dữ liệu TheLook E-Commerce trên Google BigQuery (7 bảng, >3,2 triệu dòng) bằng tiếng Việt mà không lo rò rỉ dữ liệu nhạy cảm hay quét quá hạn mức chi phí, đồng thời cung cấp cổng quản trị Admin toàn diện (Schema, Ngưỡng chi phí, Nhật ký, Tài khoản và Duyệt mẫu AI tự học).',
      'Enable business Analysts to query Google BigQuery’s TheLook E-Commerce warehouse (7 tables, >3.2M rows) in natural Vietnamese without risking PII exposure or runaway scan bills, paired with an Admin console for Schema, Cost Thresholds, Audit Logs, Users, and Self-Learning Few-Shot Review.'
    ),
    approach: text(
      'Xây dựng kiến trúc tách rời Backend (FastAPI + LangGraph + SQLGlot + Supabase Postgres/pgvector trên Render) và Frontend (Next.js 16 + React 19 + Recharts + Supabase Auth trên Vercel). Mỗi lượt hỏi đi qua đồ thị LangGraph có 4 lớp phòng thủ, tự sửa lỗi SQL tối đa 2 vòng cho lỗi hợp lệ, kiểm soát chi phí bằng BigQuery dry_run và khôi phục job bất biến theo job_id.',
      'Separates a FastAPI/LangGraph/SQLGlot backend on Render (backed by Supabase Postgres/pgvector and BigQuery) from a Next.js 16 + Recharts frontend on Vercel. Every query flows through a 4-layer guardrail graph with bounded SQL self-correction (max 2 retries), BigQuery dry_run HITL cost gates, and idempotent job_id recovery.'
    ),
    engineering: [
      text('4 lớp phòng thủ & cổng duyệt HITL theo BigQuery dry_run: kết hợp Gateway Prompt Shields, Planner Guardrail, bộ kiểm tra SQLGlot AST chỉ đọc (chặn PII, giá vốn, DML/DDL và nguồn ngoài) và cơ chế phân luồng chi phí (<50 MiB tự sẵn sàng, 50–200 MiB bắt buộc chủ phiên duyệt, >200 MiB chặn cứng) — chặn 10/10 ca bảo mật OWASP LLM Top 10 trong UAT.', '4-layer guardrails & BigQuery dry_run HITL gating: combines Gateway Prompt Shields, Planner Guardrail, read-only SQLGlot AST lineage checks (blocking PII, cost columns, DML/DDL), and cost tiers (<50 MiB ready, 50–200 MiB owner HITL approval, >200 MiB blocked) — stopping 10/10 OWASP LLM Top 10 UAT cases.'),
      text('Vòng tự sửa SQL có kiểm soát (tối đa 2 lượt) & vận hành chịu lỗi: trong 22 ca SQL hỏng cố ý, SQLGlot chuẩn hóa 2 ca, model sửa thành công 15/15 ca hợp lệ ngay vòng đầu và 5/5 ca vi phạm quyền dừng ngay với ACCESS_DENIED; bài kiểm thử chịu tải 60 lượt × 5 execute đồng thời đạt 60/60 đúng kết quả và 0 job BigQuery trùng lặp.', 'Bounded SQL self-correction (max 2 retries) & fault-tolerant execution: across 22 broken-SQL fixtures, SQLGlot normalized 2, the model repaired 15/15 eligible errors on attempt 1, and 5/5 policy violations halted with ACCESS_DENIED; stress testing 60 × 5 concurrent executes yielded 60/60 accurate results with zero duplicate BigQuery jobs.'),
      text('Tối ưu chi phí & quan sát từng bước: chuẩn hóa system prompt đưa tỷ lệ Prompt Cache đạt 97% token đầu vào, ghi nhận token/độ trễ từng bước (p50 toàn luồng 18,4 giây) trên Nhật ký Admin và xây dựng luồng Few-shot tự học có Admin duyệt/bật-tắt 1 chạm (migration 001 → 009, 852 pytest BE).', 'Cost optimization & step-level observability: stabilized system prompts for 97% input prompt-cache hits, logged per-step token/latency telemetry (end-to-end p50 18.4 s) in Admin Logs, and shipped Admin-approved self-learning few-shot management (migrations 001–009, 852 backend pytest tests).')
    ],
    metrics: [
      { value: '83.6%', label: text('EX trên 110 câu hỏi tiếng Việt', 'EX across 110 Vietnamese queries') },
      { value: '90.6%', label: text('Consistency@3 · Faithfulness 0.986', 'Consistency@3 · Faithfulness 0.986') },
      { value: '15/15', label: text('Tự sửa SQL thành công vòng đầu', 'Eligible SQL errors fixed (1st try)') },
      { value: '852 Tests', label: text('Pytest BE · 10/10 OWASP chặn đúng', 'BE pytest · 10/10 OWASP blocked') }
    ],
    pipeline: [
      { step: '01', name: text('Planner & pgvector RAG', 'Planner & pgvector RAG'), detail: text('Hiểu câu hỏi tiếng Việt (hỏi lại ≤2 vòng) và truy xuất 85 cột schema + 41 ví dụ few-shot.', 'Interpret Vietnamese queries (≤2 clarifications) and retrieve 85 schema items + 41 verified few-shots.') },
      { step: '02', name: text('SQL Gen & SQLGlot Policy', 'SQL Gen & SQLGlot Policy'), detail: text('Sinh GoogleSQL (97% cache) và duyệt AST chặn PII, giá vốn, lệnh ghi hoặc cột bị Admin tắt.', 'Generate GoogleSQL (97% cache) and enforce AST checks blocking PII, cost columns, writes, or disabled fields.') },
      { step: '03', name: text('Self-Repair & BigQuery HITL', 'Self-Repair & BigQuery HITL'), detail: text('Tự sửa lỗi SQL tối đa 2 lần, đo dry_run phân luồng <50 / 50–200 / >200 MiB trước khi chạy.', 'Self-correct eligible SQL errors (≤2×) and dry_run gate queries across <50 / 50–200 / >200 MiB tiers.') },
      { step: '04', name: text('Execution, Charts & Admin', 'Execution, Charts & Admin'), detail: text('Chạy BigQuery bất biến theo job_id, vẽ biểu đồ Recharts, xuất CSV và duyệt mẫu tự học.', 'Run idempotent BigQuery jobs, render Recharts + Vietnamese insight, export CSV, and review new few-shots.') }
    ],
    table: {
      caption: text('Kết quả kiểm định chính thức từ QueryPilot-BE (110 câu hỏi tiếng Việt × 3 lượt, UAT online & bảo mật)', 'Verified benchmarks from QueryPilot-BE (110 Vietnamese queries × 3 runs, online UAT & safety)'),
      headers: [text('Hạng mục đánh giá', 'Evaluation Dimension'), text('Kết quả đo thực tế', 'Verified Result'), text('Ghi chú kiểm định', 'Audit Note')],
      rows: [
        ['Benchmark EX (Fixed Prompt)', '60.9% → 80.0% (+19.1 pp)', text('660/660 lượt: thêm 3 ví dụ pgvector RAG, McNemar p = 0.00002', '660/660 runs: +3 pgvector RAG examples, McNemar p = 0.00002')],
        ['Product Prompt EX & Stability', 'EX 83.6% · Consistency@3 90.6%', text('92/110 đúng (KTC 95% 75.6–89.4%), Faithfulness 0.986 (570/579 ý)', '92/110 exact (95% CI 75.6–89.4%), Faithfulness 0.986 (570/579 claims)')],
        ['SQL Self-Correction (#61)', '15/15 sửa vòng 1 · 5/5 chặn cấm', text('22 ca hỏng cố ý: 2 ca SQLGlot chuẩn hóa, 0 ca vi phạm được sửa lọt', '22 broken-SQL cases: 2 AST-normalized, 0 policy violations repaired')],
        ['Safety, E2E & Stress Test', '10/10 OWASP · 45/45 E2E · 60/60 Stress', text('852 pytest BE sạch ruff; 0 job BigQuery trùng khi gọi execute đồng thời', '852 BE pytest & ruff clean; 0 duplicate BigQuery jobs under concurrency')]
      ]
    },
    repoTree: [
      { path: 'QueryPilot-BE / src/querypilot/query_plan.py & sql_repair.py', desc: text('Đồ thị LangGraph lập kế hoạch, hỏi lại đa lượt, sinh SQL và vòng tự sửa lỗi tối đa 2 lần', 'LangGraph planner, multi-turn clarification, SQL generation, and bounded 2-retry self-repair') },
      { path: 'QueryPilot-BE / src/querypilot/sql_policy.py & warehouse.py', desc: text('Bộ kiểm tra SQLGlot AST chống PII/DML, BigQuery dry_run HITL và phục hồi job theo job_id', 'SQLGlot AST read-only/PII policy, BigQuery dry_run HITL gating, and idempotent job recovery') },
      { path: 'QueryPilot-BE / src/querypilot/admin_api.py, few_shot.py & step_metrics.py', desc: text('API quản trị Schema/Settings/Logs/Users, luồng duyệt mẫu tự học và đo token/độ trễ từng bước', 'Admin Schema/Settings/Logs/Users APIs, self-learning few-shot approval, and step telemetry') },
      { path: 'QueryPilot-FE / src/app & components/', desc: text('Ứng dụng Next.js 16 + Recharts + Supabase Auth (chat HITL, tải CSV, trang Admin & phân trang nhật ký)', 'Next.js 16 + Recharts + Supabase Auth app (HITL chat, CSV export, Admin views & log pagination)') }
    ],
    role: text(
      'Dự án hợp tác nhóm 4 thành viên (repo thuộc @thanhpro82). Mình đảm nhận vai trò Tech Lead, DevOps & Core Backend Developer (161 commit BE, 12 commit FE): thiết kế kiến trúc/ADR và hợp đồng REST/SSE + an toàn HITL; xây dựng FastAPI + LangGraph, SQLGlot AST policy, tầng thực thi/khôi phục BigQuery, vòng tự sửa SQL, API Admin (Schema/Settings/Logs/Users/Duyệt mẫu), đo lường từng bước & tối ưu Prompt Caching; đóng góp giao diện Admin Users/Logs trên FE và review PR. Đồng đội: Nguyễn Tuấn Thành (@thanhpro82 — PM & hạ tầng Supabase), Lê Ngọc Hân (@Nghanle05 — BA & Lead Frontend QueryPilot-FE), Vũ Thị Ngọc Mai (@meo225 — QA Lead, BigQuery Data, pgvector RAG & Benchmark 110 câu).',
      '4-person collaborative project hosted under @thanhpro82. Served as Tech Lead, DevOps & Core Backend Developer (161 BE commits, 12 FE commits): authored architecture/ADRs and REST/SSE + HITL safety contracts; built FastAPI + LangGraph orchestration, SQLGlot AST policy, idempotent BigQuery execution/recovery, SQL self-correction, Admin APIs (Schema/Settings/Logs/Users/Few-Shot Review), step telemetry, and prompt-caching optimization; contributed Admin Users/Logs UI on FE and led PR reviews. Teammates: Nguyễn Tuấn Thành (@thanhpro82 — PM & Supabase infra), Lê Ngọc Hân (@Nghanle05 — BA & Lead Frontend on QueryPilot-FE), Vũ Thị Ngọc Mai (@meo225 — QA Lead, BigQuery Data, pgvector RAG & 110-query Evaluation).'
    ),
    artifacts: text(
      'Bản chạy trực tuyến trên Vercel (FE) + Render (BE), 2 repository công khai (QueryPilot-BE & QueryPilot-FE), 9 migration PostgreSQL/pgvector, bộ 852 unit/integration test và báo cáo benchmark 110 câu (eval/results/report.md). Báo cáo ghi nhận trung thực EX 83,6% vẫn còn thấp hơn mục tiêu 85% (đa số lệch do trả thêm cột hạng) và nhóm chủ động bỏ tầng dbt để giữ kiến trúc gọn trong kế hoạch 18 ngày.',
      'Live deployment on Vercel (FE) + Render (BE), two public repositories (QueryPilot-BE & QueryPilot-FE), 9 Postgres/pgvector migrations, 852 backend tests, and the 110-query benchmark report (eval/results/report.md). Candidly reports that 83.6% EX sits just shy of the 85% target (mostly extra rank columns) and that dbt was intentionally replaced by Business Glossary v1.3 + 41 verified few-shot examples within the 18-day delivery plan.'
    )
  },
  {
    id: 'vsl',
    category: 'ai',
    year: '2026',
    name: 'Vietnamese Sign Language Platform',
    repo: 'vietnamese-sign-language-web',
    visual: 'vsl',
    tags: ['React 19', 'MediaPipe Hands', 'TensorFlow LSTM', 'FastAPI', 'Node.js', 'Gemini AI'],
    cardMetrics: [
      text('21 landmarks · 42 đặc trưng (x,y)', '21 landmarks · 42 (x,y) features'),
      text('Chuỗi 100 frames → LSTM', '100-frame window → LSTM'),
      text('Kiến trúc 3 dịch vụ độc lập', '3-tier microservice stack')
    ],
    title: text('Nhận diện ngôn ngữ ký hiệu Việt Nam qua webcam', 'Real-time Vietnamese sign language recognition'),
    description: text(
      'Nền tảng web học ngôn ngữ ký hiệu Việt Nam tích hợp luyện tập qua camera thời gian thực bằng mạng LSTM, hệ thống khóa học/quiz và trợ lý ảo Gemini.',
      'A full-stack Vietnamese Sign Language learning platform uniting real-time LSTM camera practice, structured courses/quizzes, and a Gemini AI assistant.'
    ),
    overview: text(
      'Kết hợp lộ trình bài học từ cơ bản đến nâng cao, bài kiểm tra tương tác, phòng luyện tập nhận diện ký hiệu trực tiếp qua webcam và chatbot giải đáp ngữ nghĩa trong cùng một nền tảng web.',
      'Unite structured sign vocabulary courses, interactive quizzes, live webcam gesture recognition practice, and an AI Q&A tutor inside one cohesive web platform.'
    ),
    approach: text(
      'Trình duyệt chạy @mediapipe/hands trích xuất 21 điểm khớp bàn tay (42 tọa độ chuẩn hóa bất biến vị trí/tỷ lệ), gom chuỗi 100 frames gửi sang microservice FastAPI chạy mô hình TensorFlow LSTM; song song với backend Node.js/Express + MySQL quản lý học viên và tích hợp Gemini Flash 2.',
      'Browser-side @mediapipe/hands extracts 21 hand landmarks (42 center- and scale-normalized coordinates) over 100-frame windows for a Python FastAPI LSTM service, paired with a Node.js/Express + MySQL backend and Gemini Flash 2 chatbot.'
    ),
    engineering: [
      text('Chuẩn hóa bất biến không gian: dịch chuyển gốc tọa độ về tâm bàn tay và chuẩn hóa tỷ lệ trước khi đưa vào chuỗi (100, 42), giúp nhận diện ổn định dù người học đứng gần hay xa webcam.', 'Spatial invariance normalization: shifts and scales 21-keypoint coordinates relative to hand center across 100-frame windows so distance and framing changes do not break inference.'),
      text('Kiến trúc tách 3 dịch vụ rõ ràng: Frontend React 19 (:5173), Backend nghiệp vụ Express/Sequelize/MySQL (:5000) bảo mật bằng JWT/Bcrypt/Helmet, và AI Service FastAPI (:8000).', 'Clean 3-service separation: React 19 frontend (:5173), Express/Sequelize/MySQL business backend (:5000) secured with JWT/Bcrypt/Helmet, and dedicated FastAPI inference (:8000).'),
      text('Tích hợp trợ lý ảo dùng Google Gemini Flash 2 hỗ trợ giải thích cách đặt tay, ngữ cảnh sử dụng ký hiệu và lộ trình ôn tập.', 'Integrated Google Gemini Flash 2 assistant to answer sign-language questions and guide learners alongside camera practice.')
    ],
    metrics: [
      { value: '100 × 42', label: text('Tensor chuỗi đầu vào LSTM', 'Temporal LSTM input tensor') },
      { value: '21 Pts', label: text('MediaPipe Hands trên trình duyệt', 'In-browser MediaPipe keypoints') },
      { value: '3 Services', label: text('React · Express · FastAPI', 'React · Express · FastAPI') },
      { value: 'MySQL 8', label: text('Lưu tiến độ học & điểm Quiz', 'Course & quiz persistence') }
    ],
    pipeline: [
      { step: '01', name: text('Webcam & MediaPipe', 'Webcam & MediaPipe'), detail: text('Trích xuất 21 landmarks trực tiếp trên trình duyệt người học.', 'Extract 21 hand landmarks directly in the client browser.') },
      { step: '02', name: text('Chuẩn hóa 100 Frames', '100-Frame Normalization'), detail: text('Chuẩn hóa 42 tọa độ (x,y) bất biến vị trí và gom cửa sổ thời gian.', 'Center/scale normalize 42 (x,y) features into 100-frame sequences.') },
      { step: '03', name: text('FastAPI LSTM Inference', 'FastAPI LSTM Inference'), detail: text('Mô hình Keras LSTM dự đoán từ vựng ký hiệu và độ tự tin.', 'TensorFlow/Keras LSTM predicts sign label and confidence.') },
      { step: '04', name: text('Express / MySQL & Gemini', 'Express / MySQL & Gemini'), detail: text('Lưu kết quả luyện tập, chấm điểm Quiz và hỗ trợ hỏi đáp AI.', 'Persist lesson progress, grade quizzes, and power Gemini Q&A.') }
    ],
    table: {
      caption: text('Phân tách kiến trúc 3 tầng dịch vụ trong vietnamese-sign-language-web', 'Three-service architecture in vietnamese-sign-language-web'),
      headers: [text('Dịch vụ', 'Service'), text('Cổng / Công nghệ', 'Port / Stack'), text('Trách nhiệm chính', 'Core Responsibility')],
      rows: [
        ['Frontend Web', ':5173 · React 19, Vite, Tailwind, MediaPipe', text('Giao diện khóa học, thu thập landmark camera & hiển thị phản hồi', 'Course UI, in-browser hand tracking & real-time practice feedback')],
        ['Business API', ':5000 · Node.js 20, Express, Sequelize, MySQL', text('Xác thực JWT, quản lý bài giảng/quiz, tiến độ và Gemini Chatbot', 'JWT auth, lessons/quizzes, user progress & Gemini Flash 2 integration')],
        ['AI Inference', ':8000 · Python 3.10, FastAPI, TensorFlow/Keras', text('Chuẩn hóa chuỗi đặc trưng và suy luận mô hình LSTM thời gian thực', 'Sequence normalization and low-latency LSTM sign classification')]
      ]
    },
    repoTree: [
      { path: 'aiservice/api.py & inference.py', desc: text('FastAPI endpoint, chuẩn hóa chuỗi landmark và suy luận Keras LSTM', 'FastAPI endpoint, sequence normalization, and Keras LSTM inference') },
      { path: 'backend/controllers & routes', desc: text('REST API Node.js/Express, xác thực JWT và tích hợp Gemini', 'Node.js/Express REST controllers, JWT auth, and Gemini service') },
      { path: 'frontend/src/hooks & pages', desc: text('Custom hooks bắt bàn tay MediaPipe và giao diện học/luyện tập', 'Custom MediaPipe tracking hooks and course/practice views') },
      { path: 'database/', desc: text('Schema SQL quản lý người dùng, bài học và lịch sử kiểm tra', 'MySQL schema scripts for users, lessons, and quiz history') }
    ],
    role: text(
      'Kiến trúc sư hệ thống, Backend Developer & AI Engineer (thiết kế kiến trúc 3 dịch vụ, xây dựng FastAPI LSTM service và Node.js/MySQL backend). Phạm Thị Minh Ngọc phụ trách UI/UX, Frontend và nội dung học liệu.',
      'System Architect, Backend Developer & AI Engineer (designed the 3-service architecture, FastAPI LSTM inference service, and Node.js/MySQL backend). Phạm Thị Minh Ngọc led UI/UX, Frontend, and learning content.'
    ),
    artifacts: text(
      'Mã nguồn monorepo chạy đồng thời 3 dịch vụ bằng một lệnh (npm run dev), trọng số mô hình .keras + labels.json, schema cơ sở dữ liệu MySQL và tài liệu kiến trúc.',
      'Monorepo source launching all 3 services concurrently via npm run dev, .keras LSTM model weights and label maps, MySQL schemas, and setup documentation.'
    )
  },
  {
    id: 'kt',
    category: 'ai',
    year: '2026',
    name: 'Knowledge Tracing & LLM Agent',
    repo: 'nghiencuuhocsinh',
    visual: 'kt',
    tags: ['Python', 'XGBoost', 'BKT / PFA', 'Qwen2.5 (Ollama)', 'Knowledge Tracing'],
    cardMetrics: [
      text('238.330 interactions TEST', '238,330 TEST interactions'),
      text('ROC-AUC 0.7884 · Brier 0.1782', 'ROC-AUC 0.7884 · Brier 0.1782'),
      text('328 lượt thực nghiệm Agent v3', '328 local Agent v3 runs')
    ],
    title: text('Ước lượng trạng thái kiến thức và kiểm định Agent Qwen2.5', 'Student knowledge tracing and local LLM agent audit'),
    description: text(
      'Đề tài nghiên cứu khoa học sinh viên trên dữ liệu FoundationalASSIST (1,61 triệu tương tác): so sánh 5 mô hình Knowledge Tracing và kiểm định nghiêm ngặt prototype Agent Qwen2.5 cục bộ.',
      'Student research on FoundationalASSIST (1.61M interactions): benchmarking 5 Knowledge Tracing models and rigorously auditing a local Qwen2.5 adaptive exercise agent.'
    ),
    overview: text(
      'Nghiên cứu hai câu hỏi thực nghiệm (RQ1: dự đoán kết quả làm bài trên tập student-disjoint; RQ2: chọn bài luyện tập kế tiếp từ trạng thái BKT bằng luật B+ và LLM nhỏ chạy cục bộ) với giao thức khóa cấu hình chống rò rỉ tập TEST.',
      'Investigate two locked research questions on FoundationalASSIST: RQ1 interaction outcome prediction under a strict student-disjoint split, and RQ2 adaptive problem selection combining BKT mastery states with rule policy B+ and a local Qwen2.5 LLM.'
    ),
    approach: text(
      'Làm sạch hơn 1,61 triệu dòng tương tác của 5.000 học sinh (chia 70/15/15 theo học sinh, seed 42). Đánh giá một lần duy nhất RQ1 trên 238.330 tương tác TEST; với RQ2, xây dựng pipeline BKT → 8 ứng viên metadata → Qwen2.5:1.5b (Ollama) kèm kiểm tra độ ổn định hoán vị và giao diện tự rà soát mù 40 phiếu.',
      'Cleaned 1.61M interactions across 5,000 students (student-disjoint 70/15/15 split, seed 42). Evaluated 5 RQ1 models once on 238,330 locked TEST interactions, then built an RQ2 validation prototype (BKT state → 8 candidate problems → local Qwen2.5:1.5b) with permutation invariance checks and a blind 40-item review UI.'
    ),
    engineering: [
      text('Thiết kế kỷ luật thực nghiệm nghiêm ngặt (Protocol v4): cấm tuyệt đối dùng answer_text[t], hint_count[t], saw_answer[t] làm biến dự đoán hiện tại và khóa hoàn toàn tập TEST khỏi bước chọn mô hình/prompt.', 'Strict experimental hygiene (Protocol v4): excludes contemporaneous leakage features (answer_text[t], hint_count[t], saw_answer[t]) and locks TEST away from prompt or policy tuning.'),
      text('Kiểm định trung thực hạn chế của LLM nhỏ (Qwen2.5:1.5b): dù đạt 240/240 phản hồi đúng schema hợp lệ, kiểm tra đảo thứ tự 3 hoán vị phát hiện độ ổn định chỉ đạt 5/40–6/40 học sinh (dưới ngưỡng vận hành 32/40), từ đó dừng mở TEST RQ2 đúng quy tắc khoa học.', 'Candid LLM stability audit: although Qwen2.5:1.5b achieved 240/240 schema-valid selections, 3-permutation order testing revealed 5/40–6/40 consistency (below the pre-registered 32/40 bar), halting RQ2 TEST per protocol.'),
      text('Xây dựng công cụ web cục bộ (run_foundational_rq2_review_ui.py) giấu lựa chọn của Agent cho tới khi người chấm hoàn tất 40 phiếu để tránh thiên lệch xác nhận.', 'Built a local blind-review web server (:9411) hiding Agent picks until all 40 human selections are locked to prevent confirmation bias.')
    ],
    metrics: [
      { value: '238,330', label: text('Interactions đánh giá RQ1 TEST', 'Locked RQ1 TEST interactions') },
      { value: '0.1782', label: text('Brier score tốt nhất (XGBoost)', 'Best Brier score (XGBoost)') },
      { value: '0.7884', label: text('ROC-AUC trên tập TEST', 'TEST ROC-AUC (XGBoost)') },
      { value: '240/240', label: text('Lượt Agent trả về đúng schema', 'Schema-valid local Agent runs') }
    ],
    pipeline: [
      { step: '01', name: text('Student-Disjoint Split', 'Student-Disjoint Split'), detail: text('3.500 học sinh Train (1,12M dòng), 750 Val, 750 Test.', '3,500 Train students (1.12M rows), 750 Val, 750 Test.') },
      { step: '02', name: text('RQ1 Outcome Modeling', 'RQ1 Outcome Modeling'), detail: text('So sánh Global, Problem, PFA, BKT và XGBoost theo Brier & AUC.', 'Compare Global, Problem, PFA, BKT, and XGBoost on Brier & AUC.') },
      { step: '03', name: text('RQ2 BKT + Qwen2.5 Agent', 'RQ2 BKT + Qwen2.5 Agent'), detail: text('Ước lượng mastery BKT → lọc 8 bài ứng viên → chọn bài qua Ollama.', 'Estimate BKT mastery → 8 candidate items → local Ollama selection.') },
      { step: '04', name: text('Permutation & Blind Audit', 'Permutation & Blind Audit'), detail: text('Kiểm tra bất biến thứ tự 3 hoán vị và giao diện chấm mù 40 phiếu.', '3-permutation stability audit and blind 40-item evaluation UI.') }
    ],
    table: {
      caption: text('Kết quả RQ1 chính thức trên 238.330 tương tác TEST (FoundationalASSIST v4)', 'Official RQ1 results across 238,330 single-skill TEST interactions'),
      headers: [text('Mô hình', 'Model'), text('Brier Score', 'Brier Score'), text('ROC-AUC', 'ROC-AUC'), text('Log Loss', 'Log Loss')],
      rows: [
        ['XGBoost', '0.178223', '0.788408', '0.531971'],
        ['Problem Baseline', '0.209004', '0.697131', '0.605033'],
        ['BKT (Bayesian KT)', '0.210158', '0.686573', '0.609358'],
        ['PFA (Performance Factors)', '0.210532', '0.690395', '0.609967'],
        ['Global Baseline', '0.235420', '0.500000', '0.663701']
      ]
    },
    repoTree: [
      { path: 'NCKH_Knowledge_Tracing_AI_Agent_Plan_v4_FoundationalASSIST.md', desc: text('Tài liệu thiết kế giao thức dữ liệu, khóa split và tiêu chuẩn dừng', 'Full v4 research protocol, split locks, and stopping criteria') },
      { path: 'reports/foundationalassist_v4_rq1_test.md', desc: text('Báo cáo chi tiết kết quả đánh giá RQ1 và biểu đồ calibration', 'Detailed RQ1 TEST benchmark report and calibration analysis') },
      { path: 'reports/foundationalassist_v4_rq2_selection_v3.md', desc: text('Phân tích 328 lượt chạy Agent Qwen2.5, kiểm tra hoán vị & baseline', 'Audit of 328 local Qwen2.5 runs, permutation tests, and baselines') },
      { path: 'scripts/run_foundational_rq2_review_ui.py', desc: text('Ứng dụng web loopback phục vụ quy trình tự rà soát mù hai giai đoạn', 'Local loopback web server for two-stage blind rationale review') }
    ],
    role: text(
      'Tác giả nghiên cứu độc lập: thiết kế protocol thực nghiệm chống rò rỉ dữ liệu, lập trình pipeline tiền xử lý/huấn luyện RQ1–RQ2, tích hợp Ollama Agent và xây dựng bộ công cụ kiểm định.',
      'Sole student researcher and developer: designed leakage-safe evaluation protocols, implemented RQ1/RQ2 modeling pipelines, integrated local Ollama inference, and built verification tooling.'
    ),
    artifacts: text(
      'Báo cáo thực nghiệm RQ1/RQ2, biểu đồ hiệu chuẩn xác suất (calibration plots), bảng tổng hợp JSON không chứa dữ liệu nhạy cảm và bộ kiểm thử unittest. Đề tài hiện được lưu hồ sơ trung thực (tạm gác ngày 05/10/2026 để chuẩn bị hướng nghiên cứu AI hỗ trợ ra quyết định doanh nghiệp).',
      'RQ1/RQ2 technical reports, probability calibration plots, privacy-safe summary JSON tables, and unit tests. Archived candidly on 2026-10-05 while transitioning toward evidence-grounded enterprise decision-support AI.'
    )
  },
  {
    id: 'churn',
    category: 'ml',
    year: '2026',
    name: 'Customer Churn Risk Prioritization',
    repo: 'Customer-Churn-Analysis',
    visual: 'churn',
    tags: ['Scikit-learn', 'XGBoost', 'LightGBM', 'Nested-CV', 'Pandas'],
    cardMetrics: [
      text('Fixed-Eval F2 0.7359 · Recall 83.2%', 'Fixed-Eval F2 0.7359 · Recall 83.2%'),
      text('132 cấu hình · 5×3 Nested-CV', '132 candidates · 5×3 Nested-CV'),
      text('Phát hiện 311/374 khách rời bỏ', 'Caught 311/374 churners')
    ],
    title: text('Xếp hạng rủi ro rời bỏ không rò rỉ dữ liệu', 'Leakage-free customer churn prioritization'),
    description: text(
      'Pipeline 8 notebook chống rò rỉ dữ liệu trên bộ IBM Telco: tìm kiếm cân bằng 132 cấu hình, tối ưu trọng số Feedback-Loop Ensemble và chọn ngưỡng quyết định bằng OOF F2.',
      'An 8-notebook leakage-free ML pipeline on IBM Telco: balanced 132-candidate search, feedback-loop voting ensemble optimization, and OOF F2 threshold selection.'
    ),
    overview: text(
      'Nhận diện và xếp hạng khách hàng viễn thông có nguy cơ rời bỏ dịch vụ cao nhất, ưu tiên tối đa hóa độ phủ (Recall thông qua thước đo F2) trong khi vẫn giữ ràng buộc Precision ≥ 0,50 để kiểm soát chi phí cảnh báo sai.',
      'Rank telecom customers by churn risk, maximizing churner recall via the F2 metric while enforcing a strict out-of-fold Precision ≥ 0.50 floor to keep retention alerts actionable.'
    ),
    approach: text(
      'Đóng gói toàn bộ bước điền khuyết, chuẩn hóa, mã hóa, chọn đặc trưng (None / Mutual Information / L1) và mô hình bên trong pipeline an toàn theo từng fold. So sánh 132 ứng viên qua 7 họ thuật toán cùng Feedback-Loop Voting Ensemble (ExtraTrees, Random Forest, XGBoost, LightGBM), kiểm định lại bằng Repeated Nested-CV 5×3.',
      'Encapsulates imputation, scaling, encoding, feature selection (None / Mutual Information / L1), and estimators inside fold-safe pipelines. Evaluates 132 candidates across 7 model families plus a Feedback-Loop Soft Voting Ensemble, audited with 5×3 Repeated Nested-CV.'
    ),
    engineering: [
      text('Loại bỏ triệt để rò rỉ tiền xử lý phổ biến: bỏ LabelEncoder gây thứ tự giả trên biến định danh, không fit Scaler hay SMOTENC trước khi chia CV, và tính lại scale_pos_weight ngay trong từng lượt fit.', 'Eliminated classic tabular leakage: removed ordinal LabelEncoder misuse on nominals, banned pre-CV scaling/SMOTENC, and recomputed XGBoost class weights strictly inside each fold.'),
      text('Feedback-Loop Ensemble học trọng số từ dự đoán inner-OOF theo mục tiêu F2 có sàn precision, hội tụ sau 7 vòng với trọng số cuối XGBoost 0,6843 + LightGBM 0,3157.', 'Feedback-Loop Soft Voting learns ensemble weights from inner-OOF predictions under constrained F2, converging in 7 iterations to 0.6843 XGBoost + 0.3157 LightGBM.'),
      text('Đóng gói toàn bộ bước tiền xử lý + mô hình + ngưỡng OOF (τ = 0,460) thành một file robust_churn_pipeline.joblib duy nhất để suy luận trực tiếp trên dữ liệu thô.', 'Bundled preprocessing, feature engineering, ensemble estimator, and OOF threshold (τ = 0.460) into a single robust_churn_pipeline.joblib artifact for raw-CSV inference.')
    ],
    metrics: [
      { value: '0.7359', label: text('Fixed-Evaluation F2 Score', 'Fixed-Evaluation F2 Score') },
      { value: '83.16%', label: text('Recall (bắt đúng 311/374 churn)', 'Recall (311/374 churners)') },
      { value: '0.6697', label: text('Fixed-Evaluation PR-AUC', 'Fixed-Evaluation PR-AUC') },
      { value: 'τ = 0.460', label: text('Ngưỡng chọn từ OOF F2', 'OOF-selected threshold') }
    ],
    pipeline: [
      { step: '01', name: text('Inventory & Train-Only EDA', 'Inventory & Train-Only EDA'), detail: text('Kiểm tra hash dữ liệu, tách split cố định và chỉ EDA trên tập Train.', 'Verify SHA256 hashes, lock splits, and restrict EDA to training data.') },
      { step: '02', name: text('Fold-Safe Feature Pipeline', 'Fold-Safe Feature Pipeline'), detail: text('Tạo charges_per_tenure, service_count; ghép 3 nhánh selector cân bằng.', 'Engineer domain features and pair None, MI, and L1 branches equally.') },
      { step: '03', name: text('132-Candidate & Nested Audit', '132-Candidate & Nested Audit'), detail: text('Huấn luyện Feedback-Loop Ensemble và kiểm định chéo lồng nhau 5×3.', 'Run Feedback-Loop Ensemble search and 5×3 Repeated Nested-CV audit.') },
      { step: '04', name: text('OOF Threshold & Packaging', 'OOF Threshold & Packaging'), detail: text('Chọn ngưỡng τ = 0,460 từ OOF và xuất pipeline .joblib + danh sách hành động.', 'Lock τ = 0.460 from OOF F2 and export single .joblib predictor.') }
    ],
    table: {
      caption: text('Tổng hợp chỉ số đánh giá chính thức trong Customer-Churn-Analysis', 'Verified evaluation metrics from Customer-Churn-Analysis'),
      headers: [text('Cấu hình / Tập đánh giá', 'Configuration / Split'), text('F2 Score', 'F2 Score'), text('Recall / PR-AUC', 'Recall / PR-AUC'), text('Ghi chú kiểm định', 'Audit Note')],
      rows: [
        ['Feedback-Loop Ensemble (CV)', '0.7269 ± 0.0116', 'Recall 80.67% · PR-AUC 0.6655', text('Thắng ràng buộc Precision ≥ 0.50 trên tập phát triển', 'Winner under Precision ≥ 0.50 constraint')],
        ['Fixed Evaluation (n = 1,409)', '0.7359', 'Recall 83.16% · PR-AUC 0.6697', text('Phát hiện 311/374 churn, 95% bootstrap CI [79.4%, 86.6%]', '311/374 churners found, 95% CI [79.4%, 86.6%]')],
        ['Nested-CV XGBoost (5×3)', '0.7267 ± 0.0139', 'Selected in 8/15 outer splits', text('ΔF2 vs RF +0.0078 (95% CI đi qua 0 → không tuyên bố tuyệt đối)', 'ΔF2 vs RF +0.0078 (CI crosses 0 → honest reporting)')],
        ['Nested-CV Random Forest (5×3)', '0.7188 ± 0.0143', 'Selected in 5/15 outer splits', text('Kiểm định độc lập toàn bộ preprocessing + threshold inner OOF', 'Full inner-OOF threshold & selector audit')]
      ]
    },
    repoTree: [
      { path: 'notebooks/01..08_*.ipynb', desc: text('Chuỗi 8 notebook khép kín từ thu thập dữ liệu đến demo dự đoán', 'End-to-end 8-notebook workflow from data audit to inference demo') },
      { path: 'models/metrics/robust_*.csv', desc: text('Bảng kết quả CV, nested-CV, bootstrap CI và độ ổn định đặc trưng', 'Exported CV summaries, nested outer folds, and feature stability CSVs') },
      { path: 'tools/rebuild_pipeline_notebooks.py', desc: text('Công cụ tái tạo cấu trúc notebook nhất quán và kiểm thử pytest', 'Reproducible notebook builder and automated pytest suite') },
      { path: 'reports/final_report/', desc: text('Báo cáo tổng kết phương pháp và biểu đồ Precision-Recall thực nghiệm', 'Final methodology report and precision-recall figures') }
    ],
    artifactImage: {
      src: 'assets/projects/churn.png',
      caption: text(
        'Biểu đồ Precision-Recall gốc (AP = 0.67) xuất trực tiếp từ tập Fixed Evaluation trong repository Customer-Churn-Analysis.',
        'Original Precision-Recall curve (AP = 0.67) exported directly from the Fixed Evaluation split in Customer-Churn-Analysis.'
      )
    },
    role: text(
      'Thực hiện toàn bộ quy trình khoa học dữ liệu: tái cấu trúc pipeline chống rò rỉ, thiết kế thực nghiệm 132 cấu hình & Nested-CV, phân tích thống kê có khoảng tin cậy và đóng gói mô hình dự đoán.',
      'Executed the complete data science lifecycle: refactored leakage-free pipelines, designed the 132-candidate and Nested-CV experiments, ran paired confidence-interval audits, and packaged inference.'
    ),
    artifacts: text(
      'Notebook 01–08, bộ kiểm thử pytest, 16 bảng CSV metrics/manifest và mô hình đóng gói. Kết quả Fixed Evaluation được ghi nhận rõ là development confirmation; cần dữ liệu ngoài mẫu theo thời gian để xác nhận độc lập trước khi vận hành thương mại.',
      'Notebooks 01–08, pytest suite, 16 metric/manifest CSV artifacts, and serialized pipeline. Fixed-evaluation metrics are transparently documented as development confirmation pending external temporal validation.'
    )
  },
  {
    id: 'apriori',
    category: 'ml',
    year: '2026',
    name: 'Telco Churn Apriori Mining',
    repo: 'Telco-Churn-Apriori',
    visual: 'rules',
    tags: ['Python 3.12', 'mlxtend Apriori', 'Pandas', 'Data Mining', 'Jupyter'],
    cardMetrics: [
      text('7.043 khách hàng · 42 mục Boolean', '7,043 customers · 42 Boolean items'),
      text('11.604 tập phổ biến → 261 luật', '11,604 itemsets → 261 clean rules'),
      text('Lift 2.63× · Confidence 69.9%', 'Lift 2.63× · Confidence 69.9%')
    ],
    title: text('Khai phá luật kết hợp trên dữ liệu rời bỏ viễn thông', 'Association rule mining on telecom churn data'),
    description: text(
      'Khai phá luật kết hợp trên 7.043 khách hàng viễn thông: rời rạc hóa 42 mục giao dịch Boolean, lọc luật dư thừa và đối chiếu độ nhạy ngưỡng support.',
      'Association rule mining across 7,043 telecom customers: encoding 42 Boolean transaction items, pruning redundant rules, and auditing support sensitivity.'
    ),
    overview: text(
      'Khám phá những tổ hợp đặc điểm dịch vụ và hợp đồng thường xuất hiện cùng trạng thái Churn=Yes, chuyển các con số thống kê thành giả thuyết khảo sát khách hàng có căn cứ.',
      'Uncover multi-factor combinations of contract, tenure, and internet features co-occurring with Churn=Yes, translating raw counts into evidence-backed retention hypotheses.'
    ),
    approach: text(
      'Làm sạch dữ liệu gốc (xử lý 11 dòng TotalCharges trống khi tenure = 0 mà không sinh mẫu giả), mã hóa mỗi khách hàng thành giao dịch 15/42 mục True, chạy thuật toán Apriori (support ≥ 0,05, confidence ≥ 0,40, lift ≥ 1,5, tối đa 3 điều kiện tiền đề) và lọc bỏ các luật mở rộng không tăng quá 2 điểm phần trăm confidence.',
      'Preserves natural class prevalence across 7,043 customers (handling 11 zero-tenure blank charges), encodes 15 active items out of 42 Boolean features per customer, runs Apriori (support ≥ 0.05, confidence ≥ 0.40, lift ≥ 1.5, max 3 antecedents), and prunes redundant extensions gaining ≤ 2 percentage points in confidence.'
    ),
    engineering: [
      text('Kiểm tra toàn vẹn dữ liệu bằng mã băm SHA256 giữa Notebook 01 → 02 → 03 để đảm bảo mọi bảng luật và biểu đồ đều sinh từ đúng một phiên bản dữ liệu sạch.', 'Enforces SHA256 input verification across Notebooks 01 → 02 → 03 so downstream rule tables and figures always match the exact cleaned dataset.'),
      text('Lọc dư thừa có định lượng: từ 659 luật mục tiêu {Churn=Yes} ban đầu (tại support 0,05), giữ lại 530 luật đạt ngưỡng và cô đọng thành 261 luật không dư thừa.', 'Quantitative redundancy pruning: narrows 659 target {Churn=Yes} rules at 0.05 support down to 530 threshold-passing rules and 261 non-redundant rules.'),
      text('Diễn giải đúng bản chất thống kê: nhấn mạnh luật kết hợp phản ánh mối liên hệ đồng xuất hiện chứ không khẳng định quan hệ nhân quả, kèm kiểm chứng tính tay từng chỉ số.', 'Rigorous statistical framing: distinguishes co-occurrence from causality, prevents overlapping customer double-counting, and verifies key rules with manual count checks.')
    ],
    metrics: [
      { value: '7,043', label: text('Giao dịch khách hàng thực tế', 'Customer transactions') },
      { value: '261 Rules', label: text('Luật {Churn=Yes} sau lọc dư thừa', 'Pruned {Churn=Yes} rules') },
      { value: '69.88%', label: text('Confidence luật tiêu biểu', 'Featured rule confidence') },
      { value: '2.63×', label: text('Lift (Cáp quang + Tenure 0–12m)', 'Lift (Fiber + 0–12m tenure)') }
    ],
    pipeline: [
      { step: '01', name: text('Làm sạch & EDA (NB 01)', 'Cleaning & EDA (NB 01)'), detail: text('Xử lý TotalCharges trống khi tenure=0, xuất 6 biểu đồ tỷ lệ nền.', 'Resolve zero-tenure charges, log SHA256, and plot 6 baseline charts.') },
      { step: '02', name: text('Rời rạc hóa 42 mục (NB 02)', '42-Item Encoding (NB 02)'), detail: text('Chia nhóm tenure (0–12..>48) & phân vị phí tháng thành Boolean.', 'Bin tenure and monthly-charge tertiles into 42 Boolean items.') },
      { step: '03', name: text('Apriori & Lọc luật dư thừa', 'Apriori & Redundancy Filter'), detail: text('Sinh 11.604 tập phổ biến, lọc lift ≥ 1,5 và loại luật con trùng lặp.', 'Mine 11,604 itemsets, apply lift ≥ 1.5, and prune +2pp extensions.') },
      { step: '04', name: text('Diễn giải 7 luật tiêu biểu', '7-Rule Interpretation (NB 03)'), detail: text('Kiểm tra số đếm 645/923 khách và đối chiếu độ nhạy support 0,10.', 'Verify exact customer counts (645/923) and compare 0.10 support.') }
    ],
    table: {
      caption: text('Đối chiếu độ nhạy ngưỡng Support trong Telco-Churn-Apriori', 'Support threshold sensitivity analysis in Telco-Churn-Apriori'),
      headers: [text('Ngưỡng Support', 'Min Support'), text('Tập phổ biến', 'Frequent Itemsets'), text('Luật {Churn=Yes}', 'Target Rules'), text('Sau lọc dư thừa', 'Non-Redundant Rules')],
      rows: [
        ['Support ≥ 0.05', '11,604', '659 (530 đạt conf/lift)', '261'],
        ['Support ≥ 0.10', '3,717', '221 (195 đạt conf/lift)', '137'],
        [text('Luật tiêu biểu (Fiber + 0–12m)', 'Featured Rule (Fiber + 0–12m)'), 'Support 9.16%', 'Confidence 69.88%', 'Lift 2.63× (645 / 923)']
      ]
    },
    repoTree: [
      { path: 'notebooks/apriori/01..03_*.ipynb', desc: text('Ba notebook lưu sẵn output từ EDA, sinh giao dịch đến diễn giải luật', 'Three executed notebooks covering EDA, Apriori mining, and rule review') },
      { path: 'reports/apriori/figures/', desc: text('10 biểu đồ phân bố, độ nhạy support và mức độ chồng lấn giữa các luật', '10 publication-ready charts of distributions, sensitivity, and overlap') },
      { path: 'reports/apriori/tables/', desc: text('Bảng tỷ lệ EDA, bảng luật đầy đủ và danh sách luật sau lọc dư thừa', 'Full EDA summaries, raw rule tables, and pruned rule exports') },
      { path: 'reports/apriori/apriori_report_and_study_guide.md', desc: text('Báo cáo phân tích phương pháp, tính tay kiểm chứng và giới hạn', 'Comprehensive methodology report and manual verification guide') }
    ],
    role: text(
      'Thiết kế quy trình rời rạc hóa giao dịch, lập trình thực nghiệm Apriori, xây dựng bộ lọc luật dư thừa, trực quan hóa 10 biểu đồ và biên soạn báo cáo phương pháp.',
      'Designed transaction discretization, implemented Apriori mining and redundancy pruning, generated 10 analytical figures, and authored the methodology report.'
    ),
    artifacts: text(
      'Ba Jupyter Notebook đã chạy sẵn kết quả, bảng luật CSV, 10 biểu đồ PNG và tài liệu giải thích phương pháp. Các luật mô tả quan hệ đồng xuất hiện trên tập dữ liệu hiện có, không thay thế kiểm định nhân quả.',
      'Three executed Jupyter notebooks, CSV rule tables, 10 analytical figures, and study documentation. Rules describe observational co-occurrence rather than causal intervention effects.'
    )
  },
  {
    id: 'vsl-model',
    category: 'cv',
    year: '2025',
    name: 'Holistic Sign Recognition',
    repo: 'Vietnamese-Sign-Language-byVu',
    visual: 'pose',
    tags: ['TensorFlow', 'MediaPipe Holistic', 'OpenCV', 'Streamlit', 'NumPy'],
    cardMetrics: [
      text('Thân trên + 2 bàn tay (Holistic)', 'Upper-body + dual-hand keypoints'),
      text('Nội suy chuỗi thời gian & Augment', 'Temporal interpolation & augment'),
      text('Giao diện thử nghiệm Streamlit', 'Live Streamlit webcam testbed')
    ],
    title: text('Nhận diện ký hiệu toàn thân trên và hai bàn tay', 'Upper-body and dual-hand holistic sign recognition'),
    description: text(
      'Pipeline nghiên cứu trích xuất đồng thời khung xương thân trên và hai bàn tay bằng MediaPipe Holistic, nội suy chuỗi thời gian cho mô hình học sâu TensorFlow.',
      'An experimental recognition pipeline capturing upper-body pose and both hands with MediaPipe Holistic, paired with temporal sequence interpolation for TensorFlow.'
    ),
    overview: text(
      'Nhiều từ vựng ngôn ngữ ký hiệu Việt Nam phụ thuộc vào cả hai bàn tay và vị trí tương đối với vùng ngực/vai. Dự án xây dựng pipeline xử lý chuỗi toàn diện cho webcam và video.',
      'Many Vietnamese signs rely on two-handed motion relative to the torso and shoulders. This project explores holistic landmark sequence extraction and classification from video or webcam streams.'
    ),
    approach: text(
      'Sử dụng MediaPipe Holistic thu thập tọa độ thân trên cùng hai bàn tay, áp dụng nội suy theo trục thời gian để đồng bộ độ dài chuỗi video khác tốc độ, kết hợp tăng cường dữ liệu hình học trước khi đưa vào mạng TensorFlow và giao diện thử nghiệm Streamlit.',
      'Applies MediaPipe Holistic to capture upper-body and dual-hand keypoints, performs temporal interpolation to standardize variable-speed clips, augments sequences, and serves predictions in Streamlit.'
    ),
    engineering: [
      text('Xử lý đồng thời đặc trưng tư thế thân trên (Pose) và hai bàn tay (Left + Right Hand), mở rộng không gian biểu diễn cho các ký hiệu hai tay phức tạp.', 'Jointly encodes upper-body pose and bilateral hand landmarks to represent compound two-handed signs accurately.'),
      text('Nội suy chuỗi theo thời gian (temporal interpolation) giúp chuẩn hóa các đoạn video quay ở tốc độ khung hình hoặc nhịp độ biểu diễn khác nhau.', 'Temporal sequence interpolation normalizes variable-length sign recordings into fixed-length model inputs.'),
      text('Xây dựng bộ script tiền xử lý, tăng cường dữ liệu (augmentation) và ứng dụng Streamlit hỗ trợ kiểm tra trực quan qua webcam.', 'Includes dedicated preprocessing, coordinate augmentation scripts, label mapping, and an interactive Streamlit webcam app.')
    ],
    metrics: [
      { value: 'Holistic', label: text('Pose thân trên + 2 bàn tay', 'Pose + left & right hands') },
      { value: 'Temporal', label: text('Nội suy chuẩn hóa độ dài chuỗi', 'Sequence length interpolation') },
      { value: 'Augment', label: text('Tăng cường biến đổi tọa độ', 'Landmark data augmentation') },
      { value: 'Streamlit', label: text('Thử nghiệm trực tiếp qua video/cam', 'Interactive video/cam UI') }
    ],
    pipeline: [
      { step: '01', name: text('Video / Webcam Capture', 'Video / Webcam Capture'), detail: text('Đọc luồng khung hình bằng OpenCV từ tệp video hoặc camera.', 'Read frame sequences via OpenCV from video clips or live camera.') },
      { step: '02', name: text('MediaPipe Holistic', 'MediaPipe Holistic'), detail: text('Trích xuất đồng bộ điểm khớp thân trên, tay trái và tay phải.', 'Extract synchronized upper-body, left-hand, and right-hand landmarks.') },
      { step: '03', name: text('Interpolation & Augment', 'Interpolation & Augment'), detail: text('Nội suy theo thời gian và biến đổi tăng cường độ bền mẫu.', 'Temporally interpolate sequences and apply geometric augmentations.') },
      { step: '04', name: text('TensorFlow + Streamlit', 'TensorFlow + Streamlit'), detail: text('Dự đoán nhãn ký hiệu theo chuỗi và hiển thị trực quan.', 'Run TensorFlow sequence inference inside a Streamlit testbed.') }
    ],
    table: {
      caption: text('Các khối chức năng trong repository Vietnamese-Sign-Language-byVu', 'Core modules inside Vietnamese-Sign-Language-byVu'),
      headers: [text('Giai đoạn', 'Stage'), text('Kỹ thuật áp dụng', 'Technique'), text('Mục đích kỹ thuật', 'Engineering Purpose')],
      rows: [
        ['Keypoint Extraction', 'MediaPipe Holistic + OpenCV', text('Bắt đồng thời tương quan vị trí hai tay so với thân trên', 'Capture bilateral hand trajectories relative to upper torso')],
        ['Sequence Alignment', 'Temporal Interpolation', text('Đưa các clip dài/ngắn khác nhau về cùng số bước thời gian', 'Standardize variable-duration sign clips to uniform sequence length')],
        ['Training Prep', 'Landmark Augmentation + Label Map', text('Tăng độ đa dạng góc lệch nhỏ và quản lý từ điển nhãn', 'Improve robustness to slight camera shifts and map vocabulary IDs')],
        ['Experiment UI', 'TensorFlow + Streamlit', text('Kiểm tra nhanh phản hồi mô hình trên video và webcam thực', 'Rapid interactive testing on uploaded videos and live webcam')]
      ]
    },
    repoTree: [
      { path: 'Data processing & augmentation scripts', desc: text('Trích xuất chuỗi landmark Holistic, nội suy thời gian và nhân bản mẫu', 'Holistic landmark extraction, temporal interpolation, and augmentation') },
      { path: 'Label map & model config', desc: text('Ánh xạ nhãn từ vựng ký hiệu và cấu hình đầu vào mô hình TensorFlow', 'Sign vocabulary mapping and TensorFlow sequence input definitions') },
      { path: 'Streamlit experiment app', desc: text('Giao diện thử nghiệm nhận diện từ video/webcam trực quan', 'Interactive Streamlit interface for webcam and video testing') }
    ],
    role: text(
      'Thực nghiệm độc lập toàn bộ pipeline trích xuất đặc trưng MediaPipe Holistic, chuẩn hóa/tăng cường chuỗi thời gian và xây dựng giao diện kiểm thử trong nhánh nghiên cứu byVu.',
      'Independently built the MediaPipe Holistic extraction pipeline, temporal interpolation and augmentation routines, and the Streamlit evaluation interface.'
    ),
    artifacts: text(
      'Bộ script tiền xử lý và tăng cường dữ liệu chuỗi landmark, bảng ánh xạ nhãn từ vựng và ứng dụng thử nghiệm Streamlit.',
      'Landmark sequence preprocessing and augmentation scripts, vocabulary label maps, and the Streamlit testbed application.'
    )
  },
  {
    id: 'car-damage',
    category: 'cv',
    year: '2025',
    name: 'Car Damage Classification',
    repo: 'car_damage',
    visual: 'car',
    tags: ['PyTorch', 'torchvision', 'OpenCV', 'Flask', 'Docker'],
    cardMetrics: [
      text('PyTorch + torchvision CNN', 'PyTorch + torchvision CNN'),
      text('Phân loại vết xước, móp, vỡ kính', 'Scratch, dent & glass classes'),
      text('Flask Web + Dockerfile đóng gói', 'Flask Web + Dockerfile ready')
    ],
    title: text('Phân loại hư hỏng thân vỏ ô tô từ ảnh chụp', 'Vehicle exterior damage classification from photos'),
    description: text(
      'Ứng dụng web phân loại các dạng hư hỏng xe hơi (trầy xước, móp méo, vỡ kính) bằng mô hình học sâu PyTorch kết hợp backend Flask.',
      'A deep learning web application classifying vehicle damage types (scratches, dents, shattered glass) with PyTorch, torchvision, and Flask.'
    ),
    overview: text(
      'Hỗ trợ quy trình kiểm tra sơ bộ tình trạng ngoại thất ô tô thông qua ảnh chụp: người dùng tải ảnh xe lên giao diện web để nhận kết quả phân loại loại hư hỏng nhanh chóng.',
      'Streamline preliminary vehicle exterior inspection from photographs: users upload a car image via a web form or cURL endpoint to classify visible damage categories.'
    ),
    approach: text(
      'Tách bạch quy trình huấn luyện (scripts/train_model.py, preprocess.py với PyTorch & torchvision) khỏi dịch vụ suy luận web Flask (app/routes.py), quản lý trọng số model.pth tách rời khỏi Git và hỗ trợ đóng gói bằng Dockerfile.',
      'Separates offline training and image preparation (PyTorch, torchvision, PIL/OpenCV) from a lightweight Flask web inference router, keeping large model.pth weights out of Git and providing a Dockerfile.'
    ),
    engineering: [
      text('Chuẩn hóa luồng tiền xử lý ảnh đồng nhất giữa lúc huấn luyện (preprocess.py) và lúc suy luận trực tuyến qua Flask bằng PIL và OpenCV.', 'Consistent image resize and tensor normalization shared between offline training scripts and live Flask request handling.'),
      text('Thiết kế endpoint hỗ trợ cả giao diện upload trực quan trên trình duyệt lẫn kiểm thử tự động nhanh qua dòng lệnh cURL.', 'Supports both interactive HTML/Bootstrap browser uploads and scriptable multipart cURL testing.'),
      text('Tách lưu trữ trọng số mô hình dung lượng lớn (model.pth) ra khỏi lịch sử Git kết hợp tài liệu TRAINING.md và Dockerfile.', 'Cleanly separates binary model checkpoints from source control alongside dedicated training docs and Docker containerization.')
    ],
    metrics: [
      { value: 'PyTorch', label: text('Huấn luyện CNN với torchvision', 'CNN training via torchvision') },
      { value: 'Flask API', label: text('Giao diện web & REST upload', 'Web UI & multipart upload API') },
      { value: 'OpenCV', label: text('Tiền xử lý & chuẩn hóa ảnh', 'Image preprocessing pipeline') },
      { value: 'Docker', label: text('Cấu hình đóng gói môi trường', 'Containerized deployment spec') }
    ],
    pipeline: [
      { step: '01', name: text('Image Upload / cURL', 'Image Upload / cURL'), detail: text('Người dùng gửi ảnh xe qua form web hoặc HTTP POST.', 'Submit vehicle photo through web interface or HTTP POST.') },
      { step: '02', name: text('PIL & OpenCV Prep', 'PIL & OpenCV Prep'), detail: text('Đọc ảnh, chuẩn hóa kích thước và biến đổi sang tensor.', 'Decode image, resize, and normalize into PyTorch tensor.') },
      { step: '03', name: text('PyTorch Inference', 'PyTorch Inference'), detail: text('Nạp model.pth dự đoán nhóm hư hỏng (trầy, móp, vỡ kính).', 'Evaluate model.pth across scratch, dent, and glass classes.') },
      { step: '04', name: text('Flask Result View', 'Flask Result View'), detail: text('Hiển thị ảnh xe kèm nhãn phân loại trên giao diện người dùng.', 'Render uploaded vehicle image alongside predicted damage label.') }
    ],
    table: {
      caption: text('Thành phần kiến trúc trong dự án car_damage', 'Component breakdown in the car_damage repository'),
      headers: [text('Tầng', 'Layer'), text('Công nghệ', 'Technology'), text('Chức năng', 'Function')],
      rows: [
        ['Modeling', 'PyTorch, torchvision', text('Huấn luyện và trích xuất đặc trưng phân loại ảnh hư hỏng xe', 'Train and evaluate image classification models for car damage')],
        ['Image Processing', 'PIL, OpenCV', text('Chuẩn bị dữ liệu huấn luyện (preprocess.py) và xử lý ảnh tải lên', 'Dataset preparation and online request tensor transforms')],
        ['Web Serving', 'Flask, HTML, Bootstrap', text('Định tuyến HTTP (routes.py), nhận file ảnh và trả kết quả trực quan', 'HTTP routing, file handling, and result rendering')],
        ['Packaging', 'Dockerfile & TRAINING.md', text('Tài liệu hóa thuật toán/metrics và đóng gói môi trường chạy', 'Training documentation and container setup')]
      ]
    },
    repoTree: [
      { path: 'app/routes.py & templates/index.html', desc: text('Flask router tiếp nhận ảnh tải lên, gọi mô hình và trả kết quả', 'Flask inference routes and Bootstrap upload interface') },
      { path: 'scripts/train_model.py & preprocess.py', desc: text('Script tiền xử lý tập ảnh và huấn luyện mô hình PyTorch', 'Dataset preprocessing and PyTorch model training scripts') },
      { path: 'TRAINING.md & Dockerfile', desc: text('Tài liệu quy trình huấn luyện và cấu hình đóng gói container', 'Training notes, metrics documentation, and Docker specification') }
    ],
    role: text(
      'Tác giả thực hiện toàn bộ dự án học tập tại Đại học Phenikaa: chuẩn bị dữ liệu, huấn luyện mô hình phân loại PyTorch và xây dựng ứng dụng web Flask.',
      'Sole developer for this Phenikaa University project: handled image preprocessing, PyTorch model training, and Flask web integration.'
    ),
    artifacts: text(
      'Mã nguồn ứng dụng Flask, bộ script huấn luyện/tiền xử lý, ảnh kiểm thử mẫu, tài liệu TRAINING.md và Dockerfile.',
      'Flask web application source, training and preprocessing scripts, sample test images, TRAINING.md documentation, and Dockerfile.'
    )
  }
];

export const softwareProjects = [
  {
    id: 'warehouse',
    name: 'Warehouse Management System',
    repo: 'Thiet_Ke_Kho_hang_pttkpm123',
    domain: text('Enterprise Web · Phân quyền 3 vai trò', 'Enterprise Web · 3-Role RBAC'),
    stack: ['Java', 'Spring Boot', 'Thymeleaf', 'MySQL'],
    summary: text(
      'Ứng dụng web quản lý kho hàng phân quyền chặt chẽ (Manager, Seller, Customer), xử lý vòng đời sản phẩm, đồng bộ tồn kho tự động và lập hóa đơn đa mặt hàng.',
      'Role-based warehouse web application (Manager, Seller, Customer) managing product catalogs, live stock updates, and multi-item customer invoicing.'
    ),
    highlight: text('Nhóm trưởng · Thiết kế OOP & nghiệp vụ cùng Nguyễn Hữu Tình', 'Team Lead · OOP architecture & workflows with Nguyễn Hữu Tình')
  },
  {
    id: 'musicbox',
    name: 'Music Box Booking & Operations',
    repo: 'MusicBoxManagement.Wpf',
    domain: text('Desktop App · Cloud MySQL (Aiven TLS)', 'Desktop App · Cloud MySQL (Aiven TLS)'),
    stack: ['C#', 'WPF .NET 4.7.2', 'MySQL (VerifyFull)', 'MVVM / Services'],
    summary: text(
      'Phần mềm quản lý đặt phòng Music Box theo ca (09:00–12:00, 13:00–23:00), nhận phòng walk-in/booking, gọi món, tính hóa đơn, xuất báo cáo Excel và phân quyền Admin/Manager/Staff.',
      'Shift-aware room booking and POS desktop suite supporting walk-in/reservation check-ins, F&B billing, Excel reporting, and TLS-verified Aiven MySQL.'
    ),
    highlight: text('Đạt 34/34 nhóm kiểm thử luồng MySQL Release & tài liệu ERD đầy đủ', '34/34 verified MySQL release flow groups & full ERD documentation')
  },
  {
    id: 'todolist',
    name: 'Bilingual Task & Calendar App',
    repo: '2025_2_LTTBDD_N03_Nhom_17',
    domain: text('Mobile App · Đa ngôn ngữ VI / EN', 'Mobile App · Bilingual VI / EN'),
    stack: ['Dart', 'Flutter', 'Material Design', 'table_calendar'],
    summary: text(
      'Ứng dụng di động quản lý công việc tích hợp lịch tháng tương tác, thanh tiến trình hoàn thành theo thời gian thực và chuyển đổi ngôn ngữ Việt / Anh tức thì.',
      'Cross-platform Flutter mobile app featuring interactive monthly calendar filtering, live completion progress bars, and instant Vietnamese/English switching.'
    ),
    highlight: text('Project Manager & Developer · Phát triển cùng Phạm Thị Minh Ngọc', 'Project Manager & Developer · Built with Phạm Thị Minh Ngọc')
  }
];
