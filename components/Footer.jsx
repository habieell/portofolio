"use client";

import { profile } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  const toTop = (e) => {
    e.preventDefault();
    if (window.__lenis) window.__lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line py-10">
      <div className="shell flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gold text-bg font-display text-xs font-bold">
            H
          </span>
          <p className="text-sm text-ink-muted">
            © {year} {profile.name}. Built with Next.js, GSAP & Lenis.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm text-ink-muted">
          <a
            href="#top"
            onClick={toTop}
            className="link-underline transition-colors hover:text-gold"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
