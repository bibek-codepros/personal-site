"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Scale at the end of the hero's scroll. Small enough to be felt, not seen. */
const MAX_SCALE_GAIN = 0.045;

/**
 * The hero photograph, with one quiet scroll effect: from 720px up it grows
 * from 1.0 to 1.045 across the hero section's scroll progress.
 *
 * The transform is on the <img>, never on its sticky container — a
 * transform there would break `position: sticky`. One passive scroll
 * listener, throttled to one rAF per frame: one layout read
 * (getBoundingClientRect), then one write. Without JS, under 720px, or
 * with reduced motion the photograph is static at scale 1 — the default.
 */
export function HeroPhoto() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    const section = img?.closest("section");
    if (!img || !section) return;

    const query = window.matchMedia(
      "(min-width: 720px) and (prefers-reduced-motion: no-preference)",
    );

    let frame = 0;
    let listening = false;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const progress =
        range > 0 ? Math.min(1, Math.max(0, -rect.top / range)) : 0;
      img.style.transform = `scale(${1 + MAX_SCALE_GAIN * progress})`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const start = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      onScroll();
    };

    const stop = () => {
      if (listening) {
        listening = false;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      img.style.transform = "";
    };

    const sync = () => (query.matches ? start() : stop());
    sync();
    query.addEventListener("change", sync);

    return () => {
      query.removeEventListener("change", sync);
      stop();
    };
  }, []);

  // `fill` needs a relative/absolute parent; the frame around this is
  // sticky from 720px up, which next/image warns about. This inner box
  // gives it one without touching the sticky element. No overflow here:
  // clipping the scaled image would bring back a hard left edge.
  return (
    <div className="absolute inset-0">
      <Image
        ref={imgRef}
        src="/images/bibek/hero-bibek.jpg"
        alt="Bibek Sigdel"
        fill
        priority
        sizes="(min-width: 720px) 50vw, 100vw"
        className="hero-photo-fade origin-center bg-secondary object-cover object-[48%_24%] min-[720px]:object-[48%_26%]"
      />
    </div>
  );
}
