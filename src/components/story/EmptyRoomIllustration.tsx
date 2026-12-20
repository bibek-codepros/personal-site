import { IllustrationFrame } from "@/components/shared/IllustrationFrame";

/**
 * Two walls and a floor, and the shape of light lying on it. The room is
 * empty on purpose — "No Room For Me" is about the absence, so the drawing
 * has to read as drawn emptiness rather than a missing picture.
 *
 * Authored on a 64×64 grid and scaled uniformly (×3.125, +20 to centre
 * vertically) into the shared 200×240 viewBox.
 */
export function EmptyRoomIllustration() {
  return (
    <IllustrationFrame
      label="Illustration of an empty room: two walls, a bare floor, and a patch of light lying on it"
      className="bg-[linear-gradient(120deg,_var(--secondary)_0%,_var(--card)_55%,_var(--secondary)_100%)]"
    >
      <svg
        viewBox="0 0 200 240"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-2/3 w-2/3 text-muted-foreground"
        aria-hidden="true"
      >
        {/* wall */}
        <path d="M43.75 51.25 V157.5" />
        {/* floor */}
        <path d="M43.75 157.5 H156.25" />
        {/* wall */}
        <path d="M156.25 157.5 V70" />
        {/* light on the floor */}
        <path
          d="M71.875 157.5 L90.625 123.125 L121.875 123.125 L106.25 157.5 Z"
          opacity="0.3"
        />
      </svg>
    </IllustrationFrame>
  );
}
