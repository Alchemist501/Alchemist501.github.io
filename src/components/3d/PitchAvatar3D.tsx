import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import profilePhoto from "@/assets/profile-photo.jpg";

interface PitchAvatar3DProps {
  size?: "hero" | "docked";
  className?: string;
  isSpeaking?: boolean;
}

export const PitchAvatar3D: React.FC<PitchAvatar3DProps> = ({
  size = "hero",
  className = "",
  isSpeaking = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // 3D Parallax Tilt for Hero Mode
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig);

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

  if (size === "docked") {
    return (
      <div className={`relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-[0_0_20px_rgba(0,255,65,0.4)] bg-black/90 ${className}`}>
        <motion.div
          animate={{ scale: isSpeaking ? [1, 1.15, 1] : 1 }}
          transition={{ duration: 1.5, repeat: isSpeaking ? Infinity : 0 }}
          className="w-full h-full relative"
        >
          <img
            src={profilePhoto}
            alt="3D Avatar"
            className="w-full h-full object-cover object-top filter brightness-105 contrast-105"
          />
          <div className="absolute inset-0 border border-primary/50 rounded-full animate-pulse" />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full max-w-md h-[400px] sm:h-[450px] lg:h-[480px] select-none perspective-1000 flex items-center justify-center ${className}`}
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Floor Stage Cyber Glow */}
        <div className="absolute -bottom-6 w-72 h-14 bg-gradient-to-t from-primary/30 via-cyan-500/20 to-transparent rounded-[100%] blur-xl pointer-events-none" />

        {/* Outer Rotating Cyber Holographic Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-60"
        >
          <svg viewBox="0 0 420 420" className="w-[340px] h-[340px] sm:w-[400px] sm:h-[400px]">
            <circle
              cx="210"
              cy="210"
              r="200"
              fill="none"
              stroke="#00ff41"
              strokeWidth="1.5"
              strokeDasharray="30 20 10 20 70 25"
            />
            <circle
              cx="210"
              cy="210"
              r="185"
              fill="none"
              stroke="#00e5ff"
              strokeWidth="1"
              strokeDasharray="6 16"
            />
          </svg>
        </motion.div>

        {/* Ambient Matrix Glow */}
        <motion.div
          animate={{
            scale: isSpeaking ? [1, 1.1, 1] : [1, 1.04, 1],
            opacity: [0.35, 0.65, 0.35],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-green-500/30 via-cyan-500/25 to-primary/20 blur-2xl"
        />

        {/* 3D Elevated Holographic Card */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 w-64 sm:w-72 md:w-80 h-[360px] sm:h-[390px] md:h-[410px] rounded-2xl border-2 border-primary/60 bg-black/90 backdrop-blur-2xl overflow-hidden shadow-[0_0_40px_rgba(0,255,65,0.3)] flex flex-col justify-between"
          style={{ transform: "translateZ(40px)" }}
        >
          {/* Top Status Header */}
          <div className="w-full p-3 bg-black/80 border-b border-primary/30 flex items-center justify-between text-[11px] font-mono tracking-wider z-20">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-primary font-bold">3D PRESENTER AVATAR</span>
            </div>
            <div className="text-[10px] text-cyan-400 border border-cyan-500/40 px-2 py-0.5 rounded-full bg-cyan-950/40">
              SIYA P P
            </div>
          </div>

          {/* Portrait Image with Lifelike Subtle Breathing and Scanline Sweep */}
          <div className="relative flex-1 w-full overflow-hidden flex items-center justify-center bg-black">
            <motion.img
              src={profilePhoto}
              alt="Siya P P"
              animate={{
                scale: isSpeaking ? [1.02, 1.05, 1.02] : [1, 1.03, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-full h-full object-cover object-top filter brightness-105 contrast-105"
            />

            {/* Glowing Laser Scanline Sweep */}
            <motion.div
              animate={{ y: [-180, 180] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent pointer-events-none"
            />

            {/* Cyber Corner Grid Overlays */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-primary/70 pointer-events-none" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-primary/70 pointer-events-none" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-primary/70 pointer-events-none" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-primary/70 pointer-events-none" />

            {/* Subtle Vignette Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 pointer-events-none" />
          </div>

          {/* Bottom Live Equalizer Waveform & Live Pitch Indicator */}
          <div className="w-full p-2.5 bg-black/85 border-t border-primary/30 flex items-center justify-between font-mono text-[11px] z-20">
            <span className="text-primary/90 text-[10px] tracking-wider font-semibold">
              {isSpeaking ? "PITCH NARRATION ACTIVE" : "INTERACTIVE 3D PRESENTER"}
            </span>
            <div className="flex items-end gap-1 h-3.5">
              {[0.4, 0.9, 0.5, 1, 0.7, 0.8, 0.3].map((multiplier, idx) => (
                <motion.span
                  key={idx}
                  animate={{
                    height: isSpeaking ? ["20%", `${multiplier * 100}%`, "20%"] : "25%",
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
