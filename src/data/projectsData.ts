export type WorkCategory =
  | "All"
  | "AI & RAG"
  | "Computer Vision"
  | "Automation"
  | "Voice & Agents"
  | "Full-Stack & ML";

export type MockupVariant =
  | "lumina"
  | "intellidoc"
  | "greo"
  | "luma"
  | "buzzflow"
  | "cratetracker"
  | "testio"
  | "mlsuite"
  | "codelens"
  | "opticid";

export interface ProjectItem {
  num: string;
  id: string;
  title: string;
  category: string;
  filterGroup: Exclude<WorkCategory, "All">;
  filterGroups?: Exclude<WorkCategory, "All">[];
  tagline: string;
  description: string;
  tools: string[];
  highlights: string[];
  metric: string;
  year: string;
  image?: string;
  mockup?: MockupVariant;
  link: string;
  featuredOnHome?: boolean;
}

export const WORK_CATEGORIES: WorkCategory[] = [
  "All",
  "AI & RAG",
  "Computer Vision",
  "Automation",
  "Voice & Agents",
  "Full-Stack & ML",
];

export const ALL_PROJECTS: ProjectItem[] = [
  {
    num: "01",
    id: "bottle-detection",
    title: "Bottle Detection",
    category: "Computer Vision",
    filterGroup: "Computer Vision",
    tagline:
      "Real-time industrial conveyor object detection & automated sorting pipeline with 98.4% precision.",
    description:
      "Designed and trained a real-time computer vision inspection pipeline tailored for high-speed manufacturing lines, identifying bottle defects, alignment, and throughput counts at sub-25ms latency.",
    tools: ["Python", "OpenCV", "YOLOv8", "Inference"],
    highlights: [
      "98.4% detection precision under variable lighting",
      "Real-time frame stream inference and automated rejection triggers",
      "Optimized model weights for industrial camera feeds",
    ],
    metric: "98.4% Precision",
    year: "2025",
    image: "/images/bottle_detection.png",
    link: "https://github.com/ashishdabhi019",
    featuredOnHome: true,
  },
  {
    num: "02",
    id: "fire-smoke-detection",
    title: "Fire & Smoke Detection",
    category: "Computer Vision",
    filterGroup: "Computer Vision",
    tagline:
      "Autonomous surveillance hazard identification & alerting deep vision models.",
    description:
      "Multi-camera hazard surveillance system detecting early smoke plumes and open flames in industrial and warehouse environments with instant alert dispatch.",
    tools: ["Python", "YOLOv8", "OpenCV", "Deep Learning"],
    highlights: [
      "Early-stage smoke & flame multi-class detection",
      "Low false-positive filtering across day/night feeds",
      "Automated alert webhooks and snapshot logging",
    ],
    metric: "Real-Time Edge",
    year: "2025",
    image: "/images/smoke_detection.png",
    link: "https://github.com/ashishdabhi019",
    featuredOnHome: true,
  },
  {
    num: "03",
    id: "lumina-ai",
    title: "Lumina AI",
    category: "AI & RAG",
    filterGroup: "AI & RAG",
    tagline:
      "Live conveyor-belt web chatbot helping managers, operators & workers query policies, belt thresholds and all parameters.",
    description:
      "Offline RAG chatbot embedded inside the company's live conveyor-belt management web app — helping managers, line operators, and plant workers check SOP policies, belt speed/load thresholds, and live machine parameters instantly on NVIDIA Jetson.",
    tools: ["Python", "FastAPI", "Ollama", "FAISS", "NVIDIA Jetson"],
    highlights: [
      "Built for managers, line operators & workers inside the live conveyor web app",
      "Instant retrieval of SOP policies, belt thresholds & equipment parameters",
      "100% offline FAISS RAG + LoRA fine-tuned Gemma 3.5B on NVIDIA Jetson",
    ],
    metric: "Live Plant AI Chat",
    year: "2025",
    mockup: "lumina",
    link: "https://github.com/ashishdabhi019",
    featuredOnHome: true,
  },
  {
    num: "04",
    id: "intellidoc-engine",
    title: "IntelliDoc Engine",
    category: "AI & RAG",
    filterGroup: "AI & RAG",
    tagline:
      "AI document reader that turns invoices, contracts & messy PDFs into clean structured data — zero manual typing.",
    description:
      "Enterprise AI document processing pipeline powered by Claude API and FastAPI. Automatically reads uploaded PDFs, invoices, and contracts to extract verified vendor, date, line-item, and total fields with zero manual data entry.",
    tools: ["FastAPI", "Claude API", "Python", "Pydantic"],
    highlights: [
      "Upload any invoice, contract or scanned PDF to extract clean tables & fields",
      "Strict Pydantic schema checks guarantee accurate, ready-to-use records",
      "Automated confidence scoring ready for ERP & accounting workflows",
    ],
    metric: "AI Document Parser",
    year: "2025",
    mockup: "intellidoc",
    link: "https://github.com/ashishdabhi019",
  },
  {
    num: "05",
    id: "greo-voice-assistant",
    title: "Greo",
    category: "Voice & Agents",
    filterGroup: "Voice & Agents",
    tagline:
      "Offline personal AI chatbot & smart home assistant handling chat, meetings, curtains, windows, climate & manual voice app controls.",
    description:
      "Offline-first conversational AI chatbot (like ChatGPT & Claude) combined with full residential home automation and personal scheduling. Handles daily meetings and tasks like a human assistant, automates curtains, windows, lighting, and home temperature, and pairs with the Greo app to tune voice, mode, and pitch locally.",
    tools: ["FastAPI", "Ollama", "Piper TTS", "LiveKit", "ChromaDB", "MQTT / IoT"],
    highlights: [
      "Offline multi-LLM AI chatbot & voice assistant for Q&A, coding & daily planning",
      "Automates home curtains, windows, climate temperature, lights & room tasks locally",
      "Companion Greo app to manually adjust voice persona, operating mode & pitch",
    ],
    metric: "Offline Home AI",
    year: "2026",
    mockup: "greo",
    link: "https://github.com/ashishdabhi019",
  },
  {
    num: "06",
    id: "ai-chatbot",
    title: "AI Chatbot",
    category: "AI & RAG",
    filterGroup: "AI & RAG",
    tagline:
      "Full-stack conversational agent powered by local Ollama LLMs with retrieval memory.",
    description:
      "Private full-stack conversational workspace enabling fast local model switching, streamed tokens, and context-aware document follow-ups.",
    tools: ["React", "Python", "Flask", "Ollama", "REST API"],
    highlights: [
      "Privacy-first local LLM execution with zero third-party data leak",
      "Conversational context memory and real-time response streaming",
      "Clean web interface with session persistence",
    ],
    metric: "Local LLM",
    year: "2025",
    image: "/images/chatbot.png",
    link: "https://github.com/ashishdabhi019",
  },
  {
    num: "07",
    id: "luma",
    title: "Luma",
    category: "Voice & Agents",
    filterGroup: "Voice & Agents",
    tagline:
      "Human-like AI voice & chat agent (Whisper + Piper + LiveKit) that runs live product demos on calls, solves issues & replies on WhatsApp and social media.",
    description:
      "Natural human-sounding omnichannel AI agent built with LiveKit, Whisper STT, Piper TTS, FastAPI, LangGraph, and React. Talks to customers in a lifelike voice indistinguishable from a live rep — answering questions, hosting live product demos on voice calls, solving issues end-to-end, and replying on WhatsApp & social DMs 24/7 to grow your business.",
    tools: ["LiveKit", "Whisper", "Piper TTS", "FastAPI", "LangGraph", "WhatsApp API", "React"],
    highlights: [
      "Real-time LiveKit voice pipeline powered by Whisper STT & natural Piper TTS synthesis",
      "Indistinguishable human-like voice hosting live call product demos & solving customer issues",
      "24/7 WhatsApp & social DM automated replies driving higher conversions & business growth",
    ],
    metric: "Voice + WhatsApp Growth",
    year: "2026",
    mockup: "luma",
    link: "https://github.com/ashishdabhi019",
    featuredOnHome: true,
  },
  {
    num: "08",
    id: "buzzflow",
    title: "BuzzFlow",
    category: "Automation",
    filterGroup: "Automation",
    tagline:
      "Automated n8n & LLM pipeline aggregating X, YouTube, Reddit & News App trends into structured insights.",
    description:
      "Zero-touch trend automation workflow connecting X, YouTube, Reddit, and News App feeds directly into n8n and LLMs to filter noise, cluster topics, and sync automated intelligence reports.",
    tools: ["n8n", "OpenAI", "News API", "X API", "YouTube API"],
    highlights: [
      "Multi-source scheduled scrapers across X, YouTube, Reddit & News App feeds",
      "LLM noise filtering, deduplication & topic clustering",
      "Automated weekly intelligence reports synced to workspace sheets",
    ],
    metric: "n8n Automation",
    year: "2025",
    image: "/images/trendradar.png",
    mockup: "buzzflow",
    link: "https://github.com/ashishdabhi019",
    featuredOnHome: true,
  },
  {
    num: "09",
    id: "firststepai-crate-tracker",
    title: "FirststepAI Crate Tracker",
    category: "Full-Stack & ML",
    filterGroup: "Full-Stack & ML",
    tagline:
      "Production full-stack server & crate monitoring web platform integrated with edge ML telemetry.",
    description:
      "Built and maintained Stackyzer Technologies' live FirststepAI Server Crate Tracker — pairing real-time web telemetry dashboards with on-device NVIDIA Jetson computer vision inference.",
    tools: ["React", "Python", "NVIDIA Jetson", "REST APIs"],
    highlights: [
      "Real-time crate tracking & server health telemetry streams",
      "Connected live NVIDIA Jetson edge inference pipelines",
      "Production monitoring alerts and audit workflows",
    ],
    metric: "Production Live",
    year: "2025",
    mockup: "cratetracker",
    link: "https://github.com/ashishdabhi019",
  },
  {
    num: "10",
    id: "testio-exam-system",
    title: "Testio",
    category: "Full-Stack & ML",
    filterGroup: "Full-Stack & ML",
    tagline:
      "Online exam & company interview app with AI paper generation by prompt, manual/PDF question upload, subject marks tables & AI improvement analytics.",
    description:
      "All-in-one online assessment platform built for students, educators, and companies. Organizations conduct candidate interview tests while students track all exam marks across Maths, Physics, Chemistry, Biology, and more in one table — with AI auto-generated papers by prompt & difficulty, manual question creation, PDF-to-exam upload, and personalized AI improvement analytics.",
    tools: ["Python", "FastAPI", "React", "AI LLMs", "SQLite"],
    highlights: [
      "Student exam marks dashboard across Maths, Physics, Chemistry, Biology & more",
      "Company interview tests + AI prompt paper builder (e.g. Maths · Hard level)",
      "Manual question entry, PDF-to-exam upload & AI-guided improvement analytics",
    ],
    metric: "AI Exam & Analytics",
    year: "2025",
    mockup: "testio",
    link: "https://github.com/ashishdabhi019",
  },
  {
    num: "11",
    id: "mailguard-ai",
    title: "MailGuard AI",
    category: "NLP & Full-Stack ML",
    filterGroup: "Full-Stack & ML",
    tagline:
      "Intelligent NLP email spam & phishing detector filtering unwanted mail into Quarantine while protecting safe Inbox messages.",
    description:
      "Automated email spam & phishing classification engine powered by scikit-learn TF-IDF vectorization and NLP feature scoring. Scans incoming mail headers, sender domains, and message text in real time to flag promotional junk and phishing attempts cleanly at 95% classification accuracy.",
    tools: ["Python", "scikit-learn", "NLP", "TF-IDF", "FastAPI"],
    highlights: [
      "95% classification accuracy separating safe Inbox mail from Spam & Phishing messages",
      "TF-IDF token analysis, suspicious link checks & urgent-phrase confidence scoring",
      "Real-time incoming mail triage stream routing junk cleanly into Quarantine",
    ],
    metric: "95% Spam Recall",
    year: "2024",
    mockup: "mlsuite",
    link: "https://github.com/ashishdabhi019",
  },
  {
    num: "12",
    id: "codelens-ai",
    title: "CodeLens AI",
    category: "AI Code Review",
    filterGroup: "AI & RAG",
    filterGroups: ["AI & RAG", "Full-Stack & ML"],
    tagline:
      "AI & rule-based code review tool inspecting source diffs for bugs, security risks & quality issues — cutting SQL false positives from 10 to 0.",
    description:
      "AI-powered code review platform combining LLM analysis and deterministic rule-based validation to catch bugs, security vulnerabilities, and logic flaws before production. Contributed to the Python review pipeline by improving detection and validation logic — reducing SQL-related false positives from 10 to 0 in benchmark testing.",
    tools: ["Python", "LLMs", "AST / Rules", "Git Diff", "React"],
    highlights: [
      "Hybrid AI + rule-based static validation pipeline across Git unified diffs",
      "Improved Python detection & validation logic, reducing SQL false positives from 10 to 0",
      "Screens for Critical Vulnerabilities (SQLi/RCE), calculation bugs & boundary test gaps",
    ],
    metric: "SQL FP: 10 → 0",
    year: "2026",
    mockup: "codelens",
    link: "https://github.com/ashishdabhi019",
  },
  {
    num: "13",
    id: "opticid-cross-camera-tracking",
    title: "OpticID",
    category: "Computer Vision · Re-ID",
    filterGroup: "Computer Vision",
    filterGroups: ["Computer Vision", "Full-Stack & ML"],
    tagline:
      "Multi-camera person tracking & Re-ID platform achieving 95.33% cross-camera identity accuracy with interactive annotation studio & live dashboard.",
    description:
      "End-to-end multi-camera detection, tracking, and cross-camera re-identification system (cross_camera_tracking) assigning consistent Global IDs (GIDs) across blind non-overlapping camera gaps (storefront, aisle & entrance cameras) with local inference. Combines YOLOv11m + BoT-SORT tracking, quality-gated 512-d OSNet-AIN x1.0 embeddings with flip-TTA and dual-part HSV clothing vetoes, appearance-drop tracklet purifying, constrained global association, an interactive bbox + GID annotation studio, one-click OSNet-AIN fine-tuning with automated benchmarking, and a real-time React + Python REST/MJPEG monitoring dashboard.",
    tools: [
      "Python",
      "PyTorch",
      "YOLOv11",
      "BoT-SORT",
      "OSNet-AIN",
      "OpenCV",
      "ONNX Runtime",
      "React",
      "Vite",
    ],
    highlights: [
      "95.33% cross-camera identity accuracy (92.73% IDF1, 0 cross-camera false merges) on validation and +14.4pp over raw tracking (86.44% vs 72.03%) on held-out 4-camera footage",
      "97.27%–97.93% person detection F1 (YOLOv11m), FPS-scaled BoT-SORT single-camera tracking & mid-track appearance-drop tracklet purifying across 1,599 tracklets → 497 GIDs",
      "Quality-gated OSNet-AIN x1.0 Re-ID (flip-TTA) with upper/lower HSV color vetoes, same-camera overlap cannot-link rules, Chamfer multi-prototype scoring & anti-chaining pair floors",
      "Built-in OpticID Dashboard & Annotation Studio (dashboard_api.py, AnnotateAndTrainView.jsx, trainer.py) with live MJPEG monitoring, model pre-labeling, YOLO/Re-ID export & 1-click retraining",
    ],
    metric: "95.33% ID Acc",
    year: "2026",
    mockup: "opticid",
    link: "https://github.com/ashishdabhi019/cross_camera_tracking",
  },
];

export const FEATURED_WORK_PROJECTS = ALL_PROJECTS.filter((p) => p.featuredOnHome);
