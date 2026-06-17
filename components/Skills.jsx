"use client";

import { skills } from "@/lib/content";
import AnimatedText from "./AnimatedText";
import Reveal from "./Reveal";

export default function Skills() {
  const groups = Object.entries(skills);

  return (
    <section className="relative scroll-mt-24 py-28 md:py-36">
      <div className="shell">
        <div className="mb-14 flex items-center gap-4">
          <span className="eyebrow">
            <span className="h-px w-8 bg-gold" />
            Stack
          </span>
          <span className="ml-auto font-display text-xs text-ink-faint">
            (02)
          </span>
        </div>

        <AnimatedText
          as="h2"
          text="The tools I actually reach for"
          className="mb-16 max-w-3xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl"
        />

        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {groups.map(([category, items], i) => (
            <Reveal
              key={category}
              y={30}
              delay={i * 0.1}
              className="bg-bg p-8 md:p-9"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {category}
                </h3>
                <span className="font-display text-sm text-gold">
                  0{i + 1}
                </span>
              </div>
              <div className="my-6 hairline" />
              <div className="flex flex-wrap gap-2.5">
                {items.map((s) => (
                  <span
                    key={s}
                    data-cursor="hover"
                    className="rounded-lg border border-line bg-bg-soft px-3 py-2 text-sm text-ink-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:text-gold"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
