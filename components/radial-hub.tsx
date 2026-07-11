"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { scrollToTarget } from "@/components/smooth-scroll";
import { TickRing } from "@/components/tick-ring";
import { SITE, SPOKES } from "@/lib/content";

const CORE_RADIUS_EXPR = "calc(var(--hub-core-size) / 2)";
const ARM_LENGTH_EXPR = `calc((var(--hub-ring-size) - var(--hub-core-size)) / 2)`;

export function RadialHub() {
  const rootRef = useRef<HTMLElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.set("[data-spoke-line]", { scaleY: 0, transformOrigin: "bottom center" });
        gsap.set("[data-spoke-label]", { autoAlpha: 0 });
        gsap.set("[data-hub-core]", { autoAlpha: 0, scale: 0.7 });

        const tl = gsap.timeline({ delay: 0.15 });
        tl.to("[data-hub-core]", { autoAlpha: 1, scale: 1, duration: 0.9, ease: "expo.out" })
          .to(
            "[data-spoke-line]",
            { scaleY: 1, duration: 0.7, ease: "expo.out", stagger: 0.09 },
            "-=0.5"
          )
          .to(
            "[data-spoke-label]",
            { autoAlpha: 1, duration: 0.5, ease: "expo.out", stagger: 0.09 },
            "-=0.5"
          );

        // The ring drifts like a compass dial finding north — slow, ambient, never distracting.
        gsap.to(ringRef.current, { rotate: 360, duration: 140, repeat: -1, ease: "none" });
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="hub"
      className="relative flex min-h-svh w-full flex-col overflow-hidden bg-background text-foreground"
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-[image:var(--hub-glow)]" />

      <div className="flex items-center justify-between px-5 pt-6 text-label text-muted-foreground md:px-10 md:pt-8">
        <span>Otok Vir · Zadarska županija</span>
        <a
          href={SITE.phoneHref}
          className="transition-colors duration-(--duration-micro) hover:text-terracotta"
        >
          {SITE.phone}
        </a>
      </div>

      <div className="flex flex-1 items-center justify-center px-4 py-14 md:py-10">
        {/* Desktop / tablet — true radial hub with spokes fanning out from the mark */}
        <div
          className="relative hidden aspect-square md:block"
          style={{ width: "var(--hub-ring-size)" }}
        >
          <div
            ref={ringRef}
            className="absolute inset-0 rounded-full border border-border/70"
          >
            <TickRing />
          </div>

          {SPOKES.map((spoke) => (
            <div
              key={spoke.id}
              className="absolute inset-0"
              style={{ transform: `rotate(${spoke.angle}deg)` }}
            >
              <div
                data-spoke-line
                className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-(--hub-spoke-color)"
                style={{ height: ARM_LENGTH_EXPR }}
              />
              <button
                data-spoke-label
                onClick={() => scrollToTarget(`#${spoke.id}`)}
                className="group absolute left-1/2 top-0 flex flex-col items-center gap-1.5"
                style={{ transform: `translate(-50%, -50%) rotate(${-spoke.angle}deg)` }}
              >
                <span className="flex size-2.5 items-center justify-center rounded-full border border-terracotta bg-background transition-colors duration-(--duration-micro) group-hover:bg-terracotta" />
                <span className="text-label whitespace-nowrap rounded-full border border-border bg-card px-3 py-1.5 text-foreground transition-colors duration-(--duration-micro) group-hover:border-terracotta group-hover:text-terracotta">
                  {spoke.index} — {spoke.label}
                </span>
              </button>
            </div>
          ))}

          <div
            data-hub-core
            className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-terracotta/50 bg-card text-center"
            style={{ width: "var(--hub-core-size)", height: "var(--hub-core-size)" }}
          >
            <span className="font-display text-(length:--hub-title-size) leading-[0.95] tracking-[var(--tracking-display)]">
              Punta
              <br />
              <em className="text-terracotta not-italic">Duba</em>
            </span>
            <span className="text-label mt-3 text-muted-foreground">{SITE.tagline}</span>
            <span className="text-label mt-4 rounded-full border border-border px-3 py-1 text-muted-foreground">
              {SITE.hours}
            </span>
          </div>
        </div>

        {/* Mobile — the same hub-and-spoke idea, unrolled into a vertical compass spine */}
        <div className="flex w-full max-w-sm flex-col items-center md:hidden">
          <div className="flex size-40 flex-col items-center justify-center rounded-full border border-terracotta/50 bg-card text-center">
            <span className="font-display text-4xl leading-[0.95] tracking-[var(--tracking-display)]">
              Punta
              <br />
              <em className="text-terracotta not-italic">Duba</em>
            </span>
          </div>
          <span className="text-label mt-4 text-muted-foreground">{SITE.tagline}</span>
          <span className="text-label mt-2 rounded-full border border-border px-3 py-1 text-muted-foreground">
            {SITE.hours}
          </span>

          <div className="relative mt-10 flex w-full flex-col items-center">
            <div aria-hidden className="absolute top-0 bottom-0 w-px bg-border" />
            {SPOKES.map((spoke, i) => (
              <button
                key={spoke.id}
                onClick={() => scrollToTarget(`#${spoke.id}`)}
                className={`group relative z-10 mb-7 flex w-full items-center gap-3 last:mb-0 ${
                  i % 2 === 0 ? "justify-start pr-[52%]" : "justify-end pl-[52%]"
                }`}
              >
                <span className="absolute left-1/2 size-2.5 -translate-x-1/2 rounded-full border border-terracotta bg-background transition-colors duration-(--duration-micro) group-hover:bg-terracotta" />
                <span className="text-label rounded-full border border-border bg-card px-3 py-1.5 transition-colors duration-(--duration-micro) group-hover:border-terracotta group-hover:text-terracotta">
                  {spoke.index} — {spoke.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="text-label flex items-center justify-center gap-2 px-4 pb-8 text-muted-foreground">
        <span className="block h-6 w-px animate-pulse bg-border" aria-hidden />
        <span>Kompas pokazuje put dolje</span>
      </div>
    </section>
  );
}
