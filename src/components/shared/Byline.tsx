import Link from "next/link";

/** Who wrote this, for a reader who arrives on a chapter or note directly
 *  from a search. Inherits the size and colour of the line it sits in. */
export function Byline() {
  return (
    <span>
      by{" "}
      <Link
        href="/"
        rel="author"
        className="rounded-sm underline decoration-muted-foreground/40 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Bibek Sigdel
      </Link>
    </span>
  );
}
