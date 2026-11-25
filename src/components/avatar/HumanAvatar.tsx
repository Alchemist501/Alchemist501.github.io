import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import profilePhoto from "@/assets/profile-photo.jpg";
import { useAvatarGuide } from "@/contexts/AvatarContext";

interface HumanAvatarProps {
  size?: "hero" | "docked";
  className?: string;
  onClick?: () => void;
}

export const HumanAvatar: React.FC<HumanAvatarProps> = ({
  size = "hero",
  className = "",
  onClick,
}) => {
  const { isSpeaking } = useAvatarGuide();
  const containerRef = useRef<HTMLDivElement>(null);

  // 3D Parallax Tilt for Hero Mode
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (size !== "hero" || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Docked Mini Bubble Mode
  if (size === "docked") {
    return (
      <button
        onClick={onClick}
        className={`relative w-14 h-14 rounded-full select-none focus:outline-none group active:scale-95 transition-transform ${className}`}
        aria-label="Open Siya's AI Guide"
        title="Open Siya's AI Guide"
      >
        {/* Pulsing Outer Cyber Glow */}
        <motion.div
          animate={{
            scale: isSpeaking ? [1, 1.25, 1] : [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -inset-1 rounded-full bg-gradient-to-r from-green-500/60 via-cyan-500/60 to-primary/60 blur-sm"
        />

        {/* Circular Portrait Frame */}
        <div className="relative w-full h-full rounded-full border-2 border-primary/80 overflow-hidden bg-black shadow-[0_0_15px_rgba(0,255,65,0.4)]">
          <img
            src={profilePhoto}
            alt="Siya's AI Digital Twin"
            className="w-full h-full object-cover object-top"
          />
          {/* Subtle Cyber Grid Overlay */}
          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay pointer-events-none" />
        </div>

        {/* Online Status Dot */}
        <span className="absolute bottom-0 right-0 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-primary border-2 border-black" />
        </span>
      </button>
    );
  }

  // Hero Presentation Card Mode
  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-72 h-80 sm:w-80 sm:h-96 md:w-96 md:h-[420px] select-none perspective-1000 ${className}`}
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Ambient Matrix Glow */}
        <motion.div
          animate={{
            scale: isSpeaking ? [1, 1.08, 1] : [1, 1.03, 1],
            opacity: [0.35, 0.6, 0.35],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-2 rounded-3xl bg-gradient-to-tr from-green-500/30 via-cyan-500/25 to-primary/20 blur-2xl"
        />

        {/* Outer Rotating Cyber Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-60"
        >
          <svg viewBox="0 0 380 380" className="w-full h-full">
            <circle
              cx="190"
              cy="190"
              r="180"
              fill="none"
              stroke="#00ff41"
              strokeWidth="1.5"
              strokeDasharray="25 15 5 15 60 20"
            />
            <circle
              cx="190"
              cy="190"
              r="165"
              fill="none"
              stroke="#00e5ff"
              strokeWidth="1"
              strokeDasharray="4 14"
            />
          </svg>
        </motion.div>

        {/* Central High-Tech Portrait Container */}
        <motion.div
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative z-10 w-64 h-80 sm:w-72 sm:h-92 md:w-80 md:h-96 rounded-2xl border-2 border-primary/60 bg-black/80 backdrop-blur-xl overflow-hidden shadow-[0_0_35px_rgba(0,255,65,0.25)] flex flex-col justify-between"
          style={{ transform: "translateZ(30px)" }}
        >
          {/* Top Status Header */}
          <div className="w-full p-3 bg-black/70 border-b border-primary/30 flex items-center justify-between text-[11px] font-mono tracking-wider z-20">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-primary font-bold">AI DIGITAL TWIN</span>
            </div>
            <div className="text-[10px] text-cyan-400 border border-cyan-500/40 px-2 py-0.5 rounded-full bg-cyan-950/40">
              HUMAN AVATAR v2.0
            </div>
          </div>

          {/* Portrait Image with Lifelike Subtle Breathing and Scanline */}
          <div className="relative flex-1 w-full overflow-hidden flex items-center justify-center bg-black">
            <motion.img
              src={profilePhoto}
              alt="Siya P P"
              animate={{
                scale: [1, 1.025, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-full h-full object-cover object-top filter brightness-95 contrast-105"
            />

            {/* Scanline Sweep */}
            <motion.div
              animate={{ y: [-150, 150] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent pointer-events-none"
            />

            {/* Subtle Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 pointer-events-none" />
          </div>

          {/* Bottom Live Audio Equalizer Waveform */}
          <div className="w-full p-2.5 bg-black/80 border-t border-primary/30 flex items-center justify-between font-mono text-[11px] z-20">
            <span className="text-primary/80 text-[10px]">
              {isSpeaking ? "VOICE SYNTHESIS ACTIVE" : "ONLINE // SIYA P P"}
            </span>
            <div className="flex items-end gap-1 h-3.5">
              {[0.4, 0.9, 0.5, 1, 0.7, 0.8, 0.3].map((heightMultiplier, idx) => (
                <motion.span
                  key={idx}
                  animate={{
                    height: isSpeaking ? ["20%", `${heightMultiplier * 100}%`, "20%"] : "25%",
                  }}
                  transition={{
                    duration: 0.35 + idx * 0.1,
                    repeat: isSpeaking ? Infinity : 0,
                    ease: "easeInOut",
                  }}
                  className="w-1 rounded-sm bg-primary"
                />
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
