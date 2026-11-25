export interface TourChip {
  label: string;
  action: "next" | "prev" | "role" | "section" | "resume" | "restart";
  payload?: string;
  icon?: string;
}

export interface TourStop {
  id: string;
  sectionId: string;
  title: string;
  tagline: string;
  speech: string;
  chips: TourChip[];
  roleInsights?: Record<"systems" | "cybersecurity" | "ai", string>;
}

export const TOUR_STOPS: TourStop[] = [
  {
    id: "welcome",
    sectionId: "home",
    title: "AI Co-Pilot Online",
    tagline: "Welcome to Siya's Portfolio",
    speech:
      "Hey there! I am Siya's AI Digital Twin. Welcome to her workspace! Siya is a CS engineer specializing in Low-Latency Systems, Cybersecurity, and AI Research. Would you like a quick 60-second tour?",
    chips: [
      { label: "🚀 Start Tour", action: "next" },
      { label: "⚡ Systems Focus", action: "role", payload: "systems" },
      { label: "🛡️ Cyber Focus", action: "role", payload: "cybersecurity" },
      { label: "🧠 AI Focus", action: "role", payload: "ai" },
      { label: "📄 View Resume", action: "resume" }
    ],
    roleInsights: {
      systems: "Currently tuned into Systems Engineering: high-frequency matching engines, cache simulators, and distributed infrastructure.",
      cybersecurity: "Currently tuned into Cybersecurity: offensive security, cloud IAM auditing, SOC operations, and threat hunting.",
      ai: "Currently tuned into AI Research: federated learning with differential privacy, graph neural networks, and computer vision."
    }
  },
  {
    id: "about",
    sectionId: "about",
    title: "The Engineering Core",
    tagline: "About Siya P P",
    speech:
      "Siya is passionate about how complex systems work under the hood. She builds modular C++ engines where microseconds matter, attacks and defends cloud architectures, and designs privacy-preserving machine learning pipelines.",
    chips: [
      { label: "Next: Projects ➡️", action: "next" },
      { label: "Back ⬅️", action: "prev" }
    ],
    roleInsights: {
      systems: "Obsessed with hardware-conscious C++ programming, lock-free queues, and cache locality.",
      cybersecurity: "Skilled in automated recon, IAM vulnerability discovery, and SIEM monitoring.",
      ai: "Investigating distributed deep learning and defensive techniques against parameter poisoning."
    }
  },
  {
    id: "projects",
    sectionId: "projects",
    title: "Featured Engineering",
    tagline: "Battle-Tested Work",
    speech:
      "Here are her flagship projects! From a Low-Latency C++ Exchange Matching Engine and an Automated AWS IAM Least-Privilege Auditor to Cascade-Guard (Graph Neural Network for fake news detection).",
    chips: [
      { label: "Next: Research ➡️", action: "next" },
      { label: "Back ⬅️", action: "prev" }
    ],
    roleInsights: {
      systems: "Check out the Exchange Matching Engine with lock-free concurrency and microsecond order execution.",
      cybersecurity: "Inspect the AWS IAM Least-Privilege Auditor that maps permission creep and auto-generates minimal policies.",
      ai: "Explore Cascade-Guard analyzing propagation dynamics across social graphs with GNNs."
    }
  },
  {
    id: "research",
    sectionId: "research",
    title: "Research Framework",
    tagline: "Collaborative Intelligence",
    speech:
      "Deep tech research: FEDDP explores Federated Learning with Differential Privacy. It applies calibrated noise during distributed training rounds to safeguard against membership inference and data reconstruction attacks.",
    chips: [
      { label: "Next: Technical Skills ➡️", action: "next" },
      { label: "Back ⬅️", action: "prev" }
    ]
  },
  {
    id: "skills",
    sectionId: "skills",
    title: "Technical Arsenal",
    tagline: "Tools & Technologies",
    speech:
      "Her toolkit covers modern C++, Rust, and Linux system programming, coupled with offensive tools like Burp Suite and Nmap, and machine learning stacks like PyTorch, TensorFlow, and Flower.",
    chips: [
      { label: "Next: Achievements ➡️", action: "next" },
      { label: "Back ⬅️", action: "prev" }
    ],
    roleInsights: {
      systems: "Core competencies: C++, Memory Management, POSIX, TailScale, Ray, Concurrency.",
      cybersecurity: "Core competencies: OWASP Top 10, Burp Suite, Wireshark, Splunk, MITRE ATT&CK, AWS IAM.",
      ai: "Core competencies: PyTorch, Differential Privacy, Federated Learning, CUDA, Computer Vision."
    }
  },
  {
    id: "achievements",
    sectionId: "achievements",
    title: "Hackathons & Honors",
    tagline: "Recognized Excellence",
    speech:
      "Winner under pressure! Siya won Hac'KP 2025 organized by Kerala Police Cyberdome, took 1st place in Hack-For-Humanity 2024, and completed TryHackMe's Advent of Cyber challenges.",
    chips: [
      { label: "Next: Experience & Contact ➡️", action: "next" },
      { label: "Back ⬅️", action: "prev" }
    ]
  },
  {
    id: "contact",
    sectionId: "contact",
    title: "Let's Collaborate",
    tagline: "Get in Touch",
    speech:
      "That completes our tour! Siya is open for high-performance software roles, cybersecurity research, and AI engineering opportunities. Feel free to connect via LinkedIn, email, or download her resume!",
    chips: [
      { label: "🎉 Restart Tour", action: "restart" },
      { label: "📄 Download Resume", action: "resume" }
    ]
  }
];
