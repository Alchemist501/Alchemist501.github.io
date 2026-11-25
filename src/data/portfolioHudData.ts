export type HudSectionId = "about" | "projects" | "achievements" | "blog" | "contact";

export interface HudNavItem {
  id: HudSectionId;
  index: string;
  label: string;
  shortDesc: string;
}

export interface SubtitleCue {
  id: string;
  badge: string;
  startSec: number;
  endSec: number;
  text: string;
}

export interface HudProject {
  title: string;
  category: "security" | "systems" | "ai";
  description: string;
  tech: string[];
  metrics: string[];
  impact: string;
  github?: string;
  link?: string;
  image?: string;
  demo?: string;
}

export interface HudAchievement {
  emoji: string;
  title: string;
  org: string;
  badge: string;
  description: string;
  link?: string;
  image?: string;
}

export interface HudCertification {
  name: string;
  org: string;
}

export interface HudExperience {
  role: string;
  org: string;
  period: string;
  description: string;
  skills: string[];
}

export const AVATAR_VIDEO_PLAYLIST = [
  "/assets/1.mp4",
  "/assets/2.mp4",
  "/assets/3.mp4",
  "/assets/4.mp4",
];

export const FALLBACK_AVATAR_VIDEO = "/assets/Demo.mp4";

export const NAV_ITEMS: HudNavItem[] = [
  { id: "about", index: "01", label: "About Me", shortDesc: "Bio, Skills & Exp" },
  { id: "projects", index: "02", label: "Projects", shortDesc: "Security, Systems & AI" },
  { id: "achievements", index: "03", label: "Achievements", shortDesc: "Wins, Certs & CTFs" },
  { id: "blog", index: "04", label: "Blog", shortDesc: "Write-ups & Notes" },
  { id: "contact", index: "05", label: "Contact", shortDesc: "Direct Channels" },
];

export const SUBTITLE_CUES: SubtitleCue[] = [
  {
    id: "intro",
    badge: "01 // INTRO",
    startSec: 0,
    endSec: 7,
    text: "Hey! I'm Siya, a Computer Science and Business Systems graduate with a strong interest in cybersecurity, systems engineering, and research. Welcome to my portfolio!",
  },
  {
    id: "iam",
    badge: "02 // CLOUD SECURITY",
    startSec: 7,
    endSec: 15,
    text: "I'm fascinated by how vulnerabilities emerge in complex systems, how security threats can be investigated, and how we can build technologies that are more secure and privacy-preserving.",
  },
  {
    id: "offensive",
    badge: "03 // OFFENSIVE & SOC",
    startSec: 15,
    endSec: 23,
    text: "My work spans security analysis, distributed systems, and privacy-preserving federated learning. I've also explored projects involving AWS security, machine learning, and vulnerability research.",
  },
  {
    id: "systems",
    badge: "04 // SYSTEMS & AI",
    startSec: 23,
    endSec: 31,
    text: "I enjoy learning by building, experimenting, and solving challenging technical problems.",
  },
  {
    id: "cta",
    badge: "05 // CONNECT",
    startSec: 31,
    endSec: 40,
    text: "Take a look around to explore my projects, research, and technical work.",
  },
];

export const ACHIEVEMENT_METRICS = [
  { label: "Hackathon Wins", value: "2x 1st", detail: "Hac'KP '25 & Hack4Humanity" },
  { label: "Certifications", value: "5", detail: "Google, NPTEL & IBM" },
  { label: "Advent of Cyber", value: "2x", detail: "TryHackMe 2023 & 2024" },
  { label: "Security Labs", value: "100+", detail: "TryHackMe, HTB, LetsDefend" },
];

