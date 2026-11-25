export interface PitchStage {
  id: string;
  sectionId: string;
  label: string;
  title: string;
  badge: string;
  script: string;
}

export const PITCH_STAGES: PitchStage[] = [
  {
    id: "intro",
    sectionId: "home",
    label: "👋 The Pitch Intro",
    title: "Welcome to My 3D Keynote",
    badge: "STAGE 01 // WELCOME",
    script:
      "Hey there! I'm Siya. Welcome to my interactive 3D portfolio pitch! I am a Computer Science and Business Systems engineer specializing in Cybersecurity, cloud IAM security, and high-performance infrastructure. Let me walk you through what I build and how I think!"
  },
  {
    id: "security",
    sectionId: "projects",
    label: "🛡️ Security & Offensive Tools",
    title: "Cybersecurity Engineering",
    badge: "STAGE 02 // OFFENSIVE SECURITY",
    script:
      "Let's talk security. I don't just study theory; I actively hunt bugs and audit architectures. My flagship project is the AWS IAM Policy Security Analyzer — a production-grade static engine detecting 15+ privilege escalation paths across 500+ policies in under 2 seconds. I also automated subdomain recon with SubWhisper and train in real-world SOC incident triage."
  },
  {
    id: "systems",
    sectionId: "projects",
    label: "⚡ Systems & AI Research",
    title: "High-Performance C++ & AI",
    badge: "STAGE 03 // LOW-LATENCY SYSTEMS",
    script:
      "Beyond security, I build systems where microseconds count. In C++, I engineered a limit order book Exchange Matching Engine with lock-free concurrency, and a configurable Cache Simulator. In deep tech, I research FEDDP: combining Federated Learning with Differential Privacy to protect distributed neural network training."
  },
  {
    id: "achievements",
    sectionId: "achievements",
    label: "🏆 Hackathon Victories",
    title: "Proven Under Pressure",
    badge: "STAGE 04 // RECOGNITION",
    script:
      "I thrive in competitive, high-pressure environments. I won 1st Place in Hac'KP 2025 organized by Kerala Police Cyberdome, took 1st place in Hack-For-Humanity 2024, and completed TryHackMe's annual Advent of Cyber challenges. Execution speed and resilience are in my DNA."
  },
  {
    id: "contact",
    sectionId: "contact",
    label: "📄 Let's Connect",
    title: "The Closing Pitch",
    badge: "STAGE 05 // CALL TO ACTION",
    script:
      "That's my pitch! I am actively looking for high-impact cybersecurity and systems engineering opportunities. Check out my resume below, explore the code on GitHub, and let's build something remarkable together!"
  }
];
