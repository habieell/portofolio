"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Generic scroll reveal. Animates the wrapper (or its direct children when
 * `stagger` is set) from a faded, offset state into place.
 */
export default function Reveal({
  children,
  className = "",
  y = 36,
  delay = 0,
  duration = 0.9,
  stagger = 0,
  start = "top 86%",
  as = "div",
}) {
  const ref = useRef(null);
  const Tag = as;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const targets = stagger ? el.children : el;
      gsap.from(targets, {
        y,
        autoAlpha: 0,
        duration,
        delay,
        ease: "power3.out",
        stagger,
        scrollTrigger: {
          trigger: el,
          start,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [y, delay, duration, stagger, start]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
