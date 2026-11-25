import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Terminal, ChevronRight, ArrowDown, Video, Cpu, Play, Pause, Upload } from "lucide-react";
import { ThreeTalkingAvatar } from "./ThreeTalkingAvatar";
import { PITCH_STAGES, PitchStage as PitchStageType } from "@/lib/pitchScriptData";
import { useAvatarGuide } from "@/contexts/AvatarContext";

export const PitchStage: React.FC = () => {
  const [activeStage, setActiveStage] = useState<PitchStageType>(PITCH_STAGES[0]);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [presenterMode, setPresenterMode] = useState<"3d" | "video">("3d");
  const [videoSrc, setVideoSrc] = useState<string | null>("/assets/avatar-pitch.mp4");
  const [videoAvailable, setVideoAvailable] = useState<boolean>(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const { isMuted, toggleMute, speak, isSpeaking } = useAvatarGuide();

  // Check if avatar-pitch.mp4 exists
  useEffect(() => {
    fetch("/assets/avatar-pitch.mp4", { method: "HEAD" })
      .then((res) => {
        if (res.ok) {
          setVideoAvailable(true);
        }
      })
      .catch(() => {});
  }, []);

  // Typewriter effect when stage changes
  useEffect(() => {
    let index = 0;
    setDisplayedText("");
    setIsTyping(true);

    const speed = 15;
    const interval = setInterval(() => {
      if (index < activeStage.script.length) {
        setDisplayedText(activeStage.script.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, speed);

    if (!isMuted && presenterMode === "3d") {
      speak(activeStage.script);
    }

    return () => clearInterval(interval);
  }, [activeStage, isMuted, speak, presenterMode]);

  const handleStageSelect = (stage: PitchStageType) => {
    setActiveStage(stage);
    if (stage.sectionId !== "home") {
      const el = document.getElementById(stage.sectionId);
      if (el) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    }
  };

  const scrollToNextSection = () => {
    const nextEl = document.getElementById("about") || document.getElementById("projects");
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoSrc(url);
      setVideoAvailable(true);
      setPresenterMode("video");
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex flex-col justify-center items-center px-4 md:px-8 py-10 pt-24 max-w-7xl mx-auto w-full">
      {/* Mode Switcher Bar */}
      <div className="w-full flex items-center justify-between pb-4 mb-4 border-b border-primary/20">
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <span className="text-primary font-bold">PRESENTER ENGINE:</span>
          <span>{presenterMode === "3d" ? "3D Character with Live Lip-Sync" : "Photorealistic AI Video"}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPresenterMode("3d")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              presenterMode === "3d"
                ? "bg-primary text-black font-bold shadow-[0_0_15px_rgba(0,255,65,0.4)]"
                : "bg-black/60 text-muted-foreground border border-primary/30 hover:text-white"
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>3D Mesh Lip-Sync</span>
          </button>

          <button
            onClick={() => setPresenterMode("video")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              presenterMode === "video"
                ? "bg-primary text-black font-bold shadow-[0_0_15px_rgba(0,255,65,0.4)]"
                : "bg-black/60 text-muted-foreground border border-primary/30 hover:text-white"
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>AI Video Presenter</span>
          </button>
        </div>
      </div>

      {/* 3D Pitch Stage Container */}
      <div className="w-full grid lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: 3D Talking Avatar OR AI Video Player */}
        <div className="lg:col-span-6 w-full flex justify-center">
          {presenterMode === "3d" ? (
            <ThreeTalkingAvatar
              isSpeaking={isSpeaking || isTyping}
              onToggleVideoMode={() => setPresenterMode("video")}
              hasVideoAvailable={videoAvailable}
            />
          ) : (
            /* AI Video Presenter Stage */
            <div className="relative w-full h-[480px] sm:h-[540px] lg:h-[600px] select-none rounded-3xl overflow-hidden border-2 border-primary/50 bg-black/95 shadow-[0_0_60px_rgba(0,255,65,0.3)] flex flex-col justify-between items-center p-6">
              {/* Floor glow */}
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none" />

              {/* Video Header */}
              <div className="w-full flex items-center justify-between pb-3 border-b border-primary/30 z-20 font-mono text-xs">
                <span className="text-white font-bold">PHOTOREALISTIC AI TALKING VIDEO</span>
                <span className="text-cyan-400 border border-cyan-500/40 px-2 py-0.5 rounded-full bg-cyan-950/40">
                  SIYA P P
                </span>
              </div>

              {/* Video Player or Upload Prompt */}
              {videoAvailable && videoSrc ? (
                <div className="relative w-full flex-1 my-3 rounded-2xl overflow-hidden bg-black border border-primary/40 flex items-center justify-center">
                  <video
                    ref={videoRef}
                    src={videoSrc}
                    autoPlay
                    loop
                    playsInline
                    muted={isMuted}
                    onPlay={() => setIsVideoPlaying(true)}
                    onPause={() => setIsVideoPlaying(false)}
                    className="w-full h-full object-cover"
                  />
                  {/* Video Play/Pause Overlay Button */}
                  <button
                    onClick={() => {
                      if (!videoRef.current) return;
                      if (videoRef.current.paused) {
                        videoRef.current.play();
                      } else {
                        videoRef.current.pause();
                      }
                    }}
                    className="absolute bottom-4 left-4 p-2 rounded-full bg-black/70 border border-primary/50 text-primary hover:scale-110 transition-transform"
                  >
                    {isVideoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                </div>
              ) : (
                /* Drop / Upload video prompt */
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-primary/40 rounded-2xl my-3 bg-black/60 max-w-md w-full">
                  <Video className="w-12 h-12 text-primary mb-3 animate-pulse" />
                  <h3 className="font-mono text-sm font-bold text-white mb-1">Upload Your AI Talking Video</h3>
                  <p className="font-mono text-xs text-muted-foreground mb-4">
                    Generated your video on Hedra or D-ID? Drop it here or save as <code className="text-primary font-bold">public/assets/avatar-pitch.mp4</code> to see your lips moving photorealistically!
                  </p>
                  <label className="flex items-center gap-2 px-4 py-2 bg-primary text-black font-mono text-xs font-bold rounded-lg cursor-pointer hover:bg-primary/90 shadow-[0_0_15px_rgba(0,255,65,0.4)] transition-all">
                    <Upload className="w-4 h-4" />
                    <span>Select Video File</span>
                    <input type="file" accept="video/mp4,video/webm" onChange={handleVideoUpload} className="hidden" />
                  </label>
                </div>
              )}

              {/* Video Footer info */}
              <div className="w-full flex items-center justify-between text-[11px] font-mono text-muted-foreground z-20 pt-2 border-t border-primary/20">
                <span>Free tools: Hedra.com · D-ID · LivePortrait</span>
                <button
                  onClick={() => setPresenterMode("3d")}
                  className="text-primary underline hover:text-accent cursor-pointer"
                >
                  Return to 3D Mesh
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Interactive Pitch Keynote Console */}
        <div className="lg:col-span-6 w-full flex flex-col justify-between bg-black/85 border border-primary/40 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,255,65,0.2)] font-mono text-green-400 min-h-[500px]">
          {/* Console Header */}
          <div className="flex items-center justify-between pb-3 border-b border-primary/30">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-primary" />
              <span className="text-white font-extrabold tracking-wider text-xs sm:text-sm">
                3D KEYNOTE PITCH // SIYA P P
              </span>
            </div>

            {/* Audio Toggle */}
            <button
              onClick={toggleMute}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs transition-all ${
                !isMuted
                  ? "bg-primary/20 text-primary border-primary shadow-[0_0_12px_rgba(0,255,65,0.3)] font-bold"
                  : "text-muted-foreground border-primary/20 hover:border-primary/50"
              }`}
              title={isMuted ? "Enable Voice Pitch" : "Mute Voice"}
            >
              {!isMuted ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[10px] hidden sm:inline">VOICE ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span className="text-[10px] hidden sm:inline">VOICE MUTED</span>
                </>
              )}
            </button>
          </div>

          {/* Active Stage Dialogue */}
          <div className="py-6 my-auto">
            <span className="text-[11px] text-accent font-bold tracking-widest uppercase block mb-1">
              {activeStage.badge}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              {activeStage.title}
            </h2>
            <div className="min-h-[100px] text-sm sm:text-base leading-relaxed text-primary/95">
              {displayedText}
              {isTyping && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.35, repeat: Infinity }}
                  className="inline-block w-2 h-4 ml-1 bg-primary align-middle"
                />
              )}
            </div>
          </div>

          {/* Chapter Selector Buttons */}
          <div className="pt-4 border-t border-primary/20">
            <div className="text-[11px] text-muted-foreground uppercase tracking-wider mb-2.5">
              Select Pitch Chapter:
            </div>
            <div className="flex flex-wrap gap-2">
              {PITCH_STAGES.map((stage) => {
                const isCurrent = activeStage.id === stage.id;
                return (
                  <button
                    key={stage.id}
                    onClick={() => handleStageSelect(stage)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 border ${
                      isCurrent
                        ? "bg-primary text-black border-primary shadow-[0_0_15px_rgba(0,255,65,0.4)] scale-105"
                        : "bg-black/60 text-primary/80 border-primary/30 hover:border-primary hover:text-primary hover:bg-primary/10"
                    }`}
                  >
                    {stage.label}
                  </button>
                );
              })}
            </div>

            {/* Jump to Section Link */}
            {activeStage.sectionId !== "home" && (
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => handleStageSelect(activeStage)}
                  className="inline-flex items-center gap-1.5 text-xs text-accent hover:text-primary underline font-bold transition-colors"
                >
                  <span>Inspect {activeStage.label.replace(/^[^\s]+\s*/, "")} on page</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <motion.button
        onClick={scrollToNextSection}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="mt-8 flex flex-col items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">Scroll to Explore Portfolio</span>
        <ArrowDown className="w-4 h-4 text-primary" />
      </motion.button>
    </section>
  );
};
