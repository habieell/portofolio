"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/lib/content";
import Magnetic from "./Magnetic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ArrowDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 5v14M5 12l7 7 7-7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Hero() {
  const root = useRef(null);
  const glowRef = useRef(null);
  const portraitRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
        delay: 0.15,
      });

      tl.from(".hero-eyebrow > *", {
        yPercent: 120,
        duration: 0.9,
        stagger: 0.08,
      })
        .from(
          ".hero-name .word-inner",
          { yPercent: 115, duration: 1.1, stagger: 0.09 },
          "-=0.55"
        )
        .from(
          ".hero-fade",
          { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.12 },
          "-=0.7"
        )
        .from(
          ".hero-cue",
          { autoAlpha: 0, y: 14, duration: 0.8 },
          "-=0.4"
        );

      // parallax glow on scroll
      gsap.to(glowRef.current, {
        yPercent: 35,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // portrait: gentle entrance + parallax
      gsap.from(portraitRef.current, {
        autoAlpha: 0,
        scale: 1.08,
        duration: 1.6,
        ease: "power3.out",
        delay: 0.25,
      });
      gsap.to(portraitRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // gentle continuous float
      gsap.to(".hero-orb", {
        y: -18,
        duration: 3.4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const nameWords = profile.name.split(" ");

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-20"
    >
      {/* background */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-[-12%] h-[60vh] w-[80vw] -translate-x-1/2 rounded-full opacity-70 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(214,169,92,0.30), rgba(184,136,74,0.08) 45%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(231,201,138,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(231,201,138,0.4) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(circle at 50% 35%, black, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 35%, black, transparent 72%)",
        }}
      />

      {/* portrait — fills from /public/me.png, gold duotone, faded into bg */}
      <div
        ref={portraitRef}
        className="hero-portrait pointer-events-none absolute right-0 top-0 z-0 hidden h-full w-[48%] opacity-90 lg:block"
        style={{ backgroundImage: `url(${profile.portrait})` }}
        aria-hidden="true"
      />

      <div className="shell relative z-10">
        {/* eyebrow row */}
        <div className="hero-eyebrow mb-8 flex flex-wrap items-center justify-between gap-4">
          <span className="eyebrow overflow-hidden">
            <span className="hero-orb inline-block h-1.5 w-1.5 rounded-full bg-gold" />
            {profile.role}
          </span>
          <span className="overflow-hidden text-xs uppercase tracking-[0.28em] text-ink-faint">
            Portfolio — &rsquo;26
          </span>
        </div>

        {/* giant name */}
        <h1 className="hero-name font-display font-bold uppercase leading-[0.92] tracking-tightest text-ink">
          {nameWords.map((w, i) => (
            <span key={i} className="block overflow-hidden">
              <span
                className={`word-inner inline-block ${
                  i === nameWords.length - 1 ? "text-gold-gradient" : ""
                }`}
                style={{ fontSize: "clamp(2.6rem, 11.5vw, 11rem)" }}
              >
                {w}
              </span>
            </span>
          ))}
        </h1>

        {/* bottom row */}
        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <p className="hero-fade max-w-xl text-lg leading-relaxed text-ink-muted">
            Full-stack developer from{" "}
            <span className="text-ink">{profile.location}</span>. I build the
            front-end, the back-end, and the awkward stuff in between — then make
            sure it actually{" "}
            <span className="font-serif italic text-gold">ships</span>.
          </p>

          <div className="hero-fade flex flex-col items-start gap-6 md:items-end">
            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <Magnetic strength={0.3}>
                <a href="#work" className="btn-gold" data-cursor="hover">
                  View selected work
                </a>
              </Magnetic>
              <Magnetic strength={0.3}>
                <a
                  href="/HabieellCV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                  data-cursor="hover"
                >
                  Download CV
                </a>
              </Magnetic>
            </div>
            <div className="flex items-center gap-6 text-sm text-ink-muted">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline transition-colors hover:text-gold"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline transition-colors hover:text-gold"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="link-underline transition-colors hover:text-gold"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        {/* scroll cue */}
        <div className="hero-cue mt-16 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-ink-faint">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-gold">
            <ArrowDown />
          </span>
          Scroll to explore
        </div>
      </div>
    </section>
  );
}
