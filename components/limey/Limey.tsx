"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import limeyImg from "@/public/ourlime/brand/limey.webp";

/** A juicy lime slice drawn in SVG (no image request, scales crisply). */
export function LimeSlice({ size = 64, className = "", style }: { size?: number; className?: string; style?: React.CSSProperties }) {
  const segs = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} style={style} aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="48" fill="#047857" />
      <circle cx="50" cy="50" r="43" fill="#ecfdf5" />
      <circle cx="50" cy="50" r="39" fill="#a3e635" />
      {segs.map((a) => (
        <path
          key={a}
          d="M50 50 L50 15 A35 35 0 0 1 74.7 25.3 Z"
          fill="#d9f99d"
          opacity=".75"
          transform={`rotate(${a} 50 50) scale(.92) translate(4.3 4.3)`}
        />
      ))}
      <circle cx="50" cy="50" r="5" fill="#ecfdf5" />
    </svg>
  );
}

/** Decorative floating blobs and slices. Purely visual; pointer-events off. */
export function LimeyBackdrop({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const blob = tone === "dark" ? "bg-lime-light/25" : "bg-lime-light/20";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className={`limey-blob absolute -right-24 -top-24 h-80 w-80 ${blob} blur-2xl`} />
      <div className="limey-blob absolute -bottom-28 left-[8%] h-72 w-72 bg-lime-zest/20 blur-2xl" style={{ animationDelay: "-4s" }} />
      <LimeSlice size={74} className="limey-drift absolute left-[47%] bottom-[12%] opacity-90 max-lg:hidden" />
      <LimeSlice size={44} className="limey-drift absolute right-[8%] bottom-[18%] opacity-80" style={{ animationDelay: "-3s" }} />
      <LimeSlice size={30} className="limey-spin absolute left-[46%] top-[8%] opacity-70 max-sm:hidden" />
    </div>
  );
}

/** Limey, Ourlime's mascot. Tilts gently toward the pointer (skipped for reduced motion). */
export function LimeyMascot({ className = "", sizes = "220px" }: { className?: string; sizes?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
        const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
        el.style.transform = `translate(${dx * 14}px, ${dy * 10}px) rotate(${dx * 6}deg)`;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className={`transition-transform duration-500 ease-out ${className}`}>
      <div className="limey-bob">
        <Image src={limeyImg} alt="Limey, the Ourlime mascot" sizes={sizes} className="h-auto w-full drop-shadow-[0_18px_28px_rgba(4,120,87,.35)]" />
      </div>
    </div>
  );
}
