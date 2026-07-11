"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToTarget } from "@/components/smooth-scroll";
import { SITE } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

/** Small fixed mark that appears once the hub scrolls out of view — a quick
 * way back to the compass and to the phone number, without a hidden/toggled
 * nav panel (the hub itself is the only navigation surface on this site). */
export function SiteMark() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.set(ref.current, { autoAlpha: 0, y: -12 });

    const trigger = ScrollTrigger.create({
      trigger: "#hub",
      start: "bottom top",
      onEnter: () => gsap.to(ref.current, { autoAlpha: 1, y: 0, duration: 0.4, ease: "expo.out" }),
      onLeaveBack: () => gsap.to(ref.current, { autoAlpha: 0, y: -12, duration: 0.3, ease: "expo.out" }),
    });

    return () => trigger.kill();
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-3 md:px-10"
    >
      <button
        onClick={() => scrollToTarget("#hub")}
        className="text-label rounded-full border border-border bg-background/85 px-4 py-2 backdrop-blur-sm transition-colors duration-(--duration-micro) hover:border-terracotta hover:text-terracotta"
      >
        Punta Duba
      </button>
      <a
        href={SITE.phoneHref}
        className="text-label rounded-full border border-border bg-background/85 px-4 py-2 backdrop-blur-sm transition-colors duration-(--duration-micro) hover:border-terracotta hover:text-terracotta"
      >
        {SITE.phone}
      </a>
    </div>
  );
}
