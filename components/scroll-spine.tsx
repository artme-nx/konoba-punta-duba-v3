"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Wraps the content sections below the hub and draws the "compass needle"
 * spine running through all of them — a continuation of the hub's spokes,
 * filling in as the visitor scrolls down through each section-node. */
export function ScrollSpine({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.set(fillRef.current, { scaleY: 0, transformOrigin: "top center" });
        gsap.to(fillRef.current, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top center",
            end: "bottom bottom",
            scrub: true,
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-spine-section]").forEach((section) => {
          gsap.from(section.querySelectorAll("[data-reveal]"), {
            autoAlpha: 0,
            y: 28,
            duration: 0.8,
            ease: "expo.out",
            stagger: 0.06,
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          });
        });
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <main ref={rootRef} className="relative">
      <div
        aria-hidden
        className="absolute top-0 bottom-0 left-6 w-px bg-border md:left-1/2"
      />
      <div
        ref={fillRef}
        aria-hidden
        className="absolute top-0 bottom-0 left-6 w-px bg-terracotta md:left-1/2"
      />
      {children}
    </main>
  );
}
