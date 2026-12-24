import type { MetadataRoute } from "next";

import { getAllVolumes } from "@/lib/notebook";
import { SITE_URL } from "@/lib/site";
import { getChapterSlugs } from "@/lib/stories";

/** Every indexable route — built from the same data the routes themselves
 *  are generated from, so this never drifts out of sync as chapters or
 *  notes are added. `/becoming` is left out on purpose: it only plays the
 *  opening transition, then forwards to Chapter One. No `lastModified`,
 *  because the content carries no real editorial dates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/notebook", "/contact", "/privacy"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));

  const chapterRoutes = getChapterSlugs().map((slug) => ({
    url: `${SITE_URL}/becoming/${slug}`,
  }));

  const noteRoutes = getAllVolumes().flatMap((volume) =>
    volume.notes.map((note) => ({
      url: `${SITE_URL}/notebook/${volume.slug}/${note.slug}`,
    }))
  );

  return [...staticRoutes, ...chapterRoutes, ...noteRoutes];
}
