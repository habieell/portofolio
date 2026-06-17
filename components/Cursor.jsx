"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * Premium two-part cursor: a precise dot + a trailing ring that
 * expands when hovering interactive elements.
 */
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;

    const xDot = gsap.quickTo(dot, "x", { duration: 0.15, ease: "power3" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.15, ease: "power3" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

    const move = (e) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const grow = () =>
      gsap.to(ring, {
        scale: 1.8,
        borderColor: "rgba(214,169,92,0.9)",
        duration: 0.3,
        ease: "power3",
      });
    const shrink = () =>
      gsap.to(ring, {
        scale: 1,
        borderColor: "rgba(255,255,255,0.7)",
        duration: 0.3,
        ease: "power3",
      });

    window.addEventListener("mousemove", move);

    const targets = document.querySelectorAll(
      "a, button, [data-cursor='hover']"
    );
    targets.forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", grow);
        el.removeEventListener("mouseleave", shrink);
      });
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
