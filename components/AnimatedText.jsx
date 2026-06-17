"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Splits text into words and reveals them with a masked, staggered
 * upward slide as the element scrolls into view.
 */
export default function AnimatedText({
  text,
  as = "h2",
  className = "",
  wordClassName = "",
  delay = 0,
  stagger = 0.06,
}) {
  const ref = useRef(null);
  const Tag = as;
  const words = text.split(" ");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const inners = el.querySelectorAll(".word-inner");
      gsap.set(inners, { yPercent: 115 });
      gsap.to(inners, {
        yPercent: 0,
        duration: 1,
        delay,
        ease: "power4.out",
        stagger,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [delay, stagger]);

  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.04em" }}
        >
          <span className={`word-inner inline-block ${wordClassName}`}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
