import { TodayDay } from "./today/TodayDay";

/**
 * One ordinary day in Kathmandu — the ordinary personal present.
 *
 * The section has its own ground: a near-white paper, lighter than the
 * Window Seat above and the footer below, with a hairline above it, so
 * arriving here feels like arriving somewhere rather than the page simply
 * continuing.
 *
 * A plain <section> rather than the Section primitive: its md: spacing
 * would outrank this section's 900px breakpoint in the generated CSS.
 *
 * `id="today"` is the target of the footer's `/#today` link. It lives here
 * and nowhere else.
 */
export function TodaySection() {
  return (
    <section
      id="today"
      aria-labelledby="today-heading"
      className="border-t border-border bg-[linear-gradient(to_bottom,#ffffff_0%,#fdfcfa_100%)] px-6 pb-[112px] min-[900px]:px-10 min-[900px]:pb-[150px]"
    >
      <TodayDay />
    </section>
  );
}
