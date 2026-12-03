import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  AVATAR_VIDEO_PLAYLIST,
  FALLBACK_AVATAR_VIDEO,
  HudSectionId,
  NAV_ITEMS,
  SUBTITLE_CUES,
} from "@/data/portfolioHudData";
import { VideoAvatarStage } from "@/components/hud/VideoAvatarStage";
import { SubtitleOverlay } from "@/components/hud/SubtitleOverlay";
import { LeftHudNav } from "@/components/hud/LeftHudNav";
import { RightHudWidgets } from "@/components/hud/RightHudWidgets";
import { SectionOverlayPanel } from "@/components/hud/SectionOverlayPanel";
import { BlogPost, getBlogs } from "@/lib/blog";
import { HOME_VIEW_KEY, trackPageView } from "@/lib/analytics";

const ROUTE_TO_SECTION: Record<string, HudSectionId> = {
  "/about": "about",
  "/projects": "projects",
  "/achievements": "achievements",
  "/contact": "contact",
};

const Index = () => {
  const location = useLocation();

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : true
  );
  const [activeSection, setActiveSection] = useState<HudSectionId | null>(
    () => ROUTE_TO_SECTION[location.pathname] ?? null
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [cueIndex, setCueIndex] = useState(0);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);

  // Mount only ONE VideoAvatarStage (desktop or mobile) so audio never echoes
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Sync route changes (e.g. /about, /projects, /achievements, /contact)
  useEffect(() => {
    const mapped = ROUTE_TO_SECTION[location.pathname];
    if (mapped) {
      setActiveSection(mapped);
    }
  }, [location.pathname]);

  // Load markdown blog posts for the Blog HUD widget & overlay
  useEffect(() => {
    trackPageView(HOME_VIEW_KEY);
    let mounted = true;
    getBlogs()
      .then((posts) => {
        if (mounted) setBlogs(posts);
      })
      .catch(() => {
        if (mounted) setBlogs([]);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handlePartChange = useCallback((partIdx: number) => {
    setCueIndex(Math.min(SUBTITLE_CUES.length - 1, partIdx));
  }, []);

  const handleTimeUpdate = useCallback((partIdx: number, currentTime: number) => {
    if (partIdx === AVATAR_VIDEO_PLAYLIST.length - 1 && currentTime > 6) {
      setCueIndex(SUBTITLE_CUES.length - 1);
    } else {
      setCueIndex(Math.min(SUBTITLE_CUES.length - 1, partIdx));
    }
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const handlePrevCue = useCallback(() => {
    setCueIndex((prev) => (prev - 1 + SUBTITLE_CUES.length) % SUBTITLE_CUES.length);
  }, []);

  const handleNextCue = useCallback(() => {
    setCueIndex((prev) => (prev + 1) % SUBTITLE_CUES.length);
  }, []);

  const currentCue = SUBTITLE_CUES[cueIndex] ?? SUBTITLE_CUES[0];
  const latestPost = blogs[0] ?? null;

  if (isDesktop) {
    return (
      <div className="min-h-screen bg-[#06080a] text-white font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
        <div className="relative w-screen h-screen overflow-hidden">
          {/* Solid Centerpiece Video Avatar (single instance) */}
          <div className="fixed inset-0 z-0">
            <VideoAvatarStage
              playlist={AVATAR_VIDEO_PLAYLIST}
              fallbackVideo={FALLBACK_AVATAR_VIDEO}
              isPlaying={isPlaying}
              isMuted={isMuted}
              isDimmed={activeSection !== null}
              onTogglePlay={handleTogglePlay}
              onToggleMute={handleToggleMute}
              onPartChange={handlePartChange}
              onTimeUpdate={handleTimeUpdate}
              onPlayStateChange={setIsPlaying}
            />
          </div>

          {/* Floating HUD Grid */}
          <div className="relative z-10 h-full w-full pointer-events-none flex items-center justify-between gap-4 px-4 pt-16 pb-5">
            {/* Left Floating Navigation */}
            <div className="shrink-0 self-center">
              <LeftHudNav
                activeSection={activeSection}
                onSelectSection={setActiveSection}
                onClearSection={() => setActiveSection(null)}
              />
            </div>

            {/* Center Stage: Overlay Panel (when open) + Bottom-Center Subtitles */}
            <div className="flex-1 h-full flex flex-col items-center justify-end min-w-0">
              <div className="flex-1 w-full flex items-center justify-center py-2 min-h-0">
                <SectionOverlayPanel
                  section={activeSection}
                  blogs={blogs}
                  onClose={() => setActiveSection(null)}
                />
              </div>

              <div className="w-full pt-2 shrink-0">
                <SubtitleOverlay
                  cue={currentCue}
                  cueIndex={cueIndex}
                  totalCues={SUBTITLE_CUES.length}
                  onPrevCue={handlePrevCue}
                  onNextCue={handleNextCue}
                />
              </div>
            </div>

            {/* Right Floating HUD Widgets */}
            <div className="shrink-0 self-center max-h-full overflow-y-auto pr-0.5">
              <RightHudWidgets
                latestPost={latestPost}
                onSelectSection={setActiveSection}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#06080a] text-white font-sans selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col">
      {/* Top Video Avatar Stage (single instance) */}
      <div className="relative w-full h-[50vh] min-h-[300px] max-h-[460px] shrink-0">
        <VideoAvatarStage
          playlist={AVATAR_VIDEO_PLAYLIST}
          fallbackVideo={FALLBACK_AVATAR_VIDEO}
          isPlaying={isPlaying}
          isMuted={isMuted}
          isDimmed={false}
          onTogglePlay={handleTogglePlay}
          onToggleMute={handleToggleMute}
          onPartChange={handlePartChange}
          onTimeUpdate={handleTimeUpdate}
          onPlayStateChange={setIsPlaying}
        />
      </div>

      {/* Subtitles directly below video */}
      <div className="px-4 -mt-6 relative z-20">
        <SubtitleOverlay
          cue={currentCue}
          cueIndex={cueIndex}
          totalCues={SUBTITLE_CUES.length}
          onPrevCue={handlePrevCue}
          onNextCue={handleNextCue}
        />
      </div>

      {/* Scrollable Tappable Navigation Pills */}
      <div className="px-4 pt-5 pb-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(isActive ? null : item.id)}
                className={`shrink-0 px-3.5 py-2 rounded-xl backdrop-blur-xl border text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-zinc-900/90 border-emerald-400/60 text-white shadow-[0_0_16px_rgba(16,185,129,0.22)]"
                    : "bg-zinc-950/70 border-white/10 text-zinc-300"
                }`}
              >
                <span className="font-mono text-[10px] text-emerald-400 mr-1.5">
                  {item.index}
                </span>
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Section Content or Highlight Widgets */}
      <div className="px-4 pb-8 space-y-4">
        {activeSection && (
          <SectionOverlayPanel
            section={activeSection}
            blogs={blogs}
            onClose={() => setActiveSection(null)}
          />
        )}

        <div className="flex justify-center">
          <div className="w-full [&>aside]:w-full">
            <RightHudWidgets
              latestPost={latestPost}
              onSelectSection={setActiveSection}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
