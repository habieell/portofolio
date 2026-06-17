"use client";

import { useEffect, useState } from "react";
import Magnetic from "./Magnetic";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      setScrolled(top > 40);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (top / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    if (window.__lenis) window.__lenis.scrollTo(target, { offset: -20 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="shell">
        <div
          className={`flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
            scrolled ? "glass shadow-[0_8px_40px_rgba(0,0,0,0.45)]" : ""
          }`}
        >
          <a
            href="#top"
            onClick={(e) => go(e, "#top")}
            className="group flex items-center gap-3"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gold text-bg font-display text-sm font-bold">
              H
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-ink sm:block">
              Habil<span className="text-gold">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className="link-underline text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <Magnetic strength={0.4}>
            <a
              href="#contact"
              onClick={(e) => go(e, "#contact")}
              className="btn-gold !px-6 !py-2.5 text-xs"
            >
              Let&apos;s talk
            </a>
          </Magnetic>
        </div>
      </div>

      {/* scroll progress */}
      <div className="shell mt-2">
        <div className="h-px w-full overflow-hidden bg-line">
          <div
            className="h-full bg-gradient-to-r from-gold-light to-gold transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </header>
  );
}
