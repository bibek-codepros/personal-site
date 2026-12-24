import { HOME_DESCRIPTION, HOME_SHARE_TITLE, HOME_TITLE, SITE_URL } from "@/lib/site";

const HOME_URL = `${SITE_URL}/`;
const PERSON_ID = `${HOME_URL}#person`;
const WEBSITE_ID = `${HOME_URL}#website`;

/**
 * The one Person entity, reused by every page that carries structured data.
 * Every value is confirmed by Bibek. The two roles are concurrent, so
 * nothing here may imply an order. Only add a `sameAs` URL he has confirmed
 * himself: several other people share his name.
 */
const PERSON = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Bibek Sigdel",
  url: HOME_URL,
  image: `${SITE_URL}/images/bibek/hero-bibek.jpg`,
  description: "Technology and operations leader in Kathmandu, Nepal.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  jobTitle: ["Chief Operating Officer", "Head of Merchant Success"],
  worksFor: [
    { "@type": "Organization", name: "Code Pros Pvt. Ltd.", url: "https://codepros.ai" },
    { "@type": "Organization", name: "SUQO AI Private Limited", url: "https://suqo.ai" },
  ],
  sameAs: [
    "https://www.linkedin.com/in/bibek-sigdel-4829b21b7/",
    "https://www.facebook.com/bibek.sigdel.1048",
  ],
};

const WEBSITE = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: HOME_URL,
  name: HOME_SHARE_TITLE,
  creator: { "@id": PERSON_ID },
};

/** Page nodes point at the Person and WebSite by `@id`, so both are
 *  included in each graph for those references to resolve. */
function graph(page: object) {
  return { "@context": "https://schema.org", "@graph": [PERSON, WEBSITE, page] };
}

export function homeStructuredData() {
  return graph({
    "@type": "WebPage",
    "@id": `${HOME_URL}#webpage`,
    url: HOME_URL,
    name: HOME_TITLE,
    description: HOME_DESCRIPTION,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  });
}

/** Chapters and notes. No dates: the content has no real publication dates,
 *  and a note's `dateApprox` is when the memory happened. */
export function articleStructuredData({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = `${SITE_URL}${path}`;

  return graph({
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: title,
    description,
    author: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
  });
}
