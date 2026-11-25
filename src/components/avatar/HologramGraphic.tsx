import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";
import { useAvatarGuide } from "@/contexts/AvatarContext";

interface HologramGraphicProps {
  size?: "hero" | "docked";
  className?: string;
}

export const HologramGraphic: React.FC<HologramGraphicProps> = ({
  size = "hero",
  className = "",
}) => {
  const { theme } = useTheme();
  const { isSpeaking, activeMood } = useAvatarGuide();
  const isDark = theme === "dark";
  const containerRef = useRef<HTMLDivElement>(null);

  // 3D Parallax Tilt for Hero Mode
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 180 };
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

  // Docked mini rendering
  if (size === "docked") {
    return (
      <div className={`relative w-14 h-14 select-none ${className}`}>
        {/* Pulsing Outer Glow Aura */}
        <motion.div
          animate={{
            scale: isSpeaking ? [1, 1.25, 1] : [1, 1.1, 1],
            opacity: isDark ? [0.4, 0.8, 0.4] : [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute -inset-1 rounded-full blur-md ${
            isDark
              ? "bg-gradient-to-r from-green-500/50 via-cyan-500/50 to-primary/50"
              : "bg-gradient-to-r from-indigo-500/40 via-purple-500/40 to-blue-500/40"
          }`}
        />

        {/* Mini Orb Sphere */}
        <div
          className={`relative w-full h-full rounded-full border-2 overflow-hidden flex items-center justify-center backdrop-blur-md shadow-lg ${
            isDark
              ? "bg-black/90 border-primary/60 shadow-[0_0_15px_rgba(0,255,65,0.4)]"
              : "bg-white/90 border-indigo-500/60 shadow-[0_0_15px_rgba(99,102,241,0.3)]"
          }`}
        >
          {/* Cyber Visor Icon & Eyes */}
          <svg viewBox="0 0 40 40" className="w-9 h-9">
            {/* Tech Face Contour */}
            <circle
              cx="20"
              cy="20"
              r="17"
              fill="none"
              stroke={isDark ? "rgba(0, 255, 65, 0.3)" : "rgba(99, 102, 241, 0.3)"}
              strokeWidth="1.5"
              strokeDasharray="4 2"
            />
            {/* Glowing Visor */}
            <rect
              x="10"
              y="14"
              width="20"
              height="8"
              rx="4"
              fill={isDark ? "rgba(0, 255, 65, 0.2)" : "rgba(99, 102, 241, 0.15)"}
              stroke={isDark ? "#00ff41" : "#6366f1"}
              strokeWidth="1.5"
            />
            {/* Visor Eyes (Blinking) */}
            <motion.ellipse
              cx="16"
              cy="18"
              rx="2"
              ry="1.5"
              fill={isDark ? "#00e5ff" : "#8b5cf6"}
              animate={{
                scaleY: [1, 1, 0.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                times: [0, 0.9, 0.95, 1],
              }}
            />
            <motion.ellipse
              cx="24"
              cy="18"
              rx="2"
              ry="1.5"
              fill={isDark ? "#00e5ff" : "#8b5cf6"}
              animate={{
                scaleY: [1, 1, 0.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                times: [0, 0.9, 0.95, 1],
              }}
            />
            {/* Equalizer Waveform Mouth */}
            {isSpeaking ? (
              <motion.g
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                <line x1="14" y1="27" x2="14" y2="29" stroke={isDark ? "#00ff41" : "#6366f1"} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="17" y1="26" x2="17" y2="30" stroke={isDark ? "#00ff41" : "#6366f1"} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="20" y1="25" x2="20" y2="31" stroke={isDark ? "#00ff41" : "#6366f1"} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="23" y1="26" x2="23" y2="30" stroke={isDark ? "#00ff41" : "#6366f1"} strokeWidth="1.5" strokeLinecap="round" />
                <line x1="26" y1="27" x2="26" y2="29" stroke={isDark ? "#00ff41" : "#6366f1"} strokeWidth="1.5" strokeLinecap="round" />
              </motion.g>
            ) : (
              <path
                d="M 15 28 Q 20 31 25 28"
                fill="none"
                stroke={isDark ? "#00ff41" : "#6366f1"}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )}
          </svg>
        </div>
      </div>
    );
  }

  // Hero Full Holographic Graphic
  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 select-none perspective-1000 ${className}`}
      style={{ perspective: 1200 }}
    >
      {/* 3D Tilting Hologram Frame */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Background Ambient Glow */}
        <motion.div
          animate={{
            scale: isSpeaking ? [1, 1.08, 1] : [1, 1.04, 1],
            opacity: isDark ? [0.25, 0.45, 0.25] : [0.2, 0.35, 0.2],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute inset-4 rounded-3xl blur-2xl ${
            isDark
              ? "bg-gradient-to-tr from-green-500/30 via-cyan-500/30 to-purple-500/20"
              : "bg-gradient-to-tr from-indigo-500/30 via-purple-500/30 to-cyan-400/20"
          }`}
        />

        {/* Outer Rotating Concentric Holographic Rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <svg viewBox="0 0 360 360" className="w-full h-full opacity-60">
            {/* Outer segmented ring */}
            <circle
              cx="180"
              cy="180"
              r="170"
              fill="none"
              stroke={isDark ? "#00ff41" : "#6366f1"}
              strokeWidth="1.5"
              strokeDasharray="25 15 5 15 50 20"
            />
            {/* Coordinate ticks */}
            <circle
              cx="180"
              cy="180"
              r="156"
              fill="none"
              stroke={isDark ? "#00e5ff" : "#8b5cf6"}
              strokeWidth="1"
              strokeDasharray="4 18"
            />
          </svg>
        </motion.div>

        {/* Counter-Rotating Inner Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute inset-6 flex items-center justify-center pointer-events-none"
        >
          <svg viewBox="0 0 320 320" className="w-full h-full opacity-50">
            <circle
              cx="160"
              cy="160"
              r="140"
              fill="none"
              stroke={isDark ? "#00e5ff" : "#38bdf8"}
              strokeWidth="1.2"
              strokeDasharray="60 30 10 30"
            />
            <circle
              cx="160"
              cy="160"
              r="128"
              fill="none"
              stroke={isDark ? "#00ff41" : "#a855f7"}
              strokeWidth="1"
              strokeDasharray="3 9"
            />
          </svg>
        </motion.div>

        {/* Central Glassmorphic Hologram Card */}
        <motion.div
          className={`relative z-10 w-64 h-64 sm:w-72 sm:h-72 rounded-3xl border-2 backdrop-blur-xl p-6 flex flex-col items-center justify-between overflow-hidden shadow-2xl transition-colors duration-500 ${
            isDark
              ? "bg-black/75 border-primary/50 shadow-[0_0_40px_rgba(0,255,65,0.25)]"
              : "bg-white/70 border-indigo-300/60 shadow-[0_20px_50px_rgba(99,102,241,0.2)]"
          }`}
          style={{ transform: "translateZ(40px)" }}
        >
          {/* Top Status Header */}
          <div className="w-full flex items-center justify-between text-[11px] font-mono tracking-wider opacity-85">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    isDark ? "bg-green-400" : "bg-indigo-500"
                  }`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    isDark ? "bg-green-500" : "bg-indigo-600"
                  }`}
                />
              </span>
              <span className={isDark ? "text-primary" : "text-indigo-900 font-semibold"}>
                AI TWIN ONLINE
              </span>
            </div>
            <div className={`px-2 py-0.5 rounded-full text-[10px] border ${
              isDark
                ? "border-primary/30 text-primary/80 bg-primary/10"
                : "border-indigo-200 text-indigo-700 bg-indigo-50"
            }`}>
              SYSTEMS // CYBER // AI
            </div>
          </div>

          {/* Holographic Digital Twin Portrait Graphic */}
          <div className="relative my-auto flex flex-col items-center justify-center">
            {/* Sweeping Scanline Effect */}
            <motion.div
              animate={{ y: [-60, 60] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              className={`absolute w-36 h-[2px] opacity-75 blur-[1px] pointer-events-none ${
                isDark
                  ? "bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                  : "bg-gradient-to-r from-transparent via-indigo-400 to-transparent"
              }`}
            />

            {/* Stylized Cyber Avatar SVG */}
            <svg viewBox="0 0 160 160" className="w-36 h-36 sm:w-40 sm:h-40">
              <defs>
                <linearGradient id="cyberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={isDark ? "#00ff41" : "#6366f1"} />
                  <stop offset="50%" stopColor={isDark ? "#00e5ff" : "#8b5cf6"} />
                  <stop offset="100%" stopColor={isDark ? "#a855f7" : "#ec4899"} />
                </linearGradient>
                <linearGradient id="visorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={isDark ? "#00e5ff" : "#38bdf8"} stopOpacity="0.8" />
                  <stop offset="100%" stopColor={isDark ? "#00ff41" : "#6366f1"} stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* Holographic Silhouette Outline */}
              <circle
                cx="80"
                cy="70"
                r="46"
                fill={isDark ? "rgba(0, 255, 65, 0.05)" : "rgba(99, 102, 241, 0.06)"}
                stroke="url(#cyberGrad)"
                strokeWidth="2"
              />

              {/* Head Silhouette Contour */}
              <path
                d="M 50 85 C 45 60 52 40 80 40 C 108 40 115 60 110 85 C 106 102 96 112 80 112 C 64 112 54 102 50 85 Z"
                fill={isDark ? "#02120a" : "#f8fafc"}
                stroke={isDark ? "#00ff41" : "#6366f1"}
                strokeWidth="2.5"
              />

              {/* Futuristic Cyber Visor with Glow */}
              <rect
                x="56"
                y="64"
                width="48"
                height="22"
                rx="11"
                fill="url(#visorGrad)"
                stroke={isDark ? "#00ff41" : "#4f46e5"}
                strokeWidth="1.5"
              />

              {/* Visor Glint Reflection */}
              <path
                d="M 62 67 L 98 67"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.7"
              />

              {/* Expressive Visor Eyes with Dynamic Blink */}
              <motion.ellipse
                cx="71"
                cy="75"
                rx="4.5"
                ry="3"
                fill="white"
                animate={{
                  scaleY: [1, 1, 0.1, 1],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  times: [0, 0.9, 0.95, 1],
                }}
              />
              <motion.ellipse
                cx="89"
                cy="75"
                rx="4.5"
                ry="3"
                fill="white"
                animate={{
                  scaleY: [1, 1, 0.1, 1],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  times: [0, 0.9, 0.95, 1],
                }}
              />

              {/* Dynamic Equalizer Mouth Waveform (Speaks when isSpeaking) */}
              {isSpeaking ? (
                <motion.g
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 0.3, repeat: Infinity }}
                >
                  <line x1="68" y1="96" x2="68" y2="102" stroke={isDark ? "#00ff41" : "#6366f1"} strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="74" y1="94" x2="74" y2="104" stroke={isDark ? "#00e5ff" : "#8b5cf6"} strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="80" y1="92" x2="80" y2="106" stroke={isDark ? "#00ff41" : "#6366f1"} strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="86" y1="94" x2="86" y2="104" stroke={isDark ? "#00e5ff" : "#8b5cf6"} strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="92" y1="96" x2="92" y2="102" stroke={isDark ? "#00ff41" : "#6366f1"} strokeWidth="2.5" strokeLinecap="round" />
                </motion.g>
              ) : (
                <path
                  d="M 72 98 Q 80 104 88 98"
                  fill="none"
                  stroke={isDark ? "#00ff41" : "#6366f1"}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}

              {/* Cyber Shoulders and Data Streams */}
              <path
                d="M 35 145 C 50 125 70 120 80 120 C 90 120 110 125 125 145"
                fill="none"
                stroke={isDark ? "#00ff41" : "#6366f1"}
                strokeWidth="2"
                strokeDasharray="6 3"
              />
            </svg>
          </div>

          {/* Equalizer Visualizer Footer */}
          <div className="w-full flex items-center justify-between pt-2 border-t border-border/40 font-mono text-[11px]">
            <span className={isDark ? "text-cyan-400" : "text-indigo-600 font-semibold"}>
              {isSpeaking ? "SYNTHESIZING..." : "STANDBY // READY"}
            </span>
            <div className="flex items-end gap-1 h-3.5">
              {[0.4, 0.8, 0.5, 1, 0.6, 0.9, 0.3].map((heightMultiplier, idx) => (
                <motion.span
                  key={idx}
                  animate={{
                    height: isSpeaking ? ["20%", `${heightMultiplier * 100}%`, "20%"] : "25%",
                  }}
                  transition={{
                    duration: 0.4 + idx * 0.1,
                    repeat: isSpeaking ? Infinity : 0,
                    ease: "easeInOut",
                  }}
                  className={`w-1 rounded-sm ${
                    isDark ? "bg-primary" : "bg-indigo-600"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
