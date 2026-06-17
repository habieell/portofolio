"use client";

import { experience, education } from "@/lib/content";
import AnimatedText from "./AnimatedText";
import Reveal from "./Reveal";

function TimelineItem({ item, last }) {
  return (
    <div className="relative pl-10">
      {/* line + node */}
      <span className="absolute left-[6px] top-2 h-2.5 w-2.5 rounded-full bg-gold ring-4 ring-gold/15" />
      {!last && (
        <span className="absolute left-[11px] top-5 h-[calc(100%+1.5rem)] w-px bg-line" />
      )}

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-xl font-semibold text-ink">
          {item.role}
        </h3>
        <span className="text-xs uppercase tracking-[0.18em] text-ink-faint">
          {item.period}
        </span>
      </div>
      <div className="mt-1 flex items-center gap-3">
        <p className="text-sm text-gold">{item.company}</p>
        <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-ink-faint">
          {item.type}
        </span>
      </div>
      <ul className="mt-4 space-y-2">
        {item.points.map((pt) => (
          <li
            key={pt}
            className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
          >
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-faint" />
            {pt}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 border-t border-line py-28 md:py-36"
    >
      <div className="shell">
        <div className="mb-14 flex items-center gap-4">
          <span className="eyebrow">
            <span className="h-px w-8 bg-gold" />
            Experience & Education
          </span>
          <span className="ml-auto font-display text-xs text-ink-faint">
            (03)
          </span>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          {/* experience */}
          <div>
            <AnimatedText
              as="h2"
              text="Where I've worked"
              className="mb-12 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl"
            />
            <Reveal stagger={0.16} y={34} className="space-y-12">
              {experience.map((item, i) => (
                <TimelineItem
                  key={item.role + item.period}
                  item={item}
                  last={i === experience.length - 1}
                />
              ))}
            </Reveal>
          </div>

          {/* education */}
          <div>
            <AnimatedText
              as="h2"
              text="Education"
              className="mb-12 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl"
            />
            <Reveal stagger={0.16} y={34} className="space-y-5">
              {education.map((e) => (
                <div
                  key={e.school}
                  className="glass rounded-2xl p-6 transition-colors hover:border-gold/30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {e.school}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm text-gold">{e.degree}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-ink-faint">
                    {e.period}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {e.detail}
                  </p>
                </div>
              ))}

              <div className="glass rounded-2xl p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-ink-faint">
                  Academic standing
                </p>
                <div className="mt-3 flex items-end gap-6">
                  <div>
                    <p className="font-display text-3xl font-bold text-gold-gradient">
                      4.00
                    </p>
                    <p className="text-xs text-ink-muted">Semester GPA</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold text-ink">
                      3.50
                    </p>
                    <p className="text-xs text-ink-muted">Cumulative GPA</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
