"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import { Heading } from "@/components/typography/Heading";
import { cn } from "@/lib/utils";

import { bandAt, formatKathmandu, kathmanduNow } from "./kathmandu";
import { FRAGMENT_GAPS, TODAY_FRAGMENTS, type TodayBand } from "./today.data";
import styles from "./today.module.css";

/** How often the clock and the lit moment are recomputed. */
const TICK_MS = 20_000;
/** Reveal stagger step, cycling every five elements as in the reference. */
const STAGGER_MS = 70;
/** An observer miss must never leave the day hidden. */
const REVEAL_FAILSAFE_MS = 2600;

const rvDelay = (index: number) =>
  ({ "--rv-delay": `${(index % 5) * STAGGER_MS}ms` }) as CSSProperties;

/**
 * Everything inside the Today section: heading block with the live
 * Kathmandu clock, the day's four fragments down the spine, the close.
 *
 * Hydration: the server can't know the reader's moment, so both the clock
 * text and the lit band start as null — server HTML and the first client
 * render agree ("Kathmandu" alone, nothing lit) — and are filled in by an effect after
 * mount, then every 20 seconds.
 *
 * The lit fragment is marked with `data-now`, never a className change:
 * the reveal adds `.in` imperatively, and a React className update would
 * wipe it.
 */
export function TodayDay() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState<string | null>(null);
  const [band, setBand] = useState<TodayBand | null>(null);

  // The clock and the lit moment share one interval.
  useEffect(() => {
    const tick = () => {
      const kat = kathmanduNow();
      setTime(formatKathmandu(kat));
      setBand(bandAt(kat));
    };
    tick();
    const id = window.setInterval(tick, TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  // Reveal: settled by default; JS opts in, with a failsafe.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(root.querySelectorAll<HTMLElement>(`.${styles.rv}`));
    root.classList.add("anim");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
    els.forEach((el) => io.observe(el));

    const failsafe = window.setTimeout(() => {
      els.forEach((el) => el.classList.add("in"));
    }, REVEAL_FAILSAFE_MS);

    return () => {
      io.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  // Reveal order (and so stagger) follows the DOM: four head elements,
  // then the four fragments, then the close.
  let rv = 0;

  return (
    <div ref={rootRef} className={styles.root}>
      <div className="mx-auto max-w-[1100px] pt-[92px] min-[900px]:pt-[124px]">
        <span
          style={rvDelay(rv++)}
          className={cn(
            styles.rv,
            "mb-[22px] block font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase",
          )}
        >
          One ordinary day
        </span>

        <Heading
          id="today-heading"
          variant="section"
          style={rvDelay(rv++)}
          className={cn(
            styles.rv,
            "font-normal tracking-[-0.02em]",
            // Heading's own md/lg sizes must be overridden at the same
            // breakpoints, or they would win over the clamp.
            "text-[clamp(46px,8.4vw,104px)] md:text-[clamp(46px,8.4vw,104px)] lg:text-[clamp(46px,8.4vw,104px)]",
            // Last: tailwind-merge drops a leading-* that precedes a text-size.
            "leading-[0.96]",
          )}
        >
          Today
        </Heading>

        <span
          aria-hidden="true"
          style={rvDelay(rv++)}
          className={cn(styles.rv, "mt-[28px] mb-[20px] block h-px w-[34px] bg-[var(--gold)]")}
        />

        <p
          style={rvDelay(rv++)}
          className={cn(
            styles.rv,
            "flex items-baseline gap-[10px] font-mono text-[11.5px] tracking-[0.12em] text-muted-foreground uppercase",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(styles.dot, "relative -top-px h-[5px] w-[5px] flex-none rounded-full bg-[var(--gold)]")}
          />
          <span>Kathmandu{time && ` · ${time}`}</span>
        </p>
      </div>

      <div className="relative mx-auto mt-[76px] max-w-[1100px] min-[900px]:mt-[92px]">
        {/* the line of the day: strong at dawn, gone by the end of it */}
        <span
          aria-hidden="true"
          className="absolute top-[6px] bottom-[34px] left-0 w-px bg-[linear-gradient(to_bottom,var(--gold)_0%,rgba(184,134,11,.45)_22%,var(--border)_58%,rgba(232,228,222,0)_100%)] min-[900px]:left-[150px]"
        />

        {TODAY_FRAGMENTS.map((fragment, index) => {
          const gap = FRAGMENT_GAPS[index];

          if (fragment.kind === "loose") {
            return (
              <div
                key={fragment.text}
                style={rvDelay(rv++)}
                className={cn(styles.rv, "relative pl-[26px] min-[900px]:pl-[170px]", gap)}
              >
                <p className="max-w-[30ch] font-heading text-[clamp(20px,2.5vw,27px)] font-normal text-muted-foreground italic xl:text-[clamp(23px,1.9vw,29px)] leading-[1.52]">
                  {fragment.text}
                </p>
              </div>
            );
          }

          const isNow = band === fragment.band;
          return (
            <div
              key={fragment.marker}
              data-now={isNow ? "true" : undefined}
              style={rvDelay(rv++)}
              className={cn(styles.rv, "group relative pl-[26px] min-[900px]:pl-[170px]", gap)}
            >
              {/* a point on the line, only where the day is named */}
              <span
                aria-hidden="true"
                className="absolute top-[9px] left-[-3px] h-[7px] w-[7px] rounded-full border border-[var(--gold)] bg-background group-data-[now=true]:bg-[var(--gold)] group-data-[now=true]:shadow-[0_0_0_4px_rgba(184,134,11,.13)] min-[900px]:top-[11px] min-[900px]:left-[147px]"
              />

              <span className="mb-3 block font-mono text-[11px] tracking-[0.1em] text-muted-foreground group-data-[now=true]:text-[var(--gold)] min-[900px]:absolute min-[900px]:top-[6px] min-[900px]:left-0 min-[900px]:m-0 min-[900px]:w-[128px] min-[900px]:text-right">
                {fragment.marker}
                <span className="mt-[5px] hidden tracking-[0.16em] group-data-[now=true]:block">
                  now
                </span>
              </span>

              <p className="max-w-[30ch] font-heading text-[clamp(20px,2.5vw,27px)] font-normal text-foreground xl:text-[clamp(23px,1.9vw,29px)] leading-[1.52]">
                {fragment.lead}{" "}
                <span className="text-muted-foreground">{fragment.tail}</span>
              </p>
            </div>
          );
        })}
      </div>

      <div
        style={rvDelay(rv++)}
        className={cn(styles.rv, "mx-auto mt-[84px] max-w-[1100px] pl-[26px] min-[900px]:pl-[170px]")}
      >
        <span className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
          and then it starts again
        </span>
      </div>
    </div>
  );
}
