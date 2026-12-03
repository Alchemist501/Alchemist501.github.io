import { User, FolderGit2, Trophy, BookOpen, Mail, Eye } from "lucide-react";
import { HudSectionId, NAV_ITEMS } from "@/data/portfolioHudData";
import { ResumeDialog } from "@/components/ResumeDialog";

interface LeftHudNavProps {
  activeSection: HudSectionId | null;
  onSelectSection: (section: HudSectionId) => void;
  onClearSection: () => void;
}

const SECTION_ICONS: Record<HudSectionId, typeof User> = {
  about: User,
  projects: FolderGit2,
  achievements: Trophy,
  blog: BookOpen,
  contact: Mail,
};

export const LeftHudNav = ({
  activeSection,
  onSelectSection,
  onClearSection,
}: LeftHudNavProps) => {
  return (
    <aside
      aria-label="Primary HUD Navigation"
      className="flex flex-col gap-2 w-80 pointer-events-auto"
    >
      {/* Identity Header Card */}
      <div className="px-4 py-4 rounded-xl bg-zinc-950/65 backdrop-blur-xl border border-white/10 shadow-lg">
        <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-emerald-400">
          CYBERSECURITY // HUD
        </div>
        <h1
          onClick={(e) => {
            if (e.detail === 3) {
              window.dispatchEvent(new Event("toggle-hidden-stats"));
            }
          }}
          className="select-none font-['Space_Grotesk',sans-serif] text-[40px] font-bold tracking-[0.04em] mt-1.5 leading-none whitespace-pre text-transparent [-webkit-text-stroke:1.75px_rgba(255,255,255,0.95)] drop-shadow-[0_0_16px_rgba(16,185,129,0.5)]"
        >
          SIYA  P P
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Security &amp; Systems Engineer
        </p>
      </div>

      {/* Vertical Stack of Glassmorphic Nav Buttons */}
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = SECTION_ICONS[item.id];
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                isActive ? onClearSection() : onSelectSection(item.id)
              }
              className={`group relative flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl backdrop-blur-xl border transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-zinc-900/85 border-white/15 border-l-2 border-l-emerald-400 text-white shadow-[0_0_24px_rgba(16,185,129,0.22)]"
                  : "bg-zinc-950/60 border-white/10 text-zinc-300 hover:bg-zinc-900/75 hover:border-white/20 hover:text-white"
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 transition-colors ${
                  isActive
                    ? "text-emerald-400"
                    : "text-zinc-400 group-hover:text-emerald-400"
                }`}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium tracking-tight truncate">
                    {item.label}
                  </span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-emerald-400" : "text-zinc-500"
                    }`}
                  >
                    {item.index}
                  </span>
                </div>
                <div className="text-[11px] text-zinc-400 truncate">
                  {item.shortDesc}
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Utility Actions: Return to Video & Resume */}
      <div className="flex items-center gap-2 pt-1">
        {activeSection && (
          <button
            type="button"
            onClick={onClearSection}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-950/70 hover:bg-zinc-900/85 backdrop-blur-xl border border-white/10 hover:border-emerald-400/40 text-xs font-mono text-zinc-200 transition-all cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-emerald-400" />
            <span>Video Focus</span>
          </button>
        )}
        <div className={activeSection ? "" : "w-full [&>button]:w-full"}>
          <ResumeDialog variant="cyber" />
        </div>
      </div>
    </aside>
  );
};
