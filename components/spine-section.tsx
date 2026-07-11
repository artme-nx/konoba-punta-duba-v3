import type { ReactNode } from "react";
import type { SpokeId } from "@/lib/content";

export function SpineSection({
  id,
  index,
  label,
  kicker,
  side = "left",
  children,
}: {
  id: SpokeId;
  index: string;
  label: string;
  kicker?: string;
  side?: "left" | "right";
  children: ReactNode;
}) {
  const isRight = side === "right";

  return (
    <section id={id} data-spine-section className="relative py-20 md:py-28">
      <span
        aria-hidden
        className="absolute left-6 top-1/2 size-(--node-size) -translate-x-1/2 -translate-y-1/2 rounded-full border border-terracotta bg-background md:left-1/2"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-2 md:gap-6 md:px-10">
        <div
          className={
            isRight
              ? "md:order-2 md:pl-14"
              : "md:order-1 md:flex md:flex-col md:items-end md:pr-14 md:text-right"
          }
        >
          <span className="text-label text-terracotta">{index}</span>
          <h2 className="font-display mt-2 text-4xl leading-none md:text-5xl">{label}</h2>
          {kicker && <p className="text-label mt-3 text-muted-foreground">{kicker}</p>}
        </div>

        <div className={isRight ? "md:order-1" : "md:order-2"}>
          <div className="border-l border-border pl-6 md:pl-10">{children}</div>
        </div>
      </div>
    </section>
  );
}
