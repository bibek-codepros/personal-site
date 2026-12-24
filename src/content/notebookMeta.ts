/**
 * Volume-level metadata that has no home in per-note frontmatter — the
 * title and short editorial introduction for each volume, quoted verbatim
 * from content/notebook/README.md rather than invented here. Mirrors how
 * chaptersMeta.ts holds Becoming metadata the manuscript files don't carry.
 */
export type VolumeMeta = {
  title: string;
  description: string;
};

export const VOLUME_META: Record<string, VolumeMeta> = {
  "volume-01": {
    title: "Where It All Started",
    description:
      "The first twenty notes. Curiosity. Failure. Starting over. Choosing IT. Leadership. Travel. Family. The moments that quietly changed everything.",
  },
};

/**
 * Search and share descriptions, by volume then note slug. Never shown on
 * the page; each states only what the note itself says. Kept here so the
 * manuscript files stay untouched.
 */
export const NOTE_DESCRIPTIONS: Record<string, Record<string, string>> = {
  "volume-01": {
    "the-old-nokia":
      "I don't remember the model, just that it belonged to my mum. When I was around twelve, that phone became my little playground, and where everything quietly began.",
    "fixing-things-before-i-understood-them":
      "I pressed buttons, opened settings, and sometimes made things worse. I wasn't learning technology. I was learning that it's okay not to know everything before you begin.",
    "curiosity-doesnt-need-permission":
      "Curiosity never waits until you're qualified. It simply asks, “What happens if I try?” Some careers begin with qualifications. Mine began with questions.",
    "three-army-interviews":
      "I wanted to become an Army officer. Three times, my journey ended in the same interview room. Sometimes a door closes, and all you see is a wall.",
    "the-day-i-chose-it":
      "People ask why I chose technology. The honest answer? I didn't. After my third Army interview, technology found me when I needed somewhere to begin again.",
    "copying-html":
      "My very first HTML page wasn't really mine. I copied a teammate's entire file, then started deleting things. It wasn't elegant, but it was honest.",
    "the-boilerplate-nobody-expected":
      "I made a simple HTML boilerplate to save myself a few minutes. Then other teammates started using it, and I began to see learning as something you share.",
    "the-place-that-believed-in-me":
      "When I joined Code Pros, I knew very little. Nobody expected perfection. They expected progress. Very few are willing to invest in potential.",
    "leadership-starts-quietly":
      "I never planned to become a manager. Leadership started with reviewing someone's code and helping a teammate solve a bug, long before I felt ready for it.",
    "coffee-after-meetings":
      "The most important conversations almost never happen during the meeting. They happen afterwards, when someone asks, “Do you have two minutes?”",
    "titles-dont-change-people":
      "Developer. Operations Manager. COO. Titles are useful, but long before I had one, I was just someone who liked solving problems. I'd like to stay that person.",
    "my-first-window-seat":
      "Light rain over Kathmandu, a flight to Bali, and exactly the seat I had always hoped for. For the first time in my life, I was looking at Nepal from above.",
    "the-first-ocean":
      "Growing up in Nepal means mountains become ordinary, and the sea only exists in movies. Then one afternoon in Bali, my feet touched it for the first time.",
    "eight-million-rupiah":
      "Five hundred US dollars became over eight million Rupiah, and for a brief moment I felt incredibly rich. Then we bargained for slippers in Ubud Market.",
    "bali-taught-me-to-slow-down":
      "My very first Starbucks, a search for proper milk tea, and people who smiled without being in a hurry. I came home from Bali with a different pace of mind.",
    "what-success-means-now":
      "For a long time, I believed success lived somewhere in the future. Now it looks like ordinary evenings, coffee with friends, and phone calls with my mum.",
    "still-learning":
      "Experience has made me more comfortable saying, “I don't know.” On reading documentation, listening to someone younger than me, and admitting I was wrong.",
    "my-mum-was-right":
      "Before my first international trip, my mum said, “Don't think about home too much. Go and enjoy yourself.” She wasn't just talking about Bali.",
    "some-dreams-change-shape":
      "For a long time, I thought losing my Army dream meant losing my direction. That dream didn't disappear. It changed shape. Only the uniform changed.",
    home:
      "The closing note of Volume 01. I didn't want another personal website. I wanted a place that felt honest, where someone might feel a little less alone.",
  },
};
