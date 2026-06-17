"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/content";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-"); // /projects/<slug>.png

function IntroPanel() {
  return (
    <div className="hp-panel flex w-full shrink-0 flex-col justify-center md:h-[70vh] md:w-[clamp(340px,36vw,500px)]">
      <span className="hp-intro-anim eyebrow mb-5">
        <span className="h-px w-8 bg-gold" />
        Selected work
      </span>
      <h2 className="hp-intro-anim font-display text-5xl font-bold leading-[0.95] tracking-tight text-ink sm:text-6xl">
        Stuff I&apos;ve <span className="text-gold-gradient">built</span>
      </h2>
      <p className="hp-intro-anim mt-6 max-w-sm leading-relaxed text-ink-muted">
        A few things I&apos;ve shipped — HR platforms, attendance systems, a
        franchise site, and an asset tracker nobody asked to be exciting.
      </p>
      <div className="hp-intro-anim mt-9 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-ink-faint">
        <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-gold">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="hidden md:inline">Scroll sideways</span>
        <span className="md:hidden">Keep scrolling</span>
      </div>
    </div>
  );
}

function Panel({ p }) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(p.image) && !imgError;
  return (
    <article className="hp-panel w-full shrink-0 md:h-[70vh] md:w-[clamp(440px,46vw,640px)]">
      <div className="glass flex h-full flex-col overflow-hidden rounded-3xl">
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
          <span className="ml-3 truncate text-xs text-ink-faint">
            {slug(p.title)}.app
          </span>
        </div>

        {/* visual */}
        <div className="relative min-h-[200px] flex-1 overflow-hidden">
          {showImage ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image}
                alt={`${p.title} — ${p.subtitle}`}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                onError={() => setImgError(true)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/5 to-bg/20" />
              <div className="relative flex h-full items-start justify-between p-6">
                <span className="font-display text-[3.4rem] font-bold leading-none text-white/85 [text-shadow:0_2px_18px_rgba(0,0,0,0.6)]">
                  {p.index}
                </span>
                <span className="rounded-full border border-gold/40 bg-bg/60 px-3 py-1 text-[11px] uppercase tracking-wider text-gold backdrop-blur">
                  {p.accent}
                </span>
              </div>
            </>
          ) : (
            <>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(120% 100% at 0% 0%, rgba(214,169,92,0.30), transparent 55%), radial-gradient(120% 120% at 100% 100%, rgba(184,136,74,0.22), transparent 50%)",
                }}
              />
              <div
                className="absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(231,201,138,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(231,201,138,0.6) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <div className="relative flex h-full flex-col justify-between p-7">
                <div className="flex items-start justify-between">
                  <span className="font-display text-[5.5rem] font-bold leading-none text-ink/10">
                    {p.index}
                  </span>
                  <span className="rounded-full border border-gold/30 bg-bg/40 px-3 py-1 text-[11px] uppercase tracking-wider text-gold backdrop-blur">
                    {p.accent}
                  </span>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-ink">
                    {p.title}
                  </p>
                  <p className="mt-1 text-sm text-gold">{p.subtitle}</p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* meta */}
        <div className="border-t border-line p-6">
          <div className="mb-3 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-ink-faint">
            <span>{p.year}</span>
            <span className="h-px w-6 bg-line" />
            <span>{p.role}</span>
          </div>
          <p className="line-clamp-3 text-sm leading-relaxed text-ink-muted">
            {p.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tools.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line px-2.5 py-1 text-[11px] text-ink-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    // Intro entrance — runs on all screen sizes, before the section pins.
    const introTl = gsap.from(section.querySelectorAll(".hp-intro-anim"), {
      y: 30,
      autoAlpha: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: { trigger: section, start: "top 70%" },
    });

    // Horizontal pinned scroll — desktop only.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const getAmount = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getAmount(),
        ease: "none",
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => "+=" + getAmount(),
        pin: true,
        scrub: 1,
        animation: tween,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      // Each project panel gives a subtle pop as it slides into view.
      // Scale only (no opacity) so content is never hidden if a trigger misfires.
      const panels = gsap.utils.toArray(".hp-panel");
      panels.forEach((panel, i) => {
        if (i === 0) return; // skip intro panel
        gsap.fromTo(
          panel,
          { scale: 0.92 },
          {
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 92%",
              end: "left 60%",
              scrub: true,
            },
          }
        );
      });
    });

    return () => {
      introTl.scrollTrigger && introTl.scrollTrigger.kill();
      introTl.kill();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative md:h-screen md:overflow-hidden"
    >
      <div className="flex md:h-full md:items-center">
        <div
          ref={trackRef}
          className="flex w-full flex-col gap-7 px-6 py-20 will-change-transform md:w-auto md:flex-row md:items-center md:gap-8 md:px-[6vw] md:py-0"
        >
          <IntroPanel />
          {projects.map((p) => (
            <Panel key={p.index} p={p} />
          ))}
        </div>
      </div>

      {/* horizontal progress bar (desktop) */}
      <div className="absolute bottom-8 left-[6vw] right-[6vw] hidden h-px bg-line md:block">
        <div
          ref={progressRef}
          className="h-full origin-left scale-x-0 bg-gradient-to-r from-gold-light to-gold"
        />
      </div>
    </section>
  );
}
