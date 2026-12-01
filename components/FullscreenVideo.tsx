"use client";

import { useRef } from "react";

type Props = { src: string; poster: string; label: string; className?: string };

/** Inline-only video: fullscreen, downloads and picture-in-picture disabled. */
export default function FullscreenVideo({ src, poster, label, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  return (
    <div className="relative">
      <video
        ref={ref}
        controls
        controlsList="nodownload nofullscreen noremoteplayback"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        playsInline
        preload="none"
        poster={poster}
        aria-label={label}
        className={className}
        onDoubleClick={(e) => e.preventDefault()}
      >
        <source src={src} type="video/mp4" />
      </video>

    </div>
  );
}
