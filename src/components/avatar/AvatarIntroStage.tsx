import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Sparkles, ChevronRight, Terminal, User } from "lucide-react";
import { HumanAvatar } from "./HumanAvatar";
import { AVATAR_CHAPTERS, AvatarChapter } from "@/lib/cyberAvatarData";
import { useAvatarGuide } from "@/contexts/AvatarContext";

export const AvatarIntroStage: React.FC = () => {
  const [selectedChapter, setSelectedChapter] = useState<AvatarChapter>(AVATAR_CHAPTERS[0]);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const { isMuted, toggleMute, speak, goToSection } = useAvatarGuide();

  // Typewriter effect when active chapter changes
  useEffect(() => {
    let index = 0;
    setDisplayedText("");
    setIsTyping(true);

    const speed = 16;
    const interval = setInterval(() => {
      if (index < selectedChapter.speech.length) {
        setDisplayedText(selectedChapter.speech.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, speed);

    if (!isMuted) {
      speak(selectedChapter.speech);
    }

    return () => clearInterval(interval);
  }, [selectedChapter, isMuted, speak]);

  const handleChapterClick = (chapter: AvatarChapter) => {
    setSelectedChapter(chapter);
    if (chapter.sectionId !== "home") {
      goToSection(chapter.sectionId);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 my-6">
      {/* Left: Human-Like AI Avatar (Siya's Likeness) */}
      <div className="flex-shrink-0">
        <HumanAvatar size="hero" />
      </div>

      {/* Right: AI Introduction Studio Card */}
      <div className="w-full max-w-2xl bg-black/85 border border-primary/40 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-[0_0_40px_rgba(0,255,65,0.2)] font-mono text-green-400 flex flex-col justify-between min-h-[360px]">
        {/* Card Header */}
        <div className="flex items-center justify-between pb-3 border-b border-primary/30">
          <div className="flex items-center gap-2 text-xs">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="text-white font-bold tracking-wider">AI CONCIERGE // SIYA P P</span>
          </div>

          {/* Sound Narration Toggle */}
          <button
            onClick={toggleMute}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs transition-all ${
              !isMuted
                ? "bg-primary/20 text-primary border-primary shadow-[0_0_12px_rgba(0,255,65,0.3)] font-semibold"
                : "text-muted-foreground border-primary/20 hover:border-primary/50"
            }`}
            title={isMuted ? "Enable Voice Narration" : "Mute Voice"}
          >
            {!isMuted ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-primary" />
                <span className="text-[10px] hidden sm:inline">VOICE ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="text-[10px] hidden sm:inline">MUTED</span>
              </>
            )}
          </button>
        </div>

        {/* Chapter Title & Subtitle Dialogue */}
        <div className="py-4 my-auto">
          <div className="text-xs text-accent font-semibold tracking-widest uppercase mb-1">
            {selectedChapter.title}
          </div>
          <div className="min-h-[70px] text-sm sm:text-base leading-relaxed text-primary/95">
            {displayedText}
            {isTyping && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.4, repeat: Infinity }}
                className="inline-block w-2 h-4 ml-1 bg-primary align-middle"
              />
            )}
          </div>
        </div>

        {/* Chapter Selection Buttons */}
        <div className="pt-4 border-t border-primary/20">
          <div className="text-[11px] text-muted-foreground uppercase tracking-wider mb-2">
            Ask AI Avatar to Introduce:
          </div>
          <div className="flex flex-wrap gap-2">
            {AVATAR_CHAPTERS.map((chapter) => {
              const isActive = selectedChapter.id === chapter.id;
              return (
                <button
                  key={chapter.id}
                  onClick={() => handleChapterClick(chapter)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 border ${
                    isActive
                      ? "bg-primary text-black border-primary shadow-[0_0_15px_rgba(0,255,65,0.4)] scale-105"
                      : "bg-black/60 text-primary/80 border-primary/30 hover:border-primary hover:text-primary hover:bg-primary/10"
                  }`}
                >
                  {chapter.label}
                </button>
              );
            })}
          </div>

          {/* Jump to section action */}
          {selectedChapter.sectionId !== "home" && (
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => goToSection(selectedChapter.sectionId)}
                className="inline-flex items-center gap-1.5 text-xs text-accent hover:text-primary underline font-semibold transition-colors"
              >
                <span>Jump to {selectedChapter.label.replace(/^[^\s]+\s*/, "")} section</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
