export type ProjectCategory = "biomed" | "embedded" | "vision" | "fullstack";

export interface ProjectStage {
  stage: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  status: string;
  categories: ProjectCategory[];
  problem: string;
  approach: string;
  result: string;
  role: string;
  telemetry: { key: string; value: string; accent?: boolean }[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  previewImage?: string;
  previewVideo?: string;
  previewFrames?: { src: string; label: string }[];
  hardware?: string[];
  disclaimer?: string;
  hasWaveform?: boolean;
  architectureStages?: ProjectStage[];
  keyHighlights?: string[];
  researchDirections?: { title: string; detail: string }[];
}

export const PROFILE = {
  name: "Samay Sarthak Swain",
  shortCode: "S.",
  role: "AI/ML Engineer · Embedded Edge · Full-Stack",
  tagline: "Building Intelligent Systems Through Research, Engineering & Innovation.",
  motto: "Think Beyond Code. Engineer Beyond Boundaries.",
  location: "Berhampur, Odisha, India",
  university: "NIST University (B.Tech CSE — AI & ML, 2024–2028)",
  cgpa: "8.8 / 10",
  school: "KC Public School (XII: 80% · X: 93%)",
  email: "samaysarthakswain@gmail.com",
  phone: "+91 8327780375",
  github: "https://github.com/SamaySarthakSwain",
  linkedin: "https://www.linkedin.com/in/samay-sarthak-swain-b9a277330/",
  headshot: "/images/profile/samay-hero.jpg",
  banner: "/images/profile/cover_banner_350x1400.jpg",
  supabaseChatEndpoint: "https://hcktduskdbrxhiavvgar.supabase.co/functions/v1/chat",
  supabaseAnonKey:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhja3RkdXNrZGJyeGhpYXZ2Z2FyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5NTE0OTUsImV4cCI6MjA4NzUyNzQ5NX0.x7eEyHplalRbj-8eNs9clCUgHB2LT73dfizVycPCf24",
};

export const HERO_KPIS = [
  {
    index: "01 · Achievement",
    value: "1st Place · ₹37k",
    label: "Odisha AI Hackathon 2026",
    subNote: "Grand Finale (₹25k) + South Zone (₹12k) · Team HEART",
    accent: true,
  },
  {
    index: "02 · Academics",
    value: "8.8 / 10 CGPA",
    label: "B.Tech CSE (AI & ML)",
    subNote: "NIST University · 3 Internships · IEEE Webmaster",
    accent: false,
  },
  {
    index: "03 · National Finalist",
    value: "Grand Finalist",
    label: "IIT Bhubaneswar TechZephyr 4.0",
    subNote: "ML Hackathon & B-Plan · 7 Shipped AI/IoT Systems",
    accent: false,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "auricard",
    index: "01",
    title: "AURICARD (Ear-to-Heart)",
    subtitle: "Multimodal Ear-Based AI Cardiac Risk Screening System",
    year: "2026",
    status: "1st Place Grand Finale · Active R&D",
    categories: ["biomed", "embedded"],
    problem:
      "Continuous cardiovascular monitoring outside clinics is limited; standard 12-lead ECG equipment is not suited for comfortable everyday screening.",
    approach:
      "Engineered a 5-stage multimodal pipeline combining ear-centric PPG/ECG (MAX86150), motion artifact sensing (BMI270), and thermal (LM35) on ESP32 with personalized baseline modeling & HRV feature extraction.",
    result:
      "Won 1st Place at Odisha AI Conference 2026 Grand Finale (₹25,000) & South Zone (₹12,000); deployed interactive telemetry dashboard.",
    role: "Lead ML, Signal Processing & Full-Stack Interface Engineer (Team HEART)",
    telemetry: [
      { key: "Sensors", value: "MAX86150 + BMI270 + LM35", accent: true },
      { key: "MCU", value: "ESP32 (I²C + Serial)" },
      { key: "Award", value: "1st Place · ₹37,000", accent: true },
    ],
    stack: ["Python", "PyTorch", "Signal Processing", "ESP32", "React", "FastAPI"],
    hardware: ["ESP32", "MAX86150", "BMI270", "LM35"],
    liveUrl: "https://real-heart-pulse.vercel.app/",
    githubUrl: "https://github.com/SamaySarthakSwain/real-heart-pulse",
    previewImage: "/images/projects/auricard-live.png",
    previewVideo: "/videos/projects/auricard.mp4?v=remotion",
    previewFrames: [
      { src: "/images/projects/auricard_1.png", label: "Home · Auricular Platform" },
      { src: "/images/projects/auricard_2.png", label: "Live Sensor Dashboard" },
      { src: "/images/projects/auricard_3.png", label: "AI Risk Prediction" },
      { src: "/images/projects/auricard_4.png", label: "ESP32 Device Hub" },
    ],
    disclaimer:
      "Investigational research prototype exploring candidate pulse-wave & HRV features — not a clinically validated diagnostic device.",
    hasWaveform: true,
    architectureStages: [
      {
        stage: "01",
        title: "Auricular Physiological Acquisition",
        detail: "Ear-lobe sensing via MAX86150 (PPG + ECG), BMI270 (6-axis motion), and LM35 (thermal) over I²C/Serial on ESP32.",
      },
      {
        stage: "02",
        title: "Signal Conditioning & Filtering",
        detail: "Bandpass filtering, baseline wander removal, motion-artifact attenuation, segmentation, peak detection, and SQI scoring.",
      },
      {
        stage: "03",
        title: "Multimodal Feature Engineering",
        detail: "Extracts Heart Rate, HRV time/frequency metrics, pulse amplitude, rise time, waveform morphology, and perfusion indices.",
      },
      {
        stage: "04",
        title: "ML & Deep Learning Fusion",
        detail: "Evaluates Logistic Regression, Random Forest, SVM, XGBoost, and ANN architectures with multimodal feature fusion.",
      },
      {
        stage: "05",
        title: "Personalized Risk Index & Dashboard",
        detail: "Establishes individual physiological baselines, tracks longitudinal drift, and renders a live Cardiac Risk Index dashboard.",
      },
    ],
    researchDirections: [
      {
        title: "Myocardial Ischemia (Candidate Features)",
        detail: "Investigating pulse amplitude drops, perfusion-related measurements, HRV shifts, and waveform morphology.",
      },
      {
        title: "Cardiac Amyloidosis (Candidate Features)",
        detail: "Studying pulse rise time, vascular stiffness proxies, and mechanical waveform characteristics.",
      },
      {
        title: "Myocardial Fibrosis (Candidate Features)",
        detail: "Exploring pulse waveform irregularity, timing variability, and beat-to-beat amplitude dispersion.",
      },
    ],
  },
  {
    id: "territory-grid",
    index: "02",
    title: "Territory Grid",
    subtitle: "Real-Time Team-Based Mobile Scavenger Hunt",
    year: "2026",
    status: "Shipped Architecture",
    categories: ["fullstack"],
    problem:
      "Multiplayer location-based campus/team games suffer from state drift, inconsistent offline handling, and untracked runtime crashes across Android clients.",
    approach:
      "Architected an MVVM Android client in Kotlin & Jetpack Compose (Material 3) with Dagger Hilt DI, backed by Firebase Auth, Firestore, MongoDB Atlas, Supabase, Node.js, and Sentry telemetry.",
    result:
      "Low-latency real-time team state synchronization with structured crash/error observability across distributed cloud backends.",
    role: "Android & Cloud Systems Architect",
    telemetry: [
      { key: "UI", value: "Jetpack Compose M3", accent: true },
      { key: "Pattern", value: "MVVM + Dagger Hilt" },
      { key: "Obs", value: "Sentry Real-Time" },
    ],
    stack: ["Kotlin", "Jetpack Compose", "Dagger Hilt", "Firebase", "MongoDB Atlas", "Supabase", "Node.js", "Sentry"],
    githubUrl: "https://github.com/SamaySarthakSwain/Territory-Grid",
    previewImage: "/images/projects/territory_1.png",
    previewVideo: "/videos/projects/territory-grid.mp4?v=remotion",
    previewFrames: [
      { src: "/images/projects/territory_1.png", label: "Player Dashboard & Cipher" },
      { src: "/images/projects/territory_2.png", label: "Live Team Leaderboard" },
      { src: "/images/projects/territory_3.png", label: "Marshal Check-In" },
      { src: "/images/projects/territory_4.png", label: "Admin Control Matrix" },
    ],
    architectureStages: [
      {
        stage: "01",
        title: "MVVM + Jetpack Compose M3 Client",
        detail: "Reactive Android UI built with Compose Material 3, structured ViewModel state flows, and Dagger Hilt dependency injection.",
      },
      {
        stage: "02",
        title: "Real-Time Sync & Cloud Persistence",
        detail: "Combines Firebase Auth & Firestore live listeners with MongoDB Atlas, Supabase, and Node.js REST endpoints.",
      },
      {
        stage: "03",
        title: "Production Observability",
        detail: "Instrumented with Sentry for real-time crash reporting, breadcrumb tracing, and latency diagnostics.",
      },
    ],
    keyHighlights: [
      "Deterministic offline-resilient state reconciliation for multi-team campus play.",
      "Clean separation of domain, data, and UI layers via Hilt DI modules.",
    ],
  },
  {
    id: "lets-explore",
    index: "03",
    title: "Let's Explore",
    subtitle: "AI-Powered Tourism & Interactive 3D Exploration Platform",
    year: "2025–2026",
    status: "1st Runner-Up · OAIS & HackFest Finalist",
    categories: ["fullstack", "vision"],
    problem:
      "Travelers juggle fragmented apps for discovery, local cab pricing, emergency SOS, food/stays, and cultural storytelling.",
    approach:
      "Built an integrated React + Three.js + Sketchfab 3D monument platform paired with a conversational AI assistant, route exploration, emergency SOS, and Bhubaneswar cab-price comparison.",
    result:
      "Secured 1st Runner-Up (2nd Prize) at Odisha AI Symposium (Southern Region) and Finalist selection at Startup Odisha Campus HackFest 2026.",
    role: "Full-Stack, 3D Web & AI Integration Lead",
    telemetry: [
      { key: "3D Engine", value: "Three.js + Sketchfab", accent: true },
      { key: "Award", value: "2nd Prize OAIS '25", accent: true },
      { key: "City", value: "Bhubaneswar Focus" },
    ],
    stack: ["React.js", "Tailwind CSS", "Three.js", "Sketchfab", "Python", "YOLO", "OpenCV"],
    liveUrl: "https://letsexploreit.lovable.app/",
    previewImage: "/images/projects/lets-explore-live.png",
    previewVideo: "/videos/projects/lets-explore.mp4?v=remotion",
    previewFrames: [
      { src: "/images/projects/explore_1.png", label: "Landing & Destination Hero" },
      { src: "/images/projects/explore_2.png", label: "Explore & Route Discovery" },
      { src: "/images/projects/explore_3.png", label: "3D & AR Monuments" },
      { src: "/images/projects/explore_4.png", label: "AI Travel Assistant" },
    ],
    architectureStages: [
      {
        stage: "01",
        title: "Conversational AI Tourism Assistant",
        detail: "Guides travelers with contextual destination discovery, local cultural insights, and interactive itinerary Q&A.",
      },
      {
        stage: "02",
        title: "Immersive 3D & AR/VR Monuments",
        detail: "Interactive Three.js & Sketchfab 3D heritage previews enabling spatial exploration before visiting.",
      },
      {
        stage: "03",
        title: "Unified Local Mobility & Safety",
        detail: "Integrates Bhubaneswar cab-price comparison, route exploration, food/hotel discovery, and one-tap Emergency SOS.",
      },
    ],
    keyHighlights: [
      "Eliminates multi-app switching by unifying discovery, transit pricing, food/stays, and SOS.",
      "Recognized at OAIS (2nd Prize) and Startup Odisha Campus HackFest 2026 (Finalist).",
    ],
  },
  {
    id: "crowd-management",
    index: "04",
    title: "Smart Crowd & Traffic System",
    subtitle: "YOLO-Based CCTV Crowd Density & Vehicle Analytics",
    year: "2025",
    status: "Computer Vision Pipeline",
    categories: ["vision"],
    problem:
      "Manual monitoring of dense public hubs and campus traffic cannot scale across continuous multi-angle CCTV/IP camera feeds.",
    approach:
      "Built a Python + OpenCV frame-ingestion pipeline running pretrained YOLO object detection for real-time person/vehicle counting and crowd-density estimation.",
    result:
      "Automated congestion alerts and density heat telemetry designed for smart-city & campus safety workflows.",
    role: "Computer Vision & Pipeline Developer",
    telemetry: [
      { key: "Detector", value: "YOLO + OpenCV", accent: true },
      { key: "Input", value: "CCTV / IP Streams" },
    ],
    stack: ["Python", "YOLO", "OpenCV", "Computer Vision", "CCTV/IP"],
    githubUrl: "https://github.com/SamaySarthakSwain/Gods_Eye_1.0",
    previewImage: "/images/projects/godseye.png",
    previewVideo: "/videos/projects/crowd-management.mp4?v=remotion",
    architectureStages: [
      {
        stage: "01",
        title: "RTSP / CCTV Frame Ingestion",
        detail: "Captures and normalizes continuous video frames from multi-angle surveillance streams using OpenCV.",
      },
      {
        stage: "02",
        title: "YOLO Object & Person Detection",
        detail: "Runs real-time bounding-box inference to isolate pedestrians and vehicles across high-density scenes.",
      },
      {
        stage: "03",
        title: "Density Estimation & Congestion Alerts",
        detail: "Aggregates spatial counts per zone to flag threshold breaches for campus and smart-city operators.",
      },
    ],
  },
  {
    id: "neurosync",
    index: "05",
    title: "NeuroSync BCI",
    subtitle: "Experimental Biosignal-Based Human-Computer Control",
    year: "2025",
    status: "Experimental Hardware R&D",
    categories: ["biomed", "embedded"],
    problem:
      "Exploring accessible, low-cost assistive interaction channels where human biosignals directly trigger digital or smart-home controls.",
    approach:
      "Interfaced the BioAmp EXG Pill with an ESP32 microcontroller to acquire, filter, and extract features from raw bio-potentials for smart lighting & computer control.",
    result:
      "Demonstrated end-to-end hardware-to-action biosignal thresholding and serial/wireless command dispatch.",
    role: "Embedded Hardware & Signal Processing Researcher",
    telemetry: [
      { key: "Front-End", value: "BioAmp EXG Pill", accent: true },
      { key: "MCU", value: "ESP32" },
    ],
    stack: ["BioAmp EXG Pill", "ESP32", "Embedded C++", "Signal Filtering", "HCI"],
    previewVideo: "/videos/projects/neurosync.mp4?v=remotion",
    architectureStages: [
      {
        stage: "01",
        title: "Bio-Potential Acquisition",
        detail: "Captures microvolt-level EMG/EOG/EEG signals using the BioAmp EXG Pill analog front-end.",
      },
      {
        stage: "02",
        title: "On-Device Filtering & Thresholding",
        detail: "ESP32 samples, denoises, and extracts intentional muscle/blink/neural trigger features in real time.",
      },
      {
        stage: "03",
        title: "Assistive Device Dispatch",
        detail: "Maps validated biosignal events to computer interactions, smart lighting, and assistive hardware relays.",
      },
    ],
  },
  {
    id: "v2v-blackbox",
    index: "06",
    title: "V2V Communication & Black Box",
    subtitle: "ESP32 Vehicle-to-Vehicle Telemetry & Safety Logger",
    year: "2025",
    status: "Embedded IoT Prototype",
    categories: ["embedded"],
    problem:
      "Vehicles lack low-cost peer-to-peer proximity alerts and immutable pre-incident telemetry logs in disconnected road environments.",
    approach:
      "Built an ESP32 microcontroller V2V prototype using Embedded C/C++, wireless peer exchange, MQTT telemetry workflows, and black-box event logging.",
    result:
      "Validated real-time device-to-device packet exchange and structured fault/motion event capture.",
    role: "Embedded Systems & IoT Engineer",
    telemetry: [
      { key: "Protocol", value: "MQTT + Wireless P2P", accent: true },
      { key: "MCU", value: "ESP32 (C/C++)" },
    ],
    stack: ["ESP32", "C / C++", "MQTT", "IoT", "Embedded Sensors"],
    previewVideo: "/videos/projects/v2v-blackbox.mp4?v=remotion",
    architectureStages: [
      {
        stage: "01",
        title: "Peer-to-Peer Vehicle Telemetry",
        detail: "ESP32 nodes exchange velocity, proximity, and hazard beacons directly without cellular dependency.",
      },
      {
        stage: "02",
        title: "Black-Box Event Capture",
        detail: "Continuously buffers sensor state and writes structured fault/impact records for post-incident diagnostics.",
      },
      {
        stage: "03",
        title: "MQTT Fleet Sync",
        detail: "Forwards telemetry packets to cloud/edge dashboards when gateway connectivity is available.",
      },
    ],
  },
  {
    id: "tab-zen",
    index: "07",
    title: "Tab Zen Launcher",
    subtitle: "Productivity-Oriented Digital Workspace Launcher",
    year: "2025",
    status: "UX / Product Concept",
    categories: ["fullstack"],
    problem:
      "Context switching across dozens of research tabs, terminals, and docs breaks deep engineering focus.",
    approach:
      "Designed a keyboard-first workspace launcher organizing apps, quick commands, and visual focus states with minimal cognitive friction.",
    result:
      "Streamlined workspace grouping and rapid keyboard navigation prototype.",
    role: "Product & UI/UX Engineer",
    telemetry: [
      { key: "Focus", value: "Keyboard-First UX", accent: true },
      { key: "Domain", value: "Productivity" },
    ],
    stack: ["React", "TypeScript", "UI/UX Systems", "Tailwind CSS"],
    previewVideo: "/videos/projects/tab-zen.mp4?v=remotion",
    architectureStages: [
      {
        stage: "01",
        title: "Keyboard-First Command Index",
        detail: "Instant fuzzy-search launcher for switching workspaces, documentation, and engineering tools without mouse travel.",
      },
      {
        stage: "02",
        title: "Context-Grouped Tab Spaces",
        detail: "Organizes active research and development contexts into clean visual groups to reduce cognitive overload.",
      },
    ],
  },
];

export const EXPERIENCE = [
  {
    index: "EXP // 01",
    role: "Summer Intern — Computer Systems",
    org: "National Aluminium Company Limited (NALCO)",
    location: "Damanjodi, Odisha",
    period: "Jun 1 – Jun 30, 2026",
    type: "Industrial Internship",
    bullets: [
      "Analyzed enterprise computer systems and database operations supporting industrial information workflows.",
      "Documented how relational database technologies integrate with organisational computing infrastructure.",
    ],
    highlights: [
      "Observed large-scale industrial IT governance, relational schema management, and enterprise reliability standards.",
      "Mapped data-flow dependencies between plant-level operations and centralized database servers.",
    ],
    tools: ["Relational Databases", "SQL", "Enterprise Systems", "IT Workflows"],
  },
  {
    index: "EXP // 02",
    role: "Webmaster",
    org: "IEEE Student Branch, NIST University",
    location: "Berhampur, Odisha",
    period: "2026 – Present",
    type: "Technical Leadership",
    bullets: [
      "Manage official student branch web presence, digital architecture, and technical event updates.",
    ],
    highlights: [
      "Maintain branch portal, event announcements, and member-facing technical resources.",
      "Collaborate with IEEE chapter leads to streamline digital outreach and workshop registrations.",
    ],
    tools: ["Web Architecture", "React / Next.js", "Digital Publishing"],
  },
  {
    index: "EXP // 03",
    role: "Technical Lead & Core Member",
    org: "Renewable Energy Club (REC), NIST University",
    location: "Berhampur, Odisha",
    period: "Oct 2025 – Present",
    type: "Club Leadership",
    bullets: [
      "Led technical initiatives, designed event branding, motion-graphics intro videos, logo animations, and club web platform.",
    ],
    highlights: [
      "Coordinate student-led engineering builds, technical workshops, and interdisciplinary sustainability prototypes.",
      "Produced motion-graphics intro reels, custom logo animations, and interactive digital assets for club showcases.",
    ],
    tools: ["Technical Leadership", "Motion Graphics", "Web Development", "Project Coordination"],
  },
  {
    index: "EXP // 04",
    role: "UI/UX & Graphic Design Intern",
    org: "MMG Graphics",
    location: "Remote / India",
    period: "2025",
    type: "Design Internship",
    bullets: [
      "Designed user interface layouts and visual assets following structured UI/UX and graphic communication workflows.",
    ],
    highlights: [
      "Applied visual hierarchy, typography, and grid discipline to produce client-ready UI screens and digital graphics.",
      "Balanced aesthetic clarity with usability across responsive layout deliverables.",
    ],
    tools: ["Figma", "UI/UX Design", "Visual Hierarchy", "Graphic Communication"],
  },
  {
    index: "EXP // 05",
    role: "Technical Intern (C++ & OOP)",
    org: "NIST University",
    location: "Berhampur, Odisha",
    period: "2024",
    type: "Academic Internship",
    bullets: [
      "Developed modular C++ programs applying object-oriented programming and foundational software engineering.",
    ],
    highlights: [
      "Implemented encapsulated class hierarchies, polymorphism, and memory-safe C++ data structures.",
      "Earned formal certification in Object-Oriented Programming Using C++.",
    ],
    tools: ["C++", "Object-Oriented Design", "Data Structures"],
  },
];

export const HACKATHONS = [
  {
    badge: "1ST PLACE · ₹25,000 + ₹12,000",
    title: "Odisha AI Hackathon 2026 (Grand Finale & South Zone)",
    org: "Odisha AI Conference 2026 · SOA University & NIST University",
    date: "Nov–Dec 2026",
    detail: "Team HEART won 1st Position statewide for Ear-to-Heart / AURICARD non-invasive cardiac monitoring.",
    impact: "Swept both the South Zone Regional (₹12,000) and State Grand Finale (₹25,000) against top university teams.",
    highlight: true,
  },
  {
    badge: "GRAND FINALIST",
    title: "TechZephyr 4.0 — ML Hackathon & B-Plan",
    org: "Indian Institute of Technology (IIT) Bhubaneswar",
    date: "Dec 2026",
    detail: "Team Rohtas Synapse — Grand Finalist in both Machine Learning Hackathon and B-Plan tracks.",
    impact: "Dual-track Grand Finalist recognition at IIT Bhubaneswar covering technical ML modeling and venture viability.",
    highlight: true,
  },
  {
    badge: "1ST RUNNER-UP",
    title: "Odisha AI Symposium — Regional Hackathon",
    org: "Southern Region · NIST University",
    date: "2025",
    detail: "Team Let's Explore secured 2nd Prize for AI-powered immersive tourism exploration.",
    impact: "Awarded 1st Runner-Up for combining Three.js 3D heritage previews with conversational AI.",
    highlight: true,
  },
  {
    badge: "FINALIST",
    title: "Startup Odisha Campus HackFest 2026",
    org: "O-Hub, Startup Odisha · Bhubaneswar",
    date: "Jan 2026",
    detail: "Pitched Let's Explore It before startup founders, mentors, and ecosystem evaluators.",
    impact: "Selected among state finalists to present live product architecture at O-Hub Bhubaneswar.",
  },
  {
    badge: "SELECTED",
    title: "TECHSPIRE 1.0 → Utkalpreneur E-Fest 2026",
    org: "Nalanda Institute of Technology, Bhubaneswar",
    date: "2026",
    detail: "24-hour intensive build; project showcase post reached 82,807 impressions on LinkedIn.",
    impact: "Qualified for Utkalpreneur E-Fest 2026 following a 24-hour rapid engineering sprint.",
  },
  {
    badge: "WINNER",
    title: "Git & GitHub Competition & GDG Atlas OnCampus",
    org: "Club Excel & Google Developer Groups, NIST",
    date: "2025–2026",
    detail: "1st Place in GDG Atlas OnCampus and Club Excel Git & GitHub competition.",
    impact: "Recognized for version-control mastery, branching workflows, and GDG Gen AI Study Jam completion.",
  },
];

export const CERTIFICATES = [
  {
    title: "Odisha AI Hackathon – 2nd Place (South Zone)",
    org: "OAIS 2025 / Odisha AI Symposium",
    image: "/images/certificates/cert_oais_excellence.jpg?v=2",
  },
  {
    title: "Campus HackFest 2026 Finalist",
    org: "Startup Odisha · O-Hub Bhubaneswar",
    image: "/images/certificates/cert_hackfest.jpg?v=2",
  },
  {
    title: "Gen AI Study Jam",
    org: "Google Developer Groups On-Campus",
    image: "/images/certificates/cert_gdg_genai.jpg?v=2",
  },
  {
    title: "Git & GitHub Competition Winner",
    org: "Club Excel, NIST University",
    image: "/images/certificates/cert_git_github.jpg?v=2",
  },
  {
    title: "ICADS-26 Conference",
    org: "Army Air Defence College & NIST University",
    image: "/images/certificates/cert_icads.jpg?v=2",
  },
  {
    title: "OOP Using C++ — Completion",
    org: "NIST University",
    image: "/images/certificates/cert_oop_cpp.jpg?v=2",
  },
];

export const EVENT_PHOTOS = [
  {
    src: "/images/events/odisha-ai-finale/odisha_ai_finale_1.jpg",
    caption: "1st Position — Odisha AI Hackathon 2026 Grand Finale (Team HEART)",
    event: "Odisha AI Conference 2026 · SOA University",
  },
  {
    src: "/images/events/techzephyr/techzephyr_1.jpg",
    caption: "Grand Finalists — TechZephyr 4.0 ML Hackathon & B-Plan",
    event: "IIT Bhubaneswar · Dec 2026",
  },
  {
    src: "/images/events/techzephyr/techzephyr_2.jpg",
    caption: "Presenting & Competing at IIT Bhubaneswar",
    event: "TechZephyr 4.0",
  },
  {
    src: "/images/events/oais/oais_1.jpg",
    caption: "1st Runner-Up Award — Odisha AI Symposium (Southern Region)",
    event: "OAIS · Team Let's Explore",
  },
  {
    src: "/images/events/oais/oais_2.jpg",
    caption: "Prize & Recognition Stage — Odisha AI Symposium",
    event: "OAIS",
  },
  {
    src: "/images/events/techspire/techspire_1.jpg",
    caption: "24-Hour Build — TECHSPIRE 1.0 (Utkalpreneur E-Fest 2026)",
    event: "Nalanda Institute of Technology",
  },
  {
    src: "/images/events/hackfest/hackfest_1.jpg",
    caption: "Finalist Pitch — Startup Odisha Campus HackFest 2026",
    event: "O-Hub, Bhubaneswar",
  },
  {
    src: "/images/events/startupsync/startupsync_1.jpg",
    caption: "Startup Sync 3.0 Innovation Meetup",
    event: "Gopalpur",
  },
  {
    src: "/images/events/techzephyr/techzephyr_3.jpg",
    caption: "Team Rohtas Synapse at IIT Bhubaneswar",
    event: "TechZephyr 4.0",
  },
];

export const SKILL_GROUPS = [
  {
    code: "01 // AI & ML",
    title: "Machine Learning & Biomedical AI",
    context: "Applied in AURICARD cardiac risk screening, YOLO crowd analytics, and predictive modeling.",
    items: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "XGBoost",
      "Hugging Face",
      "Amazon Bedrock",
      "PPG & ECG Analysis",
      "HRV Feature Extraction",
      "YOLO / OpenCV",
    ],
  },
  {
    code: "02 // EMBEDDED",
    title: "Edge Hardware & IoT",
    context: "Real-time I²C/Serial biosignal acquisition, motion compensation, and ESP32 P2P telemetry.",
    items: [
      "ESP32 / ESP32-S",
      "C / C++",
      "MAX86150 (PPG/ECG)",
      "MAX30102",
      "BMI270 / MPU6050",
      "LM35 Thermal",
      "BioAmp EXG Pill",
      "MQTT / I²C / Serial",
    ],
  },
  {
    code: "03 // FULL-STACK",
    title: "Web, Mobile & Cloud",
    context: "Production web apps, Kotlin Android MVVM clients, 3D Three.js scenes, and multi-cloud APIs.",
    items: [
      "React.js / Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Three.js / OGL",
      "Kotlin",
      "Jetpack Compose M3",
      "Node.js / FastAPI",
      "Supabase / Firebase",
      "MongoDB Atlas / SQL",
    ],
  },
  {
    code: "04 // DESIGN",
    title: "Design Engineering & Tools",
    context: "Design-to-code systems, motion choreography, observability, and cloud deployment.",
    items: [
      "Figma",
      "Design Tokens",
      "UI/UX Systems",
      "Motion Graphics",
      "Git & GitHub",
      "Sentry",
      "Google Cloud",
      "Vercel / Netlify",
    ],
  },
];

