export interface AvatarChapter {
  id: string;
  sectionId: string;
  label: string;
  title: string;
  speech: string;
}

export const AVATAR_CHAPTERS: AvatarChapter[] = [
  {
    id: "intro",
    sectionId: "home",
    label: "👋 Who is Siya?",
    title: "Introducing Siya P P",
    speech:
      "Hey! Welcome to my portfolio! I'm Siya's AI Avatar. Siya is a Computer Science and Business Systems engineer specializing in Cybersecurity, cloud IAM security, and offensive tooling. She also builds high-performance C++ systems and privacy-preserving AI. Let me show you her work!"
  },
  {
    id: "projects",
    sectionId: "projects",
    label: "🚀 Projects",
    title: "Engineering Projects",
    speech:
      "Here are her projects, prioritized with her Cybersecurity tools first — including the automated AWS IAM Policy Security Analyzer, SubWhisper recon suite, and SOC incident simulations, followed by her C++ Low-Latency Exchange Matching Engine and federated learning research!"
  },
  {
    id: "about",
    sectionId: "about",
    label: "⚡ Engineering Core",
    title: "About Her Background",
    speech:
      "Siya is driven by how systems operate and break under the hood. From auditing least-privilege cloud IAM to competing in CTF hackathons and building modular C++ engines, she combines offensive security insight with deep software architecture."
  },
  {
    id: "achievements",
    sectionId: "achievements",
    label: "🏆 Hackathons & Wins",
    title: "Recognized Excellence",
    speech:
      "Battle-tested under pressure! Siya won 1st Place in Hac'KP 2025 organized by Kerala Police Cyberdome, took 1st place in Hack-For-Humanity 2024, and completed TryHackMe's Advent of Cyber challenges."
  },
  {
    id: "contact",
    sectionId: "contact",
    label: "📄 Resume & Contact",
    title: "Let's Connect",
    speech:
      "Siya is open for high-impact cybersecurity, backend infrastructure, and engineering opportunities. Feel free to inspect her resume or reach out via LinkedIn and email!"
  }
];
