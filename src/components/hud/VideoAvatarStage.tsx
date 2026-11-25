import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX, Radio } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

interface VideoAvatarStageProps {
  playlist: string[];
  fallbackVideo: string;
  isPlaying: boolean;
  isMuted: boolean;
  isDimmed: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onPartChange: (partIndex: number) => void;
  onTimeUpdate: (partIndex: number, currentTime: number) => void;
  onPlayStateChange: (playing: boolean) => void;
}

export const VideoAvatarStage = ({
  playlist,
  fallbackVideo,
  isPlaying,
  isMuted,
  isDimmed,
  onTogglePlay,
  onToggleMute,
  onPartChange,
  onTimeUpdate,
  onPlayStateChange,
}: VideoAvatarStageProps) => {
  const slotRefs = [useRef<HTMLVideoElement>(null), useRef<HTMLVideoElement>(null)];
  const preloadTimerRef = useRef<number | null>(null);

  const [useFallback, setUseFallback] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const [slotParts, setSlotParts] = useState<[number, number]>([0, 1 % playlist.length]);

  const activePart = slotParts[activeSlot];

  // Clean up any pending preload timer on unmount
  useEffect(() => {
    return () => {
      if (preloadTimerRef.current !== null) {
        window.clearTimeout(preloadTimerRef.current);
      }
    };
  }, []);

  // Keep active slot's play/pause & mute state synced, and ensure inactive slot stays paused + muted
  useEffect(() => {
    if (hasVideoError) return;
    const activeVideo = slotRefs[useFallback ? 0 : activeSlot].current;
    const inactiveVideo = useFallback ? null : slotRefs[activeSlot === 0 ? 1 : 0].current;

    if (inactiveVideo) {
      inactiveVideo.muted = true;
      if (!inactiveVideo.paused) inactiveVideo.pause();
    }

    if (activeVideo) {
      activeVideo.muted = isMuted;
      if (isPlaying && activeVideo.paused) {
        if (!useFallback && activePart === playlist.length - 1 && activeVideo.ended) {
          setActiveSlot(0);
          setSlotParts([0, 1 % playlist.length]);
          onPartChange(0);
          return;
        }
        activeVideo.play().catch((err) => {
          if (err?.name === "NotAllowedError") {
            onPlayStateChange(false);
          }
        });
      } else if (!isPlaying && !activeVideo.paused) {
        activeVideo.pause();
      }
    }
  }, [activeSlot, activePart, isPlaying, isMuted, hasVideoError, useFallback, playlist.length, onPartChange, onPlayStateChange]);

  const handleEnded = (slot: 0 | 1) => {
    if (slot !== activeSlot || useFallback) return;

    // Stop after the final video instead of looping back to part 0
    if (slotParts[activeSlot] >= playlist.length - 1) {
      onPlayStateChange(false);
      return;
    }

    const nextSlot: 0 | 1 = activeSlot === 0 ? 1 : 0;
    const nextPart = slotParts[nextSlot];
    const upcomingPart = nextPart + 1;

    const nextVideo = slotRefs[nextSlot].current;
    if (nextVideo) {
      nextVideo.currentTime = 0;
      nextVideo.muted = isMuted;
      if (isPlaying) {
        nextVideo.play().catch((err) => {
          if (err?.name === "NotAllowedError") {
            onPlayStateChange(false);
          }
        });
      }
    }

    setActiveSlot(nextSlot);
    onPartChange(nextPart);

    // Preload the next-after-next video into the now-inactive slot after crossfade settles
    if (upcomingPart < playlist.length) {
      if (preloadTimerRef.current !== null) {
        window.clearTimeout(preloadTimerRef.current);
      }
      preloadTimerRef.current = window.setTimeout(() => {
        preloadTimerRef.current = null;
        setSlotParts((prev) => {
          const updated: [number, number] = [...prev] as [number, number];
          updated[slot] = upcomingPart;
          return updated;
        });
      }, 450);
    }
  };

  const handleError = (slot: 0 | 1) => {
    if (slot !== activeSlot) return;
    if (!useFallback) {
      setUseFallback(true);
    } else {
      setHasVideoError(true);
    }
  };

  const baseFilterClass = isDimmed
    ? "opacity-35 scale-[1.02] blur-[2px]"
    : "opacity-100 scale-100";

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#06080a] select-none">
      {/* Double-buffered video slots for seamless crossfade transitions */}
      {!hasVideoError ? (
        useFallback ? (
          <video
            ref={slotRefs[0]}
            src={fallbackVideo}
            muted={isMuted}
            playsInline
            poster={profilePhoto}
            onTimeUpdate={(e) => onTimeUpdate(0, e.currentTarget.currentTime)}
            onEnded={() => onPlayStateChange(false)}
            onError={() => setHasVideoError(true)}
            className={`w-full h-full object-cover object-center transition-all duration-500 ${baseFilterClass}`}
          />
        ) : (
          ([0, 1] as const).map((slot) => {
            const isSlotActive = slot === activeSlot;
            const partIdx = slotParts[slot];
            return (
              <video
                key={slot}
                ref={slotRefs[slot]}
                src={playlist[partIdx]}
                preload="auto"
                muted={isSlotActive ? isMuted : true}
                playsInline
                poster={profilePhoto}
                onTimeUpdate={(e) => {
                  if (isSlotActive) {
                    onTimeUpdate(activePart, e.currentTarget.currentTime);
                  }
                }}
                onEnded={() => handleEnded(slot)}
                onError={() => handleError(slot)}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-500 ease-in-out ${
                  isSlotActive
                    ? `${baseFilterClass} z-[1]`
                    : "opacity-0 pointer-events-none z-0"
                }`}
              />
            );
          })
        )
      ) : (
        <img
          src={profilePhoto}
          alt="Siya P P — Cybersecurity Researcher"
          className={`w-full h-full object-cover object-center transition-all duration-500 ${
            isDimmed ? "opacity-35 scale-[1.02] blur-[2px]" : "opacity-95 scale-100"
          }`}
        />
      )}

      {/* Subtle obsidian edge vignette for crisp HUD contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_center,transparent_38%,rgba(6,8,10,0.78)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-44 bg-gradient-to-t from-[#06080a] via-[#06080a]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-28 bg-gradient-to-b from-[#06080a]/80 to-transparent"
      />

      {/* Top HUD Bar: LIVE / PLAYING indicator & subtle video controls */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 px-3.5 py-2 rounded-full bg-zinc-950/70 backdrop-blur-md border border-white/10 shadow-lg">
          <span className="relative flex h-2.5 w-2.5">
            {isPlaying && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            )}
            <span
              className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                isPlaying ? "bg-emerald-400 shadow-[0_0_8px_#10b981]" : "bg-zinc-400"
              }`}
            />
          </span>
          <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-white/90 font-semibold flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-emerald-400" />
            {isPlaying ? "AI AVATAR" : "PAUSED"}
          </span>
          <span className="hidden sm:inline-block h-3 w-px bg-white/15" />
          <span className="hidden sm:inline-block font-mono text-[11px] text-zinc-400">
            SIYA P P · SEC_ENG
          </span>
        </div>

        {/* Subtle Unmute / Play-Pause Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute avatar video" : "Mute avatar video"}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-zinc-950/70 hover:bg-zinc-900/85 backdrop-blur-md border border-white/10 hover:border-emerald-400/40 text-xs font-mono text-white/90 transition-all cursor-pointer"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-zinc-300" />
                <span className="hidden sm:inline">Unmute</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline text-emerald-300">Sound On</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? "Pause avatar video" : "Play avatar video"}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-zinc-950/70 hover:bg-zinc-900/85 backdrop-blur-md border border-white/10 hover:border-emerald-400/40 text-xs font-mono text-white/90 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-zinc-200" />
                <span className="hidden sm:inline">Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline text-emerald-300">Play</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
