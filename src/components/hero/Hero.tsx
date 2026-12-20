import type { CSSProperties } from "react";

import { Button } from "@/components/buttons/Button";
import { Heading } from "@/components/typography/Heading";
import { Paragraph } from "@/components/typography/Paragraph";
import { cn } from "@/lib/utils";

import { HeroPhoto } from "./HeroPhoto";
import { HomeTopBar } from "./HomeTopBar";
import styles from "./hero.module.css";

/** Entrance stagger, in ms: eyebrow, gold rule, headline, standfirst. */
const DELAY = {
  eyebrow: 0,
  rule: 60,
  headline: 120,
  standfirst: 220,
} as const;

const riseDelay = (ms: number) =>
  ({ "--hero-delay": `${ms}ms` }) as CSSProperties;

/**
 * Four lines, alternating foreground / muted — the alternation is the
 * point: what he calls this place, then why; moving, then standing still.
 */
const STATEMENT_LINES = [
  "I call this place HOME.",
  "Not because it’s where I live, but because it holds the pieces of how I became who I am.",
  "Some of it happened while I was moving forward.",
  "Some of it happened while I couldn’t move at all.",
] as const;

/** The quieter close, one thought per paragraph. */
const CLOSING_LINES = [
  "It’s the story of curiosity, unexpected turns, quiet failures, meaningful people, and the journey that shaped who I am today.",
  "If you’re looking for my work, you’ll find it.",
  "But before that… I’d love to tell you the story behind it.",
] as const;

/**
 * The front door — one section.
 *
 * The opening (who, the one sentence, what this isn't) fills the first
 * screen; the statement lines continue below it in the same column, with
 * no rule or seam between them, and end with the way in — the CTAs.
 * Vertical rhythm in the column: 26px between lines of the same kind,
 * 40px wherever the voice changes (statement → closing → CTAs), and 80px
 * between the opening and the statement so the opening clearly finishes. Line length widens with the column on large screens; from
 * 1280px the statement (40ch at 24px) and the closing paragraphs (57ch at
 * 16px) share a ~575px right edge. From 720px the photograph
 * spans both rows and holds sticky while the statement scrolls past it.
 *
 *   < 720px  opening / photograph / statement, stacked (DOM order).
 *   ≥ 720px  "open photo" / "state photo", columns 56% | 1fr.
 *
 * No transform, filter, isolation, or scrolling overflow on the section:
 * any of them would either break `position: sticky` or create a stacking
 * context that traps the fixed HomeTopBar. Motion lives on the children.
 * The one exception is `overflow-x: clip`, which contains HeroPhoto's
 * scroll scale at the viewport edge: unlike `hidden`, `clip` creates no
 * scroll container (sticky keeps working) and no stacking context.
 */
export function Hero() {
  return (
    <>
      <HomeTopBar />

      <section
        aria-labelledby="hero-heading"
        className="grid items-start overflow-x-clip [grid-template-areas:'open'_'photo'_'state'] min-[720px]:grid-cols-[56%_1fr] min-[720px]:[grid-template-areas:'open_photo'_'state_photo']"
      >
        <div className="relative flex min-h-[calc(100svh-72px)] flex-col justify-center px-6 pt-[72px] pb-12 [grid-area:open] min-[720px]:block min-[720px]:min-h-0 min-[720px]:pt-[160px] min-[720px]:pr-[34px] min-[720px]:pb-0 min-[720px]:pl-7 lg:pt-[180px] lg:pr-14 lg:pl-10 xl:pr-[72px] xl:pl-16">
          <div
            aria-hidden="true"
            className="hero-ambient pointer-events-none absolute inset-0 -z-10 opacity-50 [background:radial-gradient(640px_420px_at_28%_22%,var(--card)_0%,transparent_70%)]"
          />

          <p
            style={riseDelay(DELAY.eyebrow)}
            className={cn(
              styles.rise,
              "mb-[26px] font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase",
            )}
          >
            A digital memoir by Bibek Sigdel
          </p>

          <span
            aria-hidden="true"
            style={riseDelay(DELAY.rule)}
            className={cn(styles.rise, "mb-[30px] block h-px w-[34px] bg-[var(--gold)]")}
          />

          <Heading
            id="hero-heading"
            variant="hero"
            as="h1"
            style={riseDelay(DELAY.headline)}
            className={cn(
              styles.rise,
              // Size comes from Heading's own hero scale (32/40/48/64px).
              "max-w-[17ch] font-normal tracking-[-0.015em] leading-[1.08]",
              "min-[720px]:max-w-[14ch] lg:max-w-[13ch]",
            )}
          >
            {"Life didn’t go the way I planned."}{" "}
            <span className="text-muted-foreground">
              {"Looking back, I’m glad it didn’t."}
            </span>
          </Heading>

          <Paragraph
            variant="muted"
            constrained={false}
            style={riseDelay(DELAY.standfirst)}
            className={cn(
              styles.rise,
              "mt-[30px] max-w-[34ch] font-sans text-[clamp(15px,1.15vw,17px)] leading-[1.65]",
            )}
          >
            {"This isn’t a portfolio. It isn’t a résumé."}
          </Paragraph>
        </div>

        <div
          className={cn(
            styles.reveal,
            "relative h-[46svh] min-h-[260px] [grid-area:photo]",
            "min-[720px]:sticky min-[720px]:top-0 min-[720px]:ml-[-6%] min-[720px]:h-[100svh] min-[720px]:min-h-0 min-[720px]:self-start",
          )}
        >
          <HeroPhoto />
        </div>

        <div className="px-6 pt-[72px] pb-32 [grid-area:state] min-[720px]:pt-20 min-[720px]:pr-[34px] min-[720px]:pb-[140px] min-[720px]:pl-7 lg:pr-14 lg:pb-40 lg:pl-10 xl:pr-[72px] xl:pl-16">
          {STATEMENT_LINES.map((line, index) => (
            <p
              key={line}
              className={cn(
                "mb-[26px] max-w-[24ch] font-heading lg:max-w-[32ch] xl:max-w-[40ch]",
                "text-xl md:text-2xl",
                "leading-[1.5]",
                index % 2 === 0 ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {line}
            </p>
          ))}

          {CLOSING_LINES.map((line, index) => (
            <p
              key={line}
              className={cn(
                "max-w-[52ch] font-sans text-base leading-[1.7] text-muted-foreground xl:max-w-[57ch]",
                index === 0 ? "mt-10" : "mt-[26px]",
              )}
            >
              {line}
            </p>
          ))}

          {/* Real buttons, from the site's own set: the way in is primary,
              the shortcut is the quieter outlined secondary. */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#chapters" variant="primary" size="lg">
              Walk with me →
            </Button>
            <Button href="#chapters" variant="secondary" size="lg">
              Or jump into the stories
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
