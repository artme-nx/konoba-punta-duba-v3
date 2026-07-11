const TICKS = Array.from({ length: 24 }, (_, i) => i * (360 / 24));

/** Decorative compass-rose tick marks around the radial hub. Purely
 * presentational (aria-hidden) — reinforces the "point on the coast" motif
 * that the whole layout is built around. */
export function TickRing() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {TICKS.map((angle, i) => (
        <div
          key={angle}
          className="absolute inset-0"
          style={{ transform: `rotate(${angle}deg)` }}
        >
          <span
            className="absolute top-0 left-1/2 block -translate-x-1/2 bg-border"
            style={{
              width: i % 6 === 0 ? "2px" : "1px",
              height: i % 6 === 0 ? "14px" : "7px",
              opacity: i % 6 === 0 ? 0.6 : 0.3,
            }}
          />
        </div>
      ))}
    </div>
  );
}