export const HUD_PROJECTS: HudProject[] = [
  {
    title: "FEDDP — Federated Learning with Differential Privacy",
    category: "ai",
    description:
      "A privacy-preserving collaborative machine learning framework combining Federated Learning (FL) and Differential Privacy (DP) to safeguard edge devices against training-data reconstruction and membership inference attacks.",
    tech: ["Python", "Federated Learning", "Differential Privacy", "TensorFlow", "Flower", "PySyft"],
    metrics: [
      "95%+ local model validation accuracy while bounding privacy leaks with adaptive ε-δ Differential Privacy noise injection",
      "Zero raw client training data leakage across distributed training rounds",
      "Sub-second parameter sync aggregation benchmarks using Flower (FLwr) and PySyft",
    ],
    impact: "95%+ validation accuracy with zero raw data leakage under ε-δ DP guarantees",
  },
  {
    title: "AWS IAM Policy Security Analyzer",
    category: "security",
    description:
      "A production-grade static analysis engine for AWS IAM policies — detecting privilege escalation paths, misconfigurations, and compliance gaps with zero cloud dependency.",
    tech: ["Python", "AWS IAM", "Jinja2", "pytest", "Bash", "JSON"],
    github: "https://github.com/Alchemist501/IAM-Policy-Security-Analyser",
    demo: "/assets/Projects/IAMAnalyser.gif",
    image: "/assets/Projects/IAMAnalyser.gif",
    metrics: [
      "Detects 15+ privilege escalation vectors including iam:PassRole, iam:CreateAccessKey, wildcard abuse, MFA gaps, and cross-account trust anomalies",
      "Dual output modes: color-coded CLI terminal and interactive HTML dashboard with 0–100 security score",
      "Mapped to CIS AWS Foundations Benchmark and NIST CSF controls with audit-ready JSON exports",
      "Fully offline, stateless — scans 500+ policies in under 2 seconds with no cloud API calls",
    ],
    impact: "Scans 500+ policies in <2s; CIS + NIST mapped output ready for security audits",
  },
  {
    title: "SubWhisper — Subdomain Recon Automation Tool",
    category: "security",
    description:
      "A Bash-based offensive recon tool chaining industry-standard enumeration tools into a single automated pipeline with structured reporting.",
    tech: ["Bash", "Assetfinder", "Subfinder", "Amass", "HTTPX", "Linux"],
    github: "https://github.com/Alchemist501/SubWhisper",
    image: "/assets/Projects/SubWhisper.jpg",
    metrics: [
      "Automated subdomain enumeration by chaining Assetfinder, Subfinder, and Amass with deduplication",
      "Integrated HTTPX for live host detection and status code filtering",
      "Generated structured HTML and text reports for human-readable and machine-parseable recon output",
    ],
    impact: "Reduced manual recon time by automating a multi-tool pipeline into one executable script",
  },
  {
    title: "Phishing Simulation Campaign",
    category: "security",
    description:
      "An end-to-end phishing awareness simulation replicating real attacker infrastructure to measure and improve organizational security posture.",
    tech: ["Gophish", "MailTrap", "SMTP", "Social Engineering"],
    link: "https://www.linkedin.com/posts/alchemist501_mailhog-gophish-cybersecurity-activity-7361269385069490176-VV4f",
    image: "/assets/Projects/GoPhish2.jpg",
    metrics: [
      "Designed and executed a phishing simulation campaign using Gophish with landing pages and tracking pixels",
      "Configured sandboxed SMTP mail delivery pipeline via MailTrap",
      "Tracked open rates, click-through rates, and credential submission rates across simulated targets",
    ],
    impact: "Full red team attack simulation from infrastructure setup to metrics collection and awareness reporting",
  },
  {
    title: "SOC Analyst Simulation — LetsDefend.io",
    category: "security",
    description:
      "Hands-on Blue Team training through real-world SIEM alert triage, threat intelligence correlation, and multi-vector incident response.",
    tech: ["SIEM", "Threat Intelligence", "Incident Response", "Malware Analysis"],
    link: "https://app.letsdefend.io/user/holocrypt404",
    image: "/assets/Projects/SOCSimulation.png",
    metrics: [
      "Triaged SIEM alerts across malware infection, phishing, and RCE incident scenarios",
      "Correlated threat intelligence feeds with alert IOCs to validate and escalate true positives",
      "Conducted end-to-end incident response: detection → analysis → containment → documentation",
    ],
    impact: "Completed realistic SOC analyst workflows across malware, phishing, and RCE categories",
  },
  {
    title: "Cascade-Guard — Propagation-Based Fake News Detection",
    category: "security",
    description:
      "A Graph Attention Network classifier that detects fake news by analyzing how it spreads — catching coordinated bot-driven disinformation campaigns that bypass NLP-only detectors.",
    tech: ["Python", "PyTorch Geometric", "BERT", "NetworkX", "matplotlib"],
    github: "https://github.com/Alchemist501/Cascade-Guard",
    metrics: [
      "Modeled news propagation as graph structures with 768-dim BERT behavioral node embeddings",
      "Implemented Graph Attention Network (GAT) to identify bot-driven bursty cascades vs. organic diffusion",
      "Trained and evaluated on UPFD dataset (PolitiFact + GossipCop) achieving ~89.5% test accuracy",
    ],
    impact: "~89.5% accuracy on UPFD benchmark catching coordinated inauthentic behavior",
  },
  {
    title: "Low-Latency Exchange Matching Engine",
    category: "systems",
    description:
      "A high-performance financial market infrastructure engine built from scratch in C++, demonstrating systems-level design, real-time data pipelines, and rigorous software engineering.",
    tech: ["C++", "REST API", "WebSockets", "GoogleTest", "CMake"],
    github: "https://github.com/Alchemist501/Exchange-Matching-Engine",
    metrics: [
      "Modular limit order book engine supporting order matching, trade execution, and real-time market data",
      "REST API and WebSocket layers for concurrent client integration and live streaming",
      "Full GoogleTest coverage for matching logic, edge cases, and system reliability",
    ],
    impact: "End-to-end market infrastructure handling real-time order flow with sub-millisecond design",
  },
  {
    title: "Configurable Cache Performance Simulator",
    category: "systems",
    description:
      "A systems-level simulation tool for analyzing memory hierarchy behavior across varying cache configurations — bridging computer architecture theory with practical performance engineering.",
    tech: ["C++", "CMake", "Python", "Computer Architecture"],
    github: "https://github.com/Alchemist501/Cache-Simulator",
    metrics: [
      "Supports direct, set-associative, and fully associative mapping with LRU, FIFO, and Random policies",
      "Collects hit/miss metrics and generates comparative analytical reports across workloads",
      "Python visualization pipeline for cache performance across hardware configurations",
    ],
    impact: "Benchmarks real workload patterns against configurable memory hierarchy parameters",
  },
  {
    title: "Aggrow — AI-Powered Agricultural Decision System",
    category: "ai",
    description:
      "A full-stack AI assistant helping farmers make data-driven decisions on crop selection, fertilization, and disease management — with multilingual support.",
    tech: ["Python", "Flask", "React.js", "scikit-learn", "PyTorch", "Node.js"],
    github: "https://github.com/Alchemist501/AGGROW",
    image: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZXJnemNpYjc0ZmM0dmk5NTJxMGlqYnZ6azdkNGg1ajhzcmc2cWoyZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/kDMUEiovRiZb1E4wku/giphy.gif",
    metrics: [
      "Crop recommendation ML models trained on soil composition and environmental parameters",
      "Computer vision pipeline for instant plant disease diagnosis from uploaded images",
      "Multilingual support (Hindi, Malayalam) with geolocation-aware recommendations",
    ],
    impact: "End-to-end AI agricultural assistant combining CV disease detection and multilingual UX",
  },
  {
    title: "Biosignals — ML-Driven Disaster Prediction from Animal Behavior",
    category: "ai",
    description:
      "A multi-modal ML system integrating real-time IoT sensor telemetry, computer vision anomaly detection, and distributed Ray cluster compute across 100 nodes.",
    tech: ["Python", "OpenCV", "Ray", "Tailscale", "IoT Sensors", "ResNet"],
    image: "/assets/Projects/BioSignals.mp4",
    metrics: [
      "Trained CV models with OpenCV and ResNet to detect anomalous animal movement patterns",
      "Coordinated distributed compute across 100 Linux nodes using Ray and Tailscale mesh VPN",
      "Built multi-modal early warning architecture combining IoT telemetry and vision alerts",
    ],
    impact: "Distributed 100-node early warning ML pipeline fusing CV and IoT telemetry",
  },
  {
    title: "Deadline Extractor Agent — LLM-Powered Workflow Automation",
    category: "ai",
    description:
      "An autonomous AI agent that monitors Gmail inboxes, extracts actionable deadlines using LLMs, and syncs them directly to Notion.",
    tech: ["Python", "LangChain", "Gmail API", "Notion API", "LLM"],
    image: "/assets/Projects/Deadline.jpg",
    metrics: [
      "Automated email ingestion pipeline via Gmail API with structured deadline extraction",
      "Integrated Notion API for automatic task creation, tagging, and due-date syncing",
    ],
    impact: "Eliminates manual email-to-task triage via autonomous LLM extraction",
  },
];

