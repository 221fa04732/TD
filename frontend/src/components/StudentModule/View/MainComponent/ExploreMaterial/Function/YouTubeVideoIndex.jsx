import React, { useMemo } from "react";
import { parseYouTubeVideoIndex } from "./youtubeEmbedUtils";

/**
 * Clickable list of timestamps parsed from the video description (video indexing).
 */
export default function YouTubeVideoIndex({ description, onSeek, className = "" }) {
  const items = useMemo(() => parseYouTubeVideoIndex(description), [description]);

  if (!items.length) return null;

  return (
    <div
      className={`mt-2 rounded-md border border-slate-200/90 bg-slate-50/80 px-2 py-2 ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
        Video index
      </div>
      <ul className="m-0 max-h-36 list-none space-y-1 overflow-y-auto p-0 text-left">
        {items.map((item, i) => (
          <li key={`${item.seconds}-${i}`}>
            <button
              type="button"
              className="flex w-full items-start gap-2 rounded px-1.5 py-1 text-left text-xs text-slate-700 transition hover:bg-white hover:text-slate-900"
              onClick={(e) => {
                e.stopPropagation();
                onSeek(item.seconds);
              }}
            >
              <span className="shrink-0 tabular-nums font-medium text-amber-700">
                {item.timeLabel}
              </span>
              <span className="min-w-0 leading-snug">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
