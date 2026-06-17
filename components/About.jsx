"use client";

import { profile, stats } from "@/lib/content";
import AnimatedText from "./AnimatedText";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-28 md:py-36">
      <div className="shell">
        <div className="mb-14 flex items-center gap-4">
          <span className="eyebrow">
            <span className="h-px w-8 bg-gold" />
            About
          </span>
          <span className="ml-auto font-display text-xs text-ink-faint">
            (01)
          </span>
        </div>

        <div className="grid gap-14 md:grid-cols-[1.15fr_0.85fr] md:gap-20">
          <div>
            <AnimatedText
              as="h2"
              text="I build the whole thing, not just the pretty part."
              className="max-w-2xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl md:text-[2.9rem]"
            />
            <Reveal
              y={28}
              delay={0.1}
              className="mt-8 max-w-xl text-lg leading-relaxed text-ink-muted"
            >
              <p>{profile.summary}</p>
            </Reveal>

            <Reveal
              stagger={0.12}
              y={20}
              className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-muted"
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Front + back-end
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Design to code
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Security-aware
              </span>
            </Reveal>
          </div>

          {/* info card */}
          <Reveal y={40} delay={0.15}>
            <div className="glass rounded-3xl p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-ink-faint">
                    Currently
                  </p>
                  <p className="mt-1 font-display text-lg text-ink">
                    Full-Stack Developer
                  </p>
                </div>
                <span className="flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3 py-1.5 text-xs text-gold">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
                  </span>
                  Open to work
                </span>
              </div>

              <div className="my-6 hairline" />

              <dl className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-ink-faint">Location</dt>
                  <dd className="text-ink">{profile.location}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-ink-faint">Education</dt>
                  <dd className="text-ink">B.S. Computer Science · UMN</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-ink-faint">Cumulative GPA</dt>
                  <dd className="text-ink">3.50 / 4.00</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-ink-faint">Languages</dt>
                  <dd className="text-ink">Indonesian · English</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>

        {/* stats */}
        <Reveal
          stagger={0.12}
          y={30}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-bg p-7 md:p-8">
              <p className="font-display text-4xl font-bold text-gold-gradient md:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 text-sm leading-snug text-ink-muted">
                {s.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
