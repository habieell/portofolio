"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/lib/content";
import Magnetic from "./Magnetic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M7 17L17 7M17 7H8M17 7v9"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Contact() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-big .word-inner", {
        yPercent: 115,
        duration: 1,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
      gsap.from(".contact-fade", {
        y: 26,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 65%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const big = ["Let's", "build", "something."];

  return (
    <section
      id="contact"
      ref={root}
      className="relative scroll-mt-24 overflow-hidden py-32 md:py-44"
    >
      <div
        className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[60vh] w-[70vw] -translate-x-1/2 rounded-full opacity-60 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(214,169,92,0.22), transparent 70%)",
        }}
      />

      <div className="shell relative z-10 text-center">
        <span className="eyebrow contact-fade mb-8 justify-center">
          <span className="h-px w-8 bg-gold" />
          Contact
          <span className="h-px w-8 bg-gold" />
        </span>

        <h2 className="contact-big mx-auto max-w-4xl font-display text-5xl font-bold leading-[0.98] tracking-tightest text-ink sm:text-6xl md:text-8xl">
          {big.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <span
                className={`word-inner inline-block ${
                  i === big.length - 1 ? "text-gold-gradient" : ""
                }`}
              >
                {w}&nbsp;
              </span>
            </span>
          ))}
        </h2>

        <p className="contact-fade mx-auto mt-8 max-w-md text-lg leading-relaxed text-ink-muted">
          Got a project, a job, or just wanna talk shop? Hit me up — I check my
          inbox way more than I should.
        </p>

        <div className="contact-fade mt-12 flex justify-center">
          <Magnetic strength={0.25}>
            <a
              href={`mailto:${profile.email}`}
              data-cursor="hover"
              className="btn-gold group !px-9 !py-4 text-base"
            >
              {profile.email}
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                <Arrow />
              </span>
            </a>
          </Magnetic>
        </div>

        <div className="contact-fade mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-ink-muted">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-gold"
          >
            {profile.githubHandle}
          </a>
          <span className="hidden h-1 w-1 rounded-full bg-ink-faint sm:block" />
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-gold"
          >
            {profile.linkedinHandle}
          </a>
          <span className="hidden h-1 w-1 rounded-full bg-ink-faint sm:block" />
          <a
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            className="link-underline transition-colors hover:text-gold"
          >
            {profile.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
