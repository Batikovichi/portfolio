"use client";

import { useRef, useState } from "react";

/** Vertical clip. Only the cover loads with the page; the clip starts on a tap, with sound. */
export function BotVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  return (
    <div className="bot-video">
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={720}
        height={1280}
        preload="none"
        playsInline
        controls={on}
        aria-label={label}
        onPlay={() => setOn(true)}
        onEnded={(e) => {
          if (document.fullscreenElement) return;
          setOn(false);
          e.currentTarget.load();
        }}
      />
      {!on && (
        <button
          type="button"
          onClick={() => {
            const v = ref.current;
            if (!v) return;
            v.muted = false;
            setOn(true);
            v.play().catch(() => setOn(false));
            v.focus({ preventScroll: true });
          }}
        >
          <span>
            <svg viewBox="0 0 16 18" aria-hidden="true">
              <path d="M0 0v18L16 9z" fill="currentColor" />
            </svg>
            {label}
          </span>
        </button>
      )}
    </div>
  );
}
