/**
 * One ordinary day, in the order it happens. Chronological order IS the
 * design — do not reorder. Copy is owner-approved and final.
 *
 * `lead` renders in the foreground and `tail` muted (the site's prose
 * pattern). The futsal fragment is the exception: no marker, no band, no
 * point on the line, entirely muted and italic — the one moment of the day
 * that isn't pinned to a time.
 */

export type TodayBand = "morning" | "afternoon" | "evening";

export type TodayFragment =
  | {
      kind: "marked";
      /** Lowercase, exactly as approved. */
      marker: string;
      band: TodayBand;
      lead: string;
      tail: string;
    }
  | { kind: "loose"; text: string };

export const TODAY_FRAGMENTS: readonly TodayFragment[] = [
  {
    kind: "marked",
    marker: "before I’m properly awake",
    band: "morning",
    lead: "Her day starts an hour before mine.",
    tail: "I check my watch first, then the message she left on her way to college.",
  },
  {
    kind: "marked",
    marker: "somewhere in the afternoon",
    band: "afternoon",
    lead: "A message arrives from Pokhara reminding me to drink water.",
    tail: "I usually haven’t.",
  },
  {
    kind: "loose",
    text: "There are futsal boots somewhere near my desk. Finding the pitch is easy. Finding the evening is not.",
  },
  {
    kind: "marked",
    marker: "on the way home",
    band: "evening",
    lead: "Ten kilometres across the city.",
    tail: "Some evenings the traffic is generous enough for a full eFootball match.",
  },
];

/**
 * Space above fragments 2, 3 and 4 — uneven on purpose: a day is not
 * evenly spaced. Do not normalise.
 */
export const FRAGMENT_GAPS = [
  "",
  "mt-[52px] min-[900px]:mt-[64px]",
  "mt-[68px] min-[900px]:mt-[92px]",
  "mt-[58px] min-[900px]:mt-[76px]",
] as const;
