/**
 * Verified project catalog for Mihir Kamat's Portfolio.
 * Every description, tech stack, and repository link is grounded in actual workspace code.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "logithon",
    title: "Logithon",
    subtitle: "Ambient Agentic Connectivity Layer",
    category: "Hackathons",
    tags: ["Hackathons", "AI & ML", "Full-Stack"],
    featured: true,
    badge: "LogiTHON 3.0 · PS 1",
    summary:
      "B2B logistics connectivity platform bridging MSME exporters and Logistics Service Providers across Email, WhatsApp, and Excel using deterministic Pydantic schemas and tiered LLM agents.",
    details:
      "Built for LogiTHON 3.0 (Problem Statement 1), Logithon normalizes unstructured freight quotes, RFQs, and shipment milestones across fragmented channels into a unified operational workspace with reusable partner adapters and automated document guardrails.",
    stack: ["React 19", "TypeScript", "Tailwind CSS v4", "Radix UI", "FastAPI", "SQLModel", "Pydantic v2"],
    github: "https://github.com/anuj-devspace/Logithon",
    live: null
  },
  {
    id: "aegis",
    title: "AEGIS",
    subtitle: "Mobile Threat Intelligence & Privacy Monitor",
    category: "Security",
    tags: ["Security", "Full-Stack"],
    featured: true,
    badge: "Aether Hackathon · PS 10",
    summary:
      "Mobile security auditing system that correlates app permissions, behavioural drift, and OSINT threat feeds within a 15-minute sliding window to produce explainable risk scores.",
    details:
      "Combines a native Android client (pure Java with custom Canvas evidence graphs) and a FastAPI + PostgreSQL correlation engine to surface causal threat chains and real-time privacy drift.",
    stack: ["Android (Java)", "FastAPI", "Python 3.11", "PostgreSQL", "SQLAlchemy 2.0", "Pydantic v2"],
    github: "https://github.com/mihirkamat03/aegis-mobile-threat-intelligence",
    live: null
  },
  {
    id: "parity",
    title: "PARITY",
    subtitle: "Post-Translation Textbook Integrity Engine",
    category: "AI & ML",
    tags: ["AI & ML", "Frontend & 3D"],
    featured: true,
    badge: "AI Verification",
    summary:
      "AI cross-verification workspace that audits translated vernacular textbooks against source NCERT chapters to flag factual drift, missing clauses, and SI-unit mismatches.",
    details:
      "Distinguishes intentional cultural localization from actual translation errors, pairing interactive Three.js visual diagnostics and Recharts analytics with side-by-side clause inspection.",
    stack: ["React 19", "Vite", "Tailwind CSS", "Three.js", "Framer Motion", "GSAP", "Recharts"],
    github: "https://github.com/mihirkamat03/Parity---AI-Textbook-Integrity-Engine",
    live: null
  },
  {
    id: "caregrid",
    title: "CareGrid",
    subtitle: "Healthcare & Clinic Management Platform",
    category: "Full-Stack",
    tags: ["Full-Stack", "Frontend & 3D", "AI & ML"],
    featured: true,
    badge: "Healthcare Platform",
    summary:
      "Full-stack clinic ecosystem with a 3D interactive landing experience, real-time patient queue tracker, doctor dashboard with AI voice prescriptions, and pharmacy gateway.",
    details:
      "Integrates React 19 + React Three Fiber on the web with an Express 5 + MongoDB backend, Firebase real-time sync, and PrestaShop Web Services for pharmacy fulfillment.",
    stack: ["React 19", "Three.js", "Framer Motion", "GSAP", "Node.js", "Express 5", "MongoDB", "Firebase"],
    github: "https://github.com/mihirkamat03/CareGrid",
    live: null
  },
  {
    id: "alignme",
    title: "AlignMe",
    subtitle: "AI Biomechanical Posture Calibration",
    category: "AI & ML",
    tags: ["AI & ML", "Hackathons", "Frontend & 3D"],
    featured: false,
    badge: "Computer Vision",
    summary:
      "Real-time biomechanical posture calibration and live coaching web app powered by MediaPipe Pose estimation and Three.js 3D skeletal feedback.",
    details:
      "Tracks joint angles live from the webcam via MediaPipe Pose and renders responsive 3D alignment cues in React Three Fiber with GSAP-driven session transitions.",
    stack: ["React 19", "Vite", "Tailwind CSS v4", "MediaPipe Pose", "Three.js", "GSAP"],
    github: "https://github.com/mihirkamat03/Align-Me",
    live: null
  },
  {
    id: "chatter",
    title: "Chatter",
    subtitle: "Applied-AI Social Messaging & RAG Memory",
    category: "AI & ML",
    tags: ["AI & ML", "Full-Stack"],
    featured: false,
    badge: "Mobile + Web",
    summary:
      "Social messaging platform for Hinglish and English conversations with AI personas, backed by a 3-layer pgvector RAG memory pipeline and an auto-fallback LLM router.",
    details:
      "Ships across React Native (Expo 58) and React 19 web clients with an Express + PostgreSQL (pgvector) backend that routes inference across Ollama, Groq, Gemini, and OpenRouter.",
    stack: ["React Native", "Expo", "React 19", "Node.js", "Express", "PostgreSQL", "pgvector"],
    github: null,
    live: null
  },
  {
    id: "intellititle",
    title: "IntelliTitle",
    subtitle: "Automated Publication Title Verification",
    category: "Hackathons",
    tags: ["Hackathons", "AI & ML", "Full-Stack"],
    featured: false,
    badge: "Smart India Hackathon",
    summary:
      "Multi-stage title verification engine combining normalization, phonetic matching, semantic similarity, and rule evaluation with explainable conflict reports.",
    details:
      "Built for SIH to automate media and publication title clearance using rapidfuzz, jellyfish phonetic algorithms, scikit-learn similarity scoring, and an interactive React dashboard.",
    stack: ["React 19", "Tailwind CSS v4", "FastAPI", "Python", "SQLAlchemy", "scikit-learn", "rapidfuzz"],
    github: "https://github.com/mihirkamat03/IntelliTitle",
    live: null
  },
  {
    id: "resilienceos",
    title: "ResilienceOS",
    subtitle: "Enterprise Cyber-Risk & Budget Optimizer",
    category: "Security",
    tags: ["Security", "Hackathons", "Full-Stack"],
    featured: false,
    badge: "SIH 2026 Internal",
    summary:
      "Cyber-risk quantification engine featuring FAIR-style exposure modeling, lateral attack-path graphs, a what-if patch/MFA simulator, and a 0/1 knapsack security budget optimizer.",
    details:
      "Includes a Compliance Hub, AI Risk Copilot, Swagger-documented Express API, and containerized deployment with Docker and Nginx.",
    stack: ["React 18", "Tailwind CSS", "Recharts", "Node.js", "Express", "Docker", "Nginx"],
    github: "https://github.com/mihirkamat03/ResilienceOS",
    live: null
  },
  {
    id: "skillbridge",
    title: "SkillBridge",
    subtitle: "Labour-Market & Curriculum Intelligence",
    category: "Full-Stack",
    tags: ["Full-Stack"],
    featured: false,
    badge: "9-Module Platform",
    summary:
      "Workforce analytics and curriculum-alignment platform with 9 modules including a Decision Center, Knowledge Graph, District Capacity, and What-If Simulation.",
    details:
      "Pairs a React 18 + Recharts frontend with a Java 21 / Spring Boot 3.3.5 + PostgreSQL backend and Dockerized deployment.",
    stack: ["React 18", "Tailwind CSS", "Recharts", "Java 21", "Spring Boot 3.3", "PostgreSQL", "Docker"],
    github: "https://github.com/ishaaaaaaan-nismo/SkillBridge",
    live: null
  },
  {
    id: "nagrik-marg",
    title: "Nagrik Marg",
    subtitle: "Dual-Role Civic Governance Portal",
    category: "Hackathons",
    tags: ["Hackathons", "Frontend & 3D"],
    featured: false,
    badge: "CivicTech",
    summary:
      "Dual-role municipal governance portal for citizens and officers featuring AI civic query resolution, Bhashini voice input, document guides, and scheme discovery.",
    details:
      "Designed separate citizen and municipal officer workspaces with jurisdiction views, queue tracking, and Python-assisted document specimen guides.",
    stack: ["React 19", "Vite", "Tailwind CSS", "Lucide React", "Python"],
    github: "https://github.com/ankidharmani-tech/intornol",
    live: null
  },
  {
    id: "neighbourly",
    title: "Neighbourly",
    subtitle: "Hyperlocal Mutual-Aid Network",
    category: "Frontend & 3D",
    tags: ["Frontend & 3D"],
    featured: false,
    badge: "Community App",
    summary:
      "Hyperlocal community mutual-aid app with an interactive neighborhood radar map, help request feeds, explainable helper matching, and trust profiles.",
    details:
      "Includes resource sharing, real-time messaging views, reliability analytics via Recharts, and admin moderation tools.",
    stack: ["React 19", "Vite", "Tailwind CSS v4", "Framer Motion", "Recharts", "Lucide React"],
    github: null,
    live: null
  },
  {
    id: "forgeats",
    title: "ForgeATS",
    subtitle: "AI Resume & Job Description Analyzer",
    category: "AI & ML",
    tags: ["AI & ML", "Full-Stack"],
    featured: false,
    badge: "Gemini 2.5 Flash",
    summary:
      "Applicant Tracking System analyzer that extracts text from PDF resumes and uses Google Gemini structured JSON output to score JD match and missing keywords.",
    details:
      "Built with FastAPI and pypdf to deliver instant structural feedback, matched/missing keyword breakdowns, and tailored resume summaries.",
    stack: ["Python", "FastAPI", "Uvicorn", "pypdf", "Google Gemini API", "Pydantic"],
    github: null,
    live: null
  },
  {
    id: "luminapath",
    title: "LuminaPath",
    subtitle: "Safety-First Navigation Engine",
    category: "Hackathons",
    tags: ["Hackathons", "Full-Stack"],
    featured: false,
    badge: "Hyphen'26 Hackathon",
    summary:
      "Safety-first navigation app layered on Google Maps that scores routes by street lighting and time of day, displaying color-coded risk indicators.",
    details:
      "Combines Google Maps Directions & Places APIs with Firebase Realtime Database, Gemini Pro route insights, and user safety badges.",
    stack: ["ES6 Modules", "Google Maps JS API", "Firebase", "Gemini Pro", "HTML5", "CSS3"],
    github: "https://github.com/mihirkamat03/LuminaPath",
    live: "https://mihirkamat03.github.io/LuminaPath"
  },
  {
    id: "nexoraai",
    title: "NexoraAI",
    subtitle: "Visual AI Problem Solver & Study Companion",
    category: "AI & ML",
    tags: ["AI & ML", "Frontend & 3D"],
    featured: false,
    badge: "EdTech AI",
    summary:
      "Web-based AI study assistant where students upload diagrams or problem images and receive step-by-step explanations with KaTeX math and code rendering.",
    details:
      "Integrates Vision/LLM APIs with Tailwind CSS, Lucide icons, and KaTeX mathematical typesetting for clean pedagogical breakdowns.",
    stack: ["HTML5", "Tailwind CSS", "JavaScript", "KaTeX", "Vision LLM API"],
    github: "https://github.com/mihirkamat03/NexoraAI",
    live: "https://mihirkamat03.github.io/NexoraAI/"
  },
  {
    id: "quickbite",
    title: "QuickBite",
    subtitle: "Digital Campus Cafeteria Ecosystem",
    category: "Full-Stack",
    tags: ["Full-Stack"],
    featured: false,
    badge: "Live Product",
    summary:
      "Campus food-ordering web app where students verify via campus code, browse the digital canteen menu, and track live preparation status in real time.",
    details:
      "Uses Firebase Authentication and Realtime Database alongside LocalStorage state persistence to eliminate cafeteria queue congestion.",
    stack: ["HTML5", "CSS3", "JavaScript (ES6+)", "Firebase Auth", "Firebase Realtime DB"],
    github: "https://github.com/mihirkamat03/Quick-Bite",
    live: "https://mihirkamat03.github.io/Quick-Bite/"
  },
  {
    id: "quickbite-admin",
    title: "QuickBite Admin",
    subtitle: "Canteen Operations & Order Portal",
    category: "Full-Stack",
    tags: ["Full-Stack"],
    featured: false,
    badge: "Admin Portal",
    summary:
      "Dedicated canteen administrator portal for QuickBite enabling staff to log in, manage categorized menu items, and update live campus order statuses.",
    details:
      "Companion operations console to QuickBite for real-time order fulfillment and menu inventory updates.",
    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "Font Awesome"],
    github: "https://github.com/mihirkamat03/Quick-Bite-Admin",
    live: null
  },
  {
    id: "klarity",
    title: "Klarity",
    subtitle: "Operating System for Attention",
    category: "Frontend & 3D",
    tags: ["Frontend & 3D"],
    featured: false,
    badge: "Productivity UI",
    summary:
      "Flow-first productivity workspace unifying email, calendar, and chat into a single 'River of Time' stream with intent tagging and a Deep Work timer.",
    details:
      "Features cognitive offloading ('The Vortex'), an Oracle Copilot panel, energy-sync gamification, and smooth IntersectionObserver choreography.",
    stack: ["HTML5", "CSS3", "JavaScript (ES6+)", "IntersectionObserver", "LocalStorage"],
    github: "https://github.com/mihirkamat03/Klarity",
    live: null
  },
  {
    id: "we-right",
    title: "We Right",
    subtitle: "The Writers System",
    category: "Frontend & 3D",
    tags: ["Frontend & 3D"],
    featured: false,
    badge: "Adaptive Workspace",
    summary:
      "Profession-adaptive writing workspace and onboarding flow that tailors the interface for legal briefs, investigative journalism, and long-form fiction.",
    details:
      "Delivers discipline-specific workspace layouts, clean distraction-free editing views, and structured onboarding.",
    stack: ["HTML5", "CSS3", "Vanilla JavaScript"],
    github: "https://github.com/mihirkamat03/We-Right",
    live: null
  },
  {
    id: "playstation",
    title: "PlayStation 5 UI",
    subtitle: "Console Dashboard & Storefront Recreation",
    category: "Frontend & 3D",
    tags: ["Frontend & 3D"],
    featured: false,
    badge: "Interactive UI",
    summary:
      "Interactive PlayStation 5 console dashboard and storefront UI recreation built with React 19 and Vite.",
    details:
      "Reconstructs the PS5 media bar, game switcher, and storefront transitions with responsive keyboard-friendly navigation.",
    stack: ["React 19", "Vite", "CSS3"],
    github: "https://github.com/mihirkamat03/playstation",
    live: null
  }
];