export const ACADEMIC_COURSEWORK = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "Data Mining",
  "Database Management Systems",
  "Computer Networks",
  "Operating Systems",
  "Software Engineering",
  "Web Technologies",
  "Mathematical Foundations",
];

export const RESEARCH_DOMAINS = [
  {
    id: "multimodal-ai",
    code: "RES // 01",
    title: "Multimodal AI & Sensor Fusion",
    summary: "Combining heterogeneous physiological, motion, and thermal streams into unified predictive representations.",
    topics: [
      "Multimodal Representation Learning",
      "Cross-Modal Feature Extraction",
      "Heterogeneous Sensor Fusion",
      "Multimodal Classification",
    ],
    linkedProject: "AURICARD (Ear-to-Heart)",
  },
  {
    id: "biomed-dsp",
    code: "RES // 02",
    title: "Biomedical Signal Processing",
    summary: "Extracting clean morphological and timing biomarkers from noisy wearable PPG and ECG waveforms.",
    topics: [
      "PPG & ECG Signal Conditioning",
      "Heart Rate Variability (HRV)",
      "Signal Quality Index (SQI)",
      "Motion-Artifact Attenuation",
    ],
    linkedProject: "AURICARD Signal Lab",
  },
  {
    id: "healthcare-ai",
    code: "RES // 03",
    title: "Healthcare AI & Risk Screening",
    summary: "Exploring personalized baseline modeling and non-invasive preliminary cardiovascular risk indices.",
    topics: [
      "Personalized Baseline Drift",
      "Cardiovascular Risk Screening",
      "Predictive Healthcare Analytics",
      "Explainable Clinical Features",
    ],
    linkedProject: "AURICARD",
  },
  {
    id: "deep-learning",
    code: "RES // 04",
    title: "Deep Learning & Neural Architectures",
    summary: "Designing and optimizing neural networks and ensemble models for structured and temporal signals.",
    topics: [
      "Artificial Neural Networks",
      "Representation Learning",
      "Model Optimization & Tuning",
      "Model Interpretability",
    ],
    linkedProject: "AURICARD & TechZephyr ML",
  },
  {
    id: "computer-vision",
    code: "RES // 05",
    title: "Computer Vision & Video Analytics",
    summary: "Real-time object detection and spatial density estimation over live CCTV and IP camera streams.",
    topics: [
      "YOLO Object Detection",
      "Real-Time Video Analytics",
      "Crowd Density Estimation",
      "Intelligent Surveillance",
    ],
    linkedProject: "Smart Crowd & Traffic System",
  },
  {
    id: "edge-ai",
    code: "RES // 06",
    title: "Embedded AI & Edge Intelligence",
    summary: "Co-designing microcontroller firmware and lightweight inference for real-time edge environments.",
    topics: [
      "ESP32 Hardware-Software Co-Design",
      "Real-Time Sensor Telemetry",
      "On-Device Thresholding",
      "Low-Power Edge Pipelines",
    ],
    linkedProject: "V2V Black Box & AURICARD",
  },
  {
    id: "bci",
    code: "RES // 07",
    title: "Brain-Computer Interfaces (BCI)",
    summary: "Investigating direct biosignal-driven human-computer interaction and assistive device control.",
    topics: [
      "Bio-Potential Acquisition (EXG)",
      "EMG / EOG / EEG Filtering",
      "Biosignal Trigger Mapping",
      "Assistive Hardware Control",
    ],
    linkedProject: "NeuroSync BCI",
  },
];

export const ENGINEERING_METHODOLOGY = [
  {
    step: "01",
    title: "Identify Problem",
    detail: "Define a real-world bottleneck with clear physical, clinical, or user constraints.",
  },
  {
    step: "02",
    title: "Research & Evidence",
    detail: "Audit existing literature, sensor physics, and failure modes before picking tools.",
  },
  {
    step: "03",
    title: "System Architecture",
    detail: "Co-design hardware acquisition, signal/ML pipelines, and full-stack interfaces.",
  },
  {
    step: "04",
    title: "Hardware + Software Prototype",
    detail: "Wire ESP32/sensors, train models, and ship interactive web or Android clients.",
  },
  {
    step: "05",
    title: "Evaluate & Benchmark",
    detail: "Test signal quality, latency, and edge cases; separate hypotheses from proven metrics.",
  },
  {
    step: "06",
    title: "Iterate & Polish",
    detail: "Refine ergonomics, observability, and UI clarity until the system is demo-ready.",
  },
];