export const HUD_ACHIEVEMENTS: HudAchievement[] = [
  {
    emoji: "🎯",
    title: "Hac'KP 2025",
    org: "Kerala Police Cyberdome",
    badge: "1ST PLACE",
    description: "Won Hac'KP 2025 organized by Kerala Police Cyberdome",
    link: "https://www.linkedin.com/posts/alchemist501_have-you-ever-thought-about-using-tech-to-activity-7381365809153155072-sRc8?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD92xMABDJDA3tFyYEx9O5e6jxx1w1Uod6U",
    image: "/assets/Achievments/Hackp.jpg",
  },
  {
    emoji: "🏆",
    title: "1st Place - Hack-For-Humanity 2024",
    org: "YI-Yuva-MITS",
    badge: "1ST PLACE",
    description: "Won first place in hackathon focused on humanitarian tech solutions",
    link: "https://www.linkedin.com/posts/alchemist501_hackforhumanity-hackathon-techforgood-activity-7250835679587262464--tMF?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD92xMABDJDA3tFyYEx9O5e6jxx1w1Uod6U",
    image: "/assets/Achievments/MITS.jpg",
  },
  {
    emoji: "👩‍💻",
    title: "Tink-Her-Hack 2022 & 2.0 2023",
    org: "Women in Tech Wing - Tinker Hub Foundation",
    badge: "HACKATHON",
    description: "Participated in women-focused tech hackathons conducted by Tinker Hub",
    link: "https://www.linkedin.com/posts/alchemist501_tinkherhack-hackathon-womenintech-activity-7246002367232409601-kn4q?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD92xMABDJDA3tFyYEx9O5e6jxx1w1Uod6U",
    image: "/assets/Achievments/Tink.jpg",
  },
  {
    emoji: "🎄",
    title: "Advent of Cyber 2024 & 2023",
    org: "TryHackMe",
    badge: "COMPLETED",
    description: "Completed TryHackMe's annual Advent of Cyber challenges",
    link: "https://www.linkedin.com/posts/alchemist501_adventofcyber-tryhackme-socmas-activity-7277372580666228736-oBif?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD92xMABDJDA3tFyYEx9O5e6jxx1w1Uod6U",
    image: "/assets/blog/AoD25.jpg",
  },
  {
    emoji: "💼",
    title: "IBM SkillsBuild Internship",
    org: "2-week CyberSecurity Program with CSRBOX",
    badge: "INTERNSHIP",
    description: "Completed intensive cybersecurity training program",
    link: "https://www.linkedin.com/posts/alchemist501_cybersecurity-ibm-csrbox-activity-7266151883910582272-3W1j?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD92xMABDJDA3tFyYEx9O5e6jxx1w1Uod6U",
    image: "/assets/Achievments/IBM.jpg",
  },
  {
    emoji: "🚩",
    title: "CodeRed CTF",
    org: "Red Team Hacker Academy",
    badge: "CTF",
    description: "Competed in Capture The Flag cybersecurity competition",
    link: "https://www.linkedin.com/posts/alchemist501_throwback2023-redteamhackeracademy-cybersecurity-activity-7171529421709848576-e6IO?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD92xMABDJDA3tFyYEx9O5e6jxx1w1Uod6U",
    image: "/assets/Achievments/CTF.jpg",
  },
];

