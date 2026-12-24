import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

/** Search engines, AI search indexes, and fetchers acting on a person's
 *  request. Already covered by the `*` rule; named so the policy is explicit. */
const SEARCH_AND_USER_AGENTS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "PerplexityBot",
  "Claude-SearchBot",
  "ChatGPT-User",
  "Perplexity-User",
  "Claude-User",
];

/** Model-training opt-outs. Google-Extended is a control token for Google's
 *  separate generative products; it has no effect on Google Search. */
const TRAINING_AGENTS = ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"];

/** Never disallow `/_next/`: search engines need those assets to render pages. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: SEARCH_AND_USER_AGENTS, allow: "/" },
      { userAgent: TRAINING_AGENTS, disallow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
