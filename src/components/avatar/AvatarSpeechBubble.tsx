import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Sparkles, ChevronRight, ChevronLeft, X, Bot } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useRole, Role } from "@/contexts/RoleContext";
import { useAvatarGuide } from "@/contexts/AvatarContext";

interface AvatarSpeechBubbleProps {
  layoutMode?: "hero" | "docked";
  onClose?: () => void;
}

export const AvatarSpeechBubble: React.FC<AvatarSpeechBubbleProps> = ({
  layoutMode = "hero",
  onClose,
}) => {
  const { theme } = useTheme();
  const { role, setRole } = useRole();
  const {
    currentStep,
    currentStepIndex,
    totalSteps,
    isTourActive,
    isMuted,
    isSpeaking,
    toggleMute,
    nextStep,
    prevStep,
    startTour,
    endTour,
    goToSection,
    speak,
  } = useAvatarGuide();

  const isDark = theme === "dark";

  // Build the speech text, incorporating role-specific commentary if available
  const speechText =
    (currentStep.roleInsights && currentStep.roleInsights[role]) ||
    currentStep.speech;

  // Typewriter effect state
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let currentIndex = 0;
    setDisplayedText("");
    setIsTyping(true);

    const speed = 18; // Fast, snappy typing
    const interval = setInterval(() => {
      if (currentIndex < speechText.length) {
        setDisplayedText(speechText.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, speed);

    // Speak aloud if sound is enabled
    if (!isMuted) {
      speak(speechText);
    }

    return () => clearInterval(interval);
  }, [speechText, isMuted, speak]);

  const handleChipClick = (action: string, payload?: string) => {
    if (action === "next") {
      nextStep();
    } else if (action === "prev") {
      prevStep();
    } else if (action === "role" && payload) {
      setRole(payload as Role);
    } else if (action === "section" && payload) {
      goToSection(payload);
    } else if (action === "restart") {
      startTour();
    } else if (action === "resume") {
      // Find and click the Hire Me / Resume button
      const resumeBtn = document.querySelector<HTMLButtonElement>(
        'button:has(svg.lucide-file-text), [data-resume-trigger]'
      );
      if (resumeBtn) {
        resumeBtn.click();
      } else {
        goToSection("contact");
      }
    }
  };

  const isDocked = layoutMode === "docked";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className={`relative rounded-2xl border backdrop-blur-xl shadow-2xl transition-all ${
        isDocked
          ? "w-[320px] sm:w-[380px] p-4 text-xs"
          : "w-full max-w-lg p-5 text-sm"
      } ${
        isDark
          ? "bg-black/85 border-primary/40 text-green-400 shadow-[0_0_35px_rgba(0,255,65,0.2)]"
          : "bg-white/90 border-indigo-200/80 text-gray-800 shadow-[0_15px_40px_rgba(99,102,241,0.15)]"
      }`}
    >
      {/* Top Bar Header */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-border/40">
        <div className="flex items-center gap-2">
          <Bot className={`w-4 h-4 ${isDark ? "text-primary" : "text-indigo-600"}`} />
          <span className="font-mono font-bold tracking-wider text-[11px] uppercase">
            {isTourActive
              ? `TOUR (${currentStepIndex + 1}/${totalSteps}): ${currentStep.title}`
              : currentStep.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Audio Narration Toggle */}
          <button
            onClick={toggleMute}
            className={`p-1.5 rounded-lg transition-colors border ${
              !isMuted
                ? isDark
                  ? "bg-primary/20 text-primary border-primary/50 shadow-[0_0_10px_rgba(0,255,65,0.3)]"
                  : "bg-indigo-100 text-indigo-700 border-indigo-300"
                : isDark
                ? "text-muted-foreground border-transparent hover:border-primary/30"
                : "text-gray-400 border-transparent hover:border-gray-300"
            }`}
            title={isMuted ? "Unmute Voice Narration" : "Mute Voice Narration"}
            aria-label="Toggle voice"
          >
            {!isMuted ? (
              <div className="flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5" />
                <span className="text-[10px] font-mono font-semibold hidden sm:inline">LIVE</span>
              </div>
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Close/Minimize Button if docked */}
          {onClose && (
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
              title="Close Guide"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Dialogue Message with Typewriter Text */}
      <div className="min-h-[56px] py-1 font-mono leading-relaxed select-text">
        <p className={isDark ? "text-primary/95" : "text-gray-800"}>
          {displayedText}
          {isTyping && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className={`inline-block w-1.5 h-3.5 ml-1 align-middle ${
                isDark ? "bg-primary" : "bg-indigo-600"
              }`}
            />
          )}
        </p>
      </div>

      {/* Interactive Action Chips */}
      <div className="mt-3 pt-2.5 border-t border-border/30 flex flex-wrap gap-1.5 items-center">
        {currentStep.chips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleChipClick(chip.action, chip.payload)}
            className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-medium transition-all duration-200 transform hover:scale-[1.03] active:scale-[0.98] border ${
              chip.action === "next" || chip.action === "restart"
                ? isDark
                  ? "bg-primary/20 text-primary border-primary hover:bg-primary hover:text-black font-bold shadow-[0_0_12px_rgba(0,255,65,0.25)]"
                  : "bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700 shadow-[0_4px_12px_rgba(99,102,241,0.25)]"
                : isDark
                ? "bg-card/60 text-muted-foreground border-primary/20 hover:border-primary/60 hover:text-primary"
                : "bg-gray-100/80 text-gray-700 border-gray-200 hover:bg-white hover:border-indigo-300 hover:text-indigo-600"
            }`}
          >
            {chip.label}
          </button>
        ))}

        {/* Extra Tour Control if Tour is Active */}
        {isTourActive && (
          <button
            onClick={endTour}
            className="ml-auto px-2 py-1 text-[10px] font-mono text-muted-foreground hover:text-destructive transition-colors underline"
          >
            End Tour
          </button>
        )}
      </div>

      {/* Speech Bubble Arrow Tail */}
      {layoutMode === "hero" ? (
        <div
          className={`hidden md:block absolute -left-2 top-8 w-4 h-4 transform rotate-45 border-l border-b ${
            isDark
              ? "bg-black/85 border-primary/40"
              : "bg-white/90 border-indigo-200/80"
          }`}
        />
      ) : (
        <div
          className={`absolute -bottom-2 right-6 w-4 h-4 transform rotate-45 border-r border-b ${
            isDark
              ? "bg-black/85 border-primary/40"
              : "bg-white/90 border-indigo-200/80"
          }`}
        />
      )}
    </motion.div>
  );
};
