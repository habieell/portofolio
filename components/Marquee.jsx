"use client";

import { marqueeWords } from "@/lib/content";

const Star = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    className="mx-6 shrink-0 text-gold"
    fill="currentColor"
  >
    <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
  </svg>
);

export default function Marquee() {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <div className="relative border-y border-line py-6">
      <div className="flex w-max animate-marquee items-center whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display text-2xl font-medium text-ink/80 md:text-3xl">
              {w}
            </span>
            <Star />
          </span>
        ))}
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg to-transparent" />
    </div>
  );
}