export const HUD_CERTIFICATIONS: HudCertification[] = [
  { name: "Google Cybersecurity", org: "Google" },
  { name: "Ethical Hacking", org: "NPTEL" },
  { name: "Practical Cybersecurity for Cybersecurity practitioners", org: "NPTEL" },
  { name: "Privacy and Security in Online Social Media", org: "NPTEL" },
  { name: "Cybersecurity Fundamentals", org: "IBM SkillsBuild" },
];

export const HUD_EXPERIENCE: HudExperience[] = [
  {
    role: "Research and Development Intern",
    org: "HSS (Harish Software Solutions)",
    period: "Dec 2023 - May 2024",
    description:
      "Built scalable backend systems. Involved in building secure and efficient backend systems, implementing APIs, and ensuring data integrity.",
    skills: ["Research", "Security Analysis", "Vulnerability Assessment", "Development"],
  },
  {
    role: "Bug Bounty Hunter",
    org: "Independent Security Researcher",
    period: "Ongoing",
    description:
      "Active on platforms hunting vulnerabilities on live assets including Meta and Zomato. Performing continuous reconnaissance and vulnerability assessments.",
    skills: ["Penetration Testing", "Vulnerability Assessment", "Ethical Hacking", "Web Security"],
  },
  {
    role: "Security Training Platforms",
    org: "Continuous Learning & Practice",
    period: "Ongoing",
    description:
      "Active participant on multiple cybersecurity training platforms, completing challenges and improving practical security skills.",
    skills: ["TryHackMe", "LetsDefend.io", "PicoCTF", "PortSwigger Labs", "Hack The Box"],
  },
  {
    role: "IBM SkillsBuild Internship",
    org: "CSRBOX",
    period: "2-week Program",
    description:
      "Completed intensive 2-week online internship focused on cybersecurity fundamentals and practical applications.",
    skills: ["Cybersecurity Fundamentals", "IBM SkillsBuild", "Online Training"],
  },
];

export const SECURITY_PLATFORMS = [
  "TryHackMe",
  "LetsDefend.io",
  "PicoCTF",
  "PortSwigger Labs",
  "Hack The Box",
];

export const CONTACT_INFO = {
  name: "Siya P P",
  handle: "Alchemist501",
  role: "Cybersecurity Researcher & Systems Engineer",
  email: "siyapp.mec@gmail.com",
  github: "https://github.com/Alchemist501",
  linkedin: "https://www.linkedin.com/in/alchemist501",
  tryhackme: "https://tryhackme.com/p/HoloCrypt",
};
