import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Shield,
  Cpu,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Award,
  BookOpen,
  Send,
  CheckCircle2,
  Terminal,
  FlaskConical,
  ScrollText,
  Folder,
  FolderOpen,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import profilePhoto from "@/assets/profile-photo.jpg";
import {
  ACHIEVEMENT_METRICS,
  CONTACT_INFO,
  HUD_ACHIEVEMENTS,
  HUD_CERTIFICATIONS,
  HUD_PROJECTS,
  HudSectionId,
  SECURITY_PLATFORMS,
} from "@/data/portfolioHudData";
import { BlogPost, groupBlogsBySeries } from "@/lib/blog";
import { ResumeDialog } from "@/components/ResumeDialog";

interface SectionOverlayPanelProps {
  section: HudSectionId | null;
  blogs: BlogPost[];
  onClose: () => void;
}

export const SectionOverlayPanel = ({
  section,
  blogs,
  onClose,
}: SectionOverlayPanelProps) => {
  const [projectFilter, setProjectFilter] = useState<"all" | "security" | "systems" | "ai">("all");
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [contactMsg, setContactMsg] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedFolder(null);
  }, [section]);

  const blogFolders = groupBlogsBySeries(blogs);
  const activeFolder = blogFolders.find((f) => f.name === selectedFolder) ?? null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && section) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [section, onClose]);

  const filteredProjects =
    projectFilter === "all"
      ? HUD_PROJECTS
      : HUD_PROJECTS.filter((p) => p.category === projectFilter);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMsg.trim()) return;
    const subject = encodeURIComponent(
      `Portfolio Contact${contactEmail ? ` from ${contactEmail}` : ""}`
    );
    const body = encodeURIComponent(contactMsg.trim());
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setContactMsg("");
    setContactEmail("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <AnimatePresence>
      {section && (
        <motion.section
          key={section}
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          aria-label={`${section} panel`}
          className="pointer-events-auto w-full max-w-4xl max-h-[76vh] lg:max-h-[78vh] flex flex-col rounded-2xl bg-zinc-950/82 backdrop-blur-2xl border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          {/* Panel Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-emerald-400 font-semibold">
                HUD // {section.toUpperCase()}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close panel"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              <span className="hidden sm:inline">ESC</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Panel Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {section === "about" && (
              <div className="space-y-8">
                {/* 01 / ABOUT Editorial Header */}
                <div className="space-y-2 border-b border-white/10 pb-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-red-400 font-semibold">
                      01 / ABOUT — PERSONAL PROFILE
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-extrabold tracking-[0.16em] uppercase text-white">
                      SIYA P P <span className="text-red-400 font-bold">/ ENGINEER</span>
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                    Curiosity drives me.{" "}
                    <span className="text-zinc-400">Engineering grounds me.</span>
                  </h2>
                </div>

                {/* Portrait (4:5) + Personal Narrative + 3 Specialty Cards */}
                <div className="grid md:grid-cols-12 gap-6 items-start">
                  {/* Left: Visual Identity */}
                  <div className="md:col-span-5 space-y-3">
                    <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden border border-red-500/35 shadow-[0_0_32px_rgba(239,68,68,0.12)] bg-zinc-900">
                      <img
                        src={profilePhoto}
                        alt="Siya P P — Cybersecurity & Systems Engineer"
                        className="w-full h-full object-cover object-center grayscale contrast-110 brightness-95"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent"
                      />

                      {/* Subtle Corner Markers */}
                      <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-red-500/70" />
                      <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-red-500/70" />
                      <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-red-500/70" />
                      <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-red-500/70" />

                      {/* Minimal Metadata Overlay */}
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 space-y-1 font-mono text-[10px] tracking-[0.14em] uppercase">
                        <div className="flex items-center gap-1.5 text-red-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                          <span>OPEN TO RESEARCH &amp; OPPORTUNITIES</span>
                        </div>
                        <div className="text-zinc-300">BASED IN INDIA</div>
                        <div className="text-zinc-400">CSBS / ENGINEERING</div>
                      </div>
                    </div>
                  </div>

                  {/* Right: The Engineer Behind The Code */}
                  <div className="md:col-span-7 space-y-5">
                    <div className="space-y-3.5">
                      <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                        The engineer behind the code.
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-300">
                        I&apos;m an engineer driven by curiosity about how technology works beneath the surface — from the systems we rely on to the vulnerabilities that challenge them.
                      </p>
                      <p className="text-sm leading-relaxed text-zinc-300">
                        My interests lie at the intersection of cybersecurity, systems engineering, and research. I enjoy breaking down complex problems, understanding why things fail, and experimenting with ways to make systems more secure, resilient, and efficient.
                      </p>
                      <p className="text-sm leading-relaxed text-zinc-300">
                        Rather than limiting myself to theory, I believe in learning by building. From security tools and system simulations to privacy-preserving machine learning experiments, I use projects to explore ideas and turn concepts into working implementations.
                      </p>
                    </div>

                    {/* 3 Compact Specialty Cards */}
                    <div className="grid sm:grid-cols-3 gap-2.5 pt-1">
                      {[
                        {
                          icon: Shield,
                          title: "Security",
                          desc: "Understanding threats, vulnerabilities and defensive systems.",
                        },
                        {
                          icon: Cpu,
                          title: "Systems",
                          desc: "Exploring infrastructure, architecture and how systems behave.",
                        },
                        {
                          icon: FlaskConical,
                          title: "Research",
                          desc: "Experimenting with ideas, analyzing results and learning through implementation.",
                        },
                      ].map((card) => {
                        const CardIcon = card.icon;
                        return (
                          <div
                            key={card.title}
                            className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-red-500/45 hover:shadow-[0_0_20px_rgba(239,68,68,0.14)] transition-all duration-200"
                          >
                            <div className="flex items-center gap-1.5 text-white font-semibold text-xs mb-1.5">
                              <CardIcon className="w-3.5 h-3.5 text-red-400 shrink-0" />
                              <span>{card.title}</span>
                            </div>
                            <p className="text-[11px] leading-relaxed text-zinc-400">
                              {card.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 4-Stage Approach */}
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400">
                    MY APPROACH
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {[
                      {
                        step: "01",
                        title: "Investigate",
                        desc: "Understand the problem. Examine assumptions. Look beneath the surface.",
                      },
                      {
                        step: "02",
                        title: "Build",
                        desc: "Turn ideas into tools, prototypes, experiments, and working systems.",
                      },
                      {
                        step: "03",
                        title: "Experiment",
                        desc: "Test, measure, break things safely, and evaluate results.",
                      },
                      {
                        step: "04",
                        title: "Learn",
                        desc: "Document what I discover and use it to improve the next iteration.",
                      },
                    ].map((stage) => (
                      <div
                        key={stage.step}
                        className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-red-500/35 transition-colors"
                      >
                        <div className="font-mono text-[11px] text-red-400 font-semibold mb-1">
                          {stage.step} — {stage.title}
                        </div>
                        <p className="text-[11px] leading-relaxed text-zinc-400">
                          {stage.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Currently Exploring Strip */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-zinc-400 shrink-0">
                    CURRENTLY EXPLORING // 2026
                    <span className="inline-block w-1.5 h-3.5 bg-red-400 ml-1.5 align-middle animate-pulse motion-reduce:animate-none" />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Cybersecurity",
                      "Cloud & IAM",
                      "Systems Engineering",
                      "Privacy-Preserving ML",
                      "Distributed Systems",
                      "Security Research",
                    ].map((topic) => (
                      <span
                        key={topic}
                        className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/10 hover:border-red-500/40 font-mono text-[11px] text-zinc-300 transition-colors"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {section === "projects" && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      All Projects ({filteredProjects.length})
                    </h2>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Cybersecurity tooling, low-latency C++ systems, and applied AI research.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-lg border border-white/10">
                    {(["all", "security", "systems", "ai"] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setProjectFilter(cat)}
                        className={`px-2.5 py-1 rounded-md font-mono text-[11px] uppercase transition-colors cursor-pointer ${
                          projectFilter === cat
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {filteredProjects.map((project) => (
                    <div
                      key={project.title}
                      className="flex flex-col justify-between rounded-xl bg-white/[0.03] border border-white/10 hover:border-emerald-400/35 transition-colors overflow-hidden"
                    >
                      <div>
                        {project.image && (
                          <div className="aspect-video w-full bg-black/50 overflow-hidden border-b border-white/10">
                            {project.image.endsWith(".mp4") ? (
                              <video
                                src={project.image}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                        )}

                        <div className="p-4">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="text-sm font-semibold text-white">
                              {project.title}
                            </h3>
                            <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 shrink-0">
                              {project.category}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-zinc-300 mb-3">
                            {project.description}
                          </p>
                          <ul className="space-y-1 text-[11px] text-zinc-400 list-disc list-inside mb-3">
                            {project.metrics.slice(0, 3).map((m, idx) => (
                              <li key={idx}>{m}</li>
                            ))}
                          </ul>
                          <div className="text-[11px] text-emerald-300/90 font-mono">
                            ▸ {project.impact}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 px-4 pb-4 pt-2 border-t border-white/10">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded bg-white/[0.05] font-mono text-[10px] text-zinc-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-3">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-200 hover:text-emerald-400 transition-colors"
                            >
                              <Github className="w-3.5 h-3.5" />
                              Source
                            </a>
                          )}
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-200 hover:text-emerald-400 transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              Details
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {section === "achievements" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    Achievements &amp; Certifications
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Hackathon victories, CTF competitions, and verified certifications.
                  </p>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {ACHIEVEMENT_METRICS.map((m) => (
                    <div
                      key={m.label}
                      className="p-3 rounded-xl bg-emerald-500/[0.07] border border-emerald-400/20"
                    >
                      <div className="font-mono text-lg font-bold text-emerald-300">
                        {m.value}
                      </div>
                      <div className="text-xs font-medium text-white">
                        {m.label}
                      </div>
                      <div className="text-[11px] text-zinc-400 mt-0.5">
                        {m.detail}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Visual Achievement Cards (matching original layout with images) */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {HUD_ACHIEVEMENTS.map((item) => (
                    <a
                      key={item.title}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-emerald-400/40 transition-all overflow-hidden flex flex-col"
                    >
                      <div className="aspect-video w-full bg-black/50 overflow-hidden relative">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-4xl">
                            {item.emoji}
                          </div>
                        )}
                        <span className="absolute top-2.5 left-2.5 font-mono text-[10px] tracking-wider px-2 py-0.5 rounded bg-zinc-950/80 backdrop-blur-md text-emerald-300 border border-emerald-400/30">
                          {item.emoji} {item.badge}
                        </span>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors flex items-center gap-1.5">
                              <Award className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              {item.title}
                            </h3>
                            <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 shrink-0 mt-0.5" />
                          </div>
                          <div className="font-mono text-[11px] text-emerald-400/90 mt-1">
                            {item.org}
                          </div>
                          <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Certifications */}
                <div className="space-y-3 pt-2 border-t border-white/10">
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-400 flex items-center gap-2">
                    <ScrollText className="w-4 h-4" />
                    Certifications
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {HUD_CERTIFICATIONS.map((cert) => (
                      <div
                        key={cert.name}
                        className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10"
                      >
                        <div className="text-lg mb-1">📜</div>
                        <div className="text-xs font-semibold text-white">
                          {cert.name}
                        </div>
                        <div className="font-mono text-[11px] text-zinc-400 mt-0.5">
                          {cert.org}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Active Training Platforms */}
                <div className="pt-2 border-t border-white/10">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 mb-2 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                    Active Training Platforms
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SECURITY_PLATFORMS.map((platform) => (
                      <span
                        key={platform}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-xs text-zinc-200"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {section === "blog" && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    {activeFolder ? (
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedFolder(null)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-mono text-zinc-200 transition-colors"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          Folders
                        </button>
                        <div>
                          <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <FolderOpen className="w-5 h-5 text-emerald-400" />
                            {activeFolder.name}
                          </h2>
                          <p className="text-xs text-zinc-400 mt-0.5">
                            {activeFolder.posts.length}{" "}
                            {activeFolder.posts.length === 1 ? "Article" : "Articles"}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h2 className="text-xl font-bold text-white">
                          Technical Write-ups &amp; Blog ({blogFolders.length} Folders)
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Select a folder to explore vulnerability research, SSRF analysis, and Advent of Cyber walkthroughs.
                        </p>
                      </>
                    )}
                  </div>
                  <Link
                    to={
                      activeFolder
                        ? `/blog/series/${encodeURIComponent(activeFolder.name)}`
                        : "/blog"
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 font-mono text-xs text-emerald-300 transition-colors shrink-0"
                  >
                    Full Blog View
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {!activeFolder ? (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {blogFolders.map((folder) => (
                      <button
                        key={folder.name}
                        type="button"
                        onClick={() => setSelectedFolder(folder.name)}
                        className="text-left rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-emerald-400/40 transition-all group overflow-hidden flex flex-col"
                      >
                        {folder.coverImage ? (
                          <div className="relative aspect-video w-full bg-black/50 overflow-hidden border-b border-white/10">
                            <img
                              src={folder.coverImage}
                              alt={folder.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-sm border border-emerald-400/30 font-mono text-[10px] text-emerald-300">
                              <Folder className="w-3 h-3" />
                              {folder.posts.length}{" "}
                              {folder.posts.length === 1 ? "Article" : "Articles"}
                            </div>
                          </div>
                        ) : (
                          <div className="relative aspect-video w-full bg-gradient-to-br from-emerald-500/10 via-black/40 to-cyan-500/10 overflow-hidden border-b border-white/10 flex items-center justify-center">
                            <Folder className="w-12 h-12 text-emerald-400/50 group-hover:scale-110 group-hover:text-emerald-300/70 transition-all duration-300" />
                            <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-sm border border-emerald-400/30 font-mono text-[10px] text-emerald-300">
                              <Folder className="w-3 h-3" />
                              {folder.posts.length}{" "}
                              {folder.posts.length === 1 ? "Article" : "Articles"}
                            </div>
                          </div>
                        )}
                        <div className="p-4 flex-1 flex flex-col justify-between w-full">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <Folder className="w-4 h-4 text-emerald-400 shrink-0 group-hover:hidden" />
                              <FolderOpen className="w-4 h-4 text-emerald-300 shrink-0 hidden group-hover:block" />
                              <h3 className="text-base font-semibold text-white group-hover:text-emerald-300 transition-colors">
                                {folder.name}
                              </h3>
                            </div>
                            <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
                          </div>
                          <p className="text-xs text-zinc-400 mt-2 font-mono">
                            {folder.posts.length}{" "}
                            {folder.posts.length === 1 ? "write-up" : "write-ups"} · Click to open folder
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : activeFolder.posts.length === 0 ? (
                  <div className="rounded-xl bg-white/[0.03] border border-white/10 p-8 text-center">
                    <FolderOpen className="w-8 h-8 text-emerald-400/60 mx-auto mb-2" />
                    <p className="text-sm text-zinc-300 font-medium">
                      No write-ups posted in {activeFolder.name} yet.
                    </p>
                    <p className="text-xs text-zinc-500 mt-1 font-mono">
                      Add markdown files in src/blogs/aoc2026/ to publish here.
                    </p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {activeFolder.posts.map((post) => (
                      <Link
                        key={post.slug}
                        to={`/blog/${post.slug}`}
                        className="rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-emerald-400/35 transition-all group overflow-hidden flex flex-col"
                      >
                        {post.coverImage && (
                          <div className="aspect-video w-full bg-black/50 overflow-hidden border-b border-white/10">
                            <img
                              src={post.coverImage}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        )}
                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <span className="font-mono text-[10px] text-emerald-400 flex items-center gap-1">
                                <BookOpen className="w-3 h-3" />
                                {post.series || "General"}
                              </span>
                              <span className="font-mono text-[10px] text-zinc-500">
                                {new Date(post.date).toLocaleDateString()}
                              </span>
                            </div>
                            <h3 className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                              {post.title}
                            </h3>
                            {post.excerpt && (
                              <p className="text-xs text-zinc-300 mt-1.5 line-clamp-2 leading-relaxed">
                                {post.excerpt}
                              </p>
                            )}
                          </div>
                          {post.tags && post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-3">
                              {post.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 rounded bg-white/[0.05] font-mono text-[10px] text-zinc-400"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {section === "contact" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    Establish Connection
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Open for cybersecurity engineering, offensive security, and systems roles.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="p-4 rounded-xl bg-white/[0.03] hover:bg-emerald-500/10 border border-white/10 hover:border-emerald-400/35 transition-all flex items-center gap-3"
                  >
                    <Mail className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white">Email</div>
                      <div className="text-[11px] text-zinc-400 truncate">
                        {CONTACT_INFO.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={CONTACT_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-white/[0.03] hover:bg-emerald-500/10 border border-white/10 hover:border-emerald-400/35 transition-all flex items-center gap-3"
                  >
                    <Github className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white">GitHub</div>
                      <div className="text-[11px] text-zinc-400 truncate">
                        @{CONTACT_INFO.handle}
                      </div>
                    </div>
                  </a>

                  <a
                    href={CONTACT_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-white/[0.03] hover:bg-emerald-500/10 border border-white/10 hover:border-emerald-400/35 transition-all flex items-center gap-3"
                  >
                    <Linkedin className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white">LinkedIn</div>
                      <div className="text-[11px] text-zinc-400 truncate">
                        /in/{CONTACT_INFO.handle.toLowerCase()}
                      </div>
                    </div>
                  </a>

                  <a
                    href={CONTACT_INFO.tryhackme}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-white/[0.03] hover:bg-emerald-500/10 border border-white/10 hover:border-emerald-400/35 transition-all flex items-center gap-3"
                  >
                    <Terminal className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white">TryHackMe</div>
                      <div className="text-[11px] text-zinc-400 truncate">
                        @HoloCrypt
                      </div>
                    </div>
                  </a>
                </div>

                <form
                  onSubmit={handleContactSubmit}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-3"
                >
                  <div className="font-mono text-xs text-emerald-400 uppercase tracking-wider">
                    Direct Message
                  </div>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="Your email (optional)"
                    className="w-full px-3 py-2 rounded-lg bg-black/45 border border-white/10 focus:border-emerald-400/50 focus:outline-none text-sm text-white placeholder:text-zinc-500"
                  />
                  <textarea
                    rows={3}
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder="Write a message about a security role, bug bounty, or collaboration..."
                    className="w-full px-3 py-2 rounded-lg bg-black/45 border border-white/10 focus:border-emerald-400/50 focus:outline-none text-sm text-white placeholder:text-zinc-500 resize-none"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <ResumeDialog variant="cyber" />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-xs font-mono text-emerald-200 transition-colors cursor-pointer"
                    >
                      {submitted ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          Opening Mail Client...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Transmission
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};
