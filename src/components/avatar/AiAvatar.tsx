import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HumanAvatar } from "./HumanAvatar";
import { AvatarIntroStage } from "./AvatarIntroStage";
import { AVATAR_CHAPTERS, AvatarChapter } from "@/lib/cyberAvatarData";
import { useAvatarGuide } from "@/contexts/AvatarContext";
import { Sparkles, X, ChevronRight, Terminal } from "lucide-react";

interface AiAvatarProps {
  mode?: "hero" | "docked";
  className?: string;
}

export const AiAvatar: React.FC<AiAvatarProps> = ({ mode = "hero", className = "" }) => {
  const { isExpanded, toggleExpanded, goToSection } = useAvatarGuide();

  // Hero Mode: Full Human Avatar + AI Introduction Studio
  if (mode === "hero") {
    return <AvatarIntroStage />;
  }

  // Docked Mode: Floating Bottom-Right Human Avatar Bubble
  return (
    <aside
      aria-label="Siya's AI Guide"
      className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[90] flex flex-col items-end gap-3 pointer-events-none ${className}`}
    >
      {/* Expandable Quick Nav Popover */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="pointer-events-auto w-72 sm:w-80 bg-black/90 border border-primary/50 rounded-2xl p-4 shadow-[0_0_35px_rgba(0,255,65,0.3)] backdrop-blur-xl font-mono text-green-400 text-xs"
          >
            <div className="flex items-center justify-between pb-2 border-b border-primary/30 mb-3">
              <div className="flex items-center gap-1.5 font-bold text-white">
                <Terminal className="w-3.5 h-3.5 text-primary" />
                <span>SIYA'S AI COMPANION</span>
              </div>
              <button
                onClick={toggleExpanded}
                className="p-1 rounded-md text-muted-foreground hover:text-white"
                title="Close"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-[11px] text-primary/80 mb-3">
              I can navigate you to any part of Siya's portfolio. Select a destination:
            </p>

            <div className="space-y-1.5">
              {AVATAR_CHAPTERS.map((chapter) => (
                <button
                  key={chapter.id}
                  onClick={() => {
                    goToSection(chapter.sectionId);
                    toggleExpanded();
                  }}
                  className="w-full flex items-center justify-between p-2 rounded-lg bg-black/60 border border-primary/20 hover:border-primary hover:bg-primary/20 text-left transition-colors"
                >
                  <span className="font-semibold text-primary">{chapter.label}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-accent" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Docked Clickable Bubble */}
      <div className="pointer-events-auto">
        <HumanAvatar size="docked" onClick={toggleExpanded} />
      </div>
    </aside>
  );
};
