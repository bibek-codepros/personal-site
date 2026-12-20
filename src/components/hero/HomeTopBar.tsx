import { SiteHeader } from "@/components/shared/SiteHeader";

/**
 * The homepage's top bar — fixed, and above everything in the hero.
 *
 * z-60 so the sticky hero photograph (itself positioned, and animated
 * with opacity/clip-path) can never paint over the links. The paper
 * gradient behind it keeps the links legible where the photograph runs
 * beneath. The bar itself ignores the pointer so the gradient never
 * swallows clicks meant for the page; only its contents take them.
 *
 * From 720px the right padding keeps the links clear of the photograph
 * column (44% wide), matching the hero's two-column split. Below 412px
 * the logo and three links can't share one line, so the links wrap under
 * the logo and the bar grows to hold them rather than shrinking the text.
 */
export function HomeTopBar() {
  return (
    <header
      className={[
        "pointer-events-none fixed inset-x-0 top-0 z-60 flex min-h-[72px] items-center px-6 py-4 min-[412px]:h-[72px] min-[412px]:py-0 md:pl-10",
        "min-[720px]:pr-[calc(44%+40px)] lg:pr-[calc(44%+56px)]",
        "before:pointer-events-none before:absolute before:inset-0 before:-z-10",
        "before:bg-[linear-gradient(to_bottom,rgba(250,248,245,.92)_0%,rgba(250,248,245,.72)_58%,rgba(250,248,245,0)_100%)]",
      ].join(" ")}
    >
      <SiteHeader
        variant="home"
        className="w-full min-[412px]:flex-nowrap [&>*]:pointer-events-auto"
      />
    </header>
  );
}
