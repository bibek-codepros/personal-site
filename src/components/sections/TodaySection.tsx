import { FadeIn } from "@/components/animations/FadeIn";
import { MOTION } from "@/components/animations/variants";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/typography/Heading";
import { cn } from "@/lib/utils";

type TodayFragment = {
  /** Lowercase, exactly as approved. Absent on purpose for one fragment. */
  marker?: string;
  text: string;
  /**
   * Space above this fragment. Deliberately uneven — an even rhythm would
   * read as a timeline. Do not normalise.
   */
  gap: string;
};

/**
 * Copy is owner-approved and final — do not rewrite, shorten or "improve".
 * Only three fragments carry a marker; the futsal one deliberately has none,
 * which is what stops this reading as a daily schedule.
 */
const FRAGMENTS: readonly TodayFragment[] = [
  {
    marker: "before I’m properly awake",
    text: "Her day starts an hour before mine. I check my watch first, then the message she left on her way to college.",
    gap: "mt-12 md:mt-16",
  },
  {
    text: "There are futsal boots somewhere near my desk.",
    gap: "mt-12 md:mt-14",
  },
  {
    marker: "on the way home",
    text: "Ten kilometres across the city. Some evenings the traffic is generous enough for a full eFootball match.",
    gap: "mt-16 md:mt-24",
  },
  {
    marker: "somewhere in the afternoon",
    text: "A message arrives reminding me to drink water. I usually haven’t.",
    gap: "mt-14 md:mt-20",
  },
];

/**
 * The ordinary personal present — a few fragments of a day, not a schedule.
 * Stays quieter than Window Seat and "What I'm Carrying": one whispered
 * entrance for the whole section, no per-fragment motion.
 */
export function TodaySection() {
  return (
    <Section
      id="today"
      spacing="md"
      background="card"
      aria-labelledby="today-heading"
    >
      <Container>
        <FadeIn
          className="max-w-[880px]"
          distance={MOTION.whisper.distance}
          duration={MOTION.whisper.duration}
        >
          <Heading id="today-heading" variant="section">
            Today
          </Heading>

          {FRAGMENTS.map((fragment) => (
            <div
              key={fragment.text}
              className={cn(
                fragment.gap,
                "lg:grid lg:grid-cols-[200px_1fr] lg:items-baseline lg:gap-x-8",
              )}
            >
              {fragment.marker ? (
                <p className="mb-2.5 text-[13px] leading-[1.5] text-muted-foreground md:text-[14px] lg:mb-0">
                  {fragment.marker}
                </p>
              ) : (
                // Desktop keeps the marker cell visibly empty; that gap is
                // the point. Below lg the fragment simply begins with prose.
                <span className="hidden lg:block" aria-hidden="true" />
              )}
              <p className="font-heading text-[17px] leading-[1.7] font-normal text-foreground md:text-[20px]">
                {fragment.text}
              </p>
            </div>
          ))}
        </FadeIn>
      </Container>
    </Section>
  );
}
