import { ChevronLeft, ChevronRight } from "lucide-react";
import { SubtitleCue } from "@/data/portfolioHudData";

interface SubtitleOverlayProps {
  cue: SubtitleCue;
  cueIndex: number;
  totalCues: number;
  onPrevCue: () => void;
  onNextCue: () => void;
}

export const SubtitleOverlay = ({
  cue,
  cueIndex,
  totalCues,
  onPrevCue,
  onNextCue,
}: SubtitleOverlayProps) => {
  return (
    <div className="w-full max-w-3xl mx-auto pointer-events-auto">
      <div className="rounded-2xl bg-zinc-950/78 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65)] px-4 py-3 sm:px-5 sm:py-3.5 transition-all">
        <div className="flex items-center justify-end gap-2 mb-1">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onPrevCue}
              aria-label="Previous caption"
              className="p-1 rounded-md hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-[10px] text-zinc-400 px-1">
              {cueIndex + 1}/{totalCues}
            </span>
            <button
              type="button"
              onClick={onNextCue}
              aria-label="Next caption"
              className="p-1 rounded-md hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="text-sm sm:text-[15px] leading-relaxed text-white font-medium tracking-[0.01em]">
          {cue.text}
        </p>

        {/* Subtle progress bar */}
        <div className="mt-2.5 flex gap-1">
          {Array.from({ length: totalCues }).map((_, idx) => (
            <span
              key={idx}
              className={`h-0.5 flex-1 rounded-full transition-all duration-300 ${
                idx === cueIndex
                  ? "bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]"
                  : idx < cueIndex
                  ? "bg-emerald-400/40"
                  : "bg-white/15"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
