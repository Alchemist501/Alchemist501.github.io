import { useState } from "react";
import {
  Trophy,
  Terminal,
  BookOpen,
  Send,
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Check,
} from "lucide-react";
import {
  ACHIEVEMENT_METRICS,
  CONTACT_INFO,
  HUD_PROJECTS,
  HudSectionId,
} from "@/data/portfolioHudData";
import { BlogPost } from "@/lib/blog";
import { Link } from "react-router-dom";

interface RightHudWidgetsProps {
  latestPost: BlogPost | null;
  onSelectSection: (section: HudSectionId) => void;
}

export const RightHudWidgets = ({
  latestPost,
  onSelectSection,
}: RightHudWidgetsProps) => {
  const [quickMessage, setQuickMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleQuickSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickMessage.trim()) return;
    const subject = encodeURIComponent("Portfolio Inquiry from Cyber HUD");
    const body = encodeURIComponent(quickMessage.trim());
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setQuickMessage("");
    setTimeout(() => setSent(false), 3000);
  };

  const topSecurityProjects = HUD_PROJECTS.slice(0, 3);

  return (
    <aside
      aria-label="Portfolio Highlights HUD"
      className="flex flex-col gap-2 w-80 pointer-events-auto"
    >
      {/* 1. Achievements Highlights */}
      <button
        type="button"
        onClick={() => onSelectSection("achievements")}
        className="text-left p-4 rounded-xl bg-zinc-950/65 hover:bg-zinc-900/75 backdrop-blur-xl border border-white/10 hover:border-emerald-400/35 transition-all group cursor-pointer shadow-lg"
      >
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-emerald-400 flex items-center gap-1.5 font-semibold">
            <Trophy className="w-3.5 h-3.5" />
            Achievements
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {ACHIEVEMENT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="p-2 rounded-lg bg-white/[0.03] border border-white/5"
            >
              <div className="font-mono text-sm font-bold text-white">
                {metric.value}
              </div>
              <div className="text-[11px] text-zinc-400 truncate">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </button>

      {/* 2. Recent Security Projects */}
      <div className="p-4 rounded-xl bg-zinc-950/65 backdrop-blur-xl border border-white/10 shadow-lg">
        <button
          type="button"
          onClick={() => onSelectSection("projects")}
          className="w-full flex items-center justify-between mb-2.5 group cursor-pointer"
        >
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-emerald-400 flex items-center gap-1.5 font-semibold">
            <Terminal className="w-3.5 h-3.5" />
            Recent Projects
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
        </button>
        <div className="flex flex-col gap-1.5">
          {topSecurityProjects.map((project) => (
            <button
              key={project.title}
              type="button"
              onClick={() => onSelectSection("projects")}
              className="text-left px-2.5 py-2 rounded-lg bg-white/[0.03] hover:bg-emerald-500/10 border border-white/5 hover:border-emerald-400/30 transition-all cursor-pointer"
            >
              <div className="text-xs font-medium text-white truncate">
                {project.title}
              </div>
              <div className="font-mono text-[10px] text-zinc-400 truncate mt-0.5">
                {project.tech.slice(0, 3).join(" · ")}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Latest Blog Preview */}
      <div className="p-4 rounded-xl bg-zinc-950/65 backdrop-blur-xl border border-white/10 shadow-lg">
        <button
          type="button"
          onClick={() => onSelectSection("blog")}
          className="w-full flex items-center justify-between mb-2 group cursor-pointer"
        >
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-emerald-400 flex items-center gap-1.5 font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            Latest Write-up
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
        </button>
        {latestPost ? (
          <Link
            to={`/blog/${latestPost.slug}`}
            className="block p-2.5 rounded-lg bg-white/[0.03] hover:bg-emerald-500/10 border border-white/5 hover:border-emerald-400/30 transition-all"
          >
            <div className="text-xs font-medium text-white line-clamp-2">
              {latestPost.title}
            </div>
            <div className="text-[11px] text-zinc-400 line-clamp-2 mt-1">
              {latestPost.excerpt}
            </div>
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => onSelectSection("blog")}
            className="w-full text-left p-2.5 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-zinc-300 cursor-pointer"
          >
            Explore Advent of Cyber &amp; SSRF research notes →
          </button>
        )}
      </div>

      {/* 4. Quick Contact */}
      <div className="p-4 rounded-xl bg-zinc-950/65 backdrop-blur-xl border border-white/10 shadow-lg">
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-emerald-400 font-semibold">
            Quick Contact
          </span>
          <div className="flex items-center gap-1.5">
            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-1.5 rounded-md bg-white/[0.04] hover:bg-emerald-500/15 text-zinc-300 hover:text-emerald-400 border border-white/5 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-1.5 rounded-md bg-white/[0.04] hover:bg-emerald-500/15 text-zinc-300 hover:text-emerald-400 border border-white/5 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              aria-label="Email"
              className="p-1.5 rounded-md bg-white/[0.04] hover:bg-emerald-500/15 text-zinc-300 hover:text-emerald-400 border border-white/5 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <form onSubmit={handleQuickSend} className="flex items-center gap-1.5">
          <input
            type="text"
            value={quickMessage}
            onChange={(e) => setQuickMessage(e.target.value)}
            placeholder="Send a quick note..."
            aria-label="Quick contact message"
            className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/10 focus:border-emerald-400/50 focus:outline-none text-xs text-white placeholder:text-zinc-500"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="p-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-emerald-300 transition-colors cursor-pointer shrink-0"
          >
            {sent ? <Check className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
          </button>
        </form>
      </div>
    </aside>
  );
};
