export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  readingMinutes: number;
  body: string[]; // paragraphs (plain text)
};

// Editorial pieces - the long-form layer that supports the directory's topical
// authority. Plain-paragraph bodies keep the renderer trivial and the build fast.
export const POSTS: Post[] = [
  {
    slug: "how-to-find-a-grave-online",
    title: "How to find a grave online: a practical guide",
    description:
      "A step-by-step walkthrough for locating a burial site by name, cemetery, city or date - and what to do when the first search comes up empty.",
    date: "2026-06-21",
    readingMinutes: 6,
    body: [
      "Finding where someone is buried used to mean a phone call to a county clerk or a slow afternoon with a parish register. Today most of that work can be done from a search box - if you know how to widen and narrow it.",
      "Start with the full name and nothing else. Spelling drifted over generations, and a married name may differ from the one on a headstone, so begin broad. GraveSeek matches forename and surname independently, which means 'Sam Clemens' will still surface the memorial filed under 'Samuel Clemens'.",
      "Once you have a list, narrow by what you are sure of: the state, the cemetery, or the decade of death. A year-of-death range is often the fastest filter, because families tend to remember roughly when a relative passed even when the exact cemetery is forgotten.",
      "If the name returns nothing, drop a term rather than adding one. Search the surname alone and scan the results by location - relatives are frequently buried together, so a cousin's record can point you to the right cemetery, and from there to the plot.",
      "When you do find the right person, the memorial page gives you the cemetery's coordinates. Drop those into any maps app and you will arrive at the grounds; the cemetery office or a posted section map handles the last hundred feet.",
      "Still empty-handed? The record may simply not be digitised yet. That is what the Contribute page is for: add what you know, and the next person searching that name finds your work instead of a dead end.",
    ],
  },
  {
    slug: "reading-a-headstone",
    title: "Reading a headstone: symbols, dates and what they mean",
    description:
      "Epitaphs, carved symbols and abbreviations on gravestones carry more information than they first appear to. Here is how to read them.",
    date: "2026-06-21",
    readingMinutes: 5,
    body: [
      "A headstone is a compressed biography. Beyond the name and two dates, the carving, the wording and even the stone itself were chosen to say something - and a little fluency turns a quiet marker into a paragraph.",
      "The dates come first. A single year of death with no birth is common before civil registration; where both appear, remember that nineteenth-century ages were often approximate. Emily Dickinson's stone in Amherst forgoes dates almost entirely, reading only 'Called Back' - a line from her own letters.",
      "Symbols are the next layer. A clasped pair of hands marks a farewell or a marriage; an anchor signals hope or a life at sea; a broken column stands for a life cut short. Lambs almost always mark a child's grave.",
      "Abbreviations reward a second look. 'Relict' means widow; 'consort' a spouse who died before their partner; 'æt' or 'aged' precedes the years lived. Military stones add unit and conflict, which is why veterans' markers are such reliable genealogical anchors.",
      "Finally, the material dates the marker as much as the inscription does. Soft marble from the 1800s weathers to illegibility, while later granite stays sharp - so a crisp-looking stone for an early death may be a modern replacement, and worth cross-checking against the original record.",
    ],
  },
  {
    slug: "cemetery-records-for-genealogy",
    title: "Using cemetery records for genealogy research",
    description:
      "Burial records sit at the intersection of family memory and public record. Here is how to fold them into a family-tree project.",
    date: "2026-06-21",
    readingMinutes: 5,
    body: [
      "Cemetery records are one of the few sources that tie a person to a precise place. Census entries move, addresses change, but a grave stays put - which makes burial data a strong spine for a family tree.",
      "The value is in the clustering. Family plots group relatives who shared a household, and the people buried beside your ancestor are leads in their own right. A maiden name on a neighbouring stone can break a years-old brick wall.",
      "Pair the grave with the paper. A memorial gives you a death year; that points you at a death certificate, an obituary, and a probate file, each of which adds parents, children and occupations the stone never mentions.",
      "Export as you go. GraveSeek's family-tree CSV export turns a session of searching into a structured file you can import into your genealogy software, so the work compounds instead of scattering across browser tabs.",
      "And contribute back. Every record you add or correct - a photo, a missing maiden name, a corrected date - makes the next researcher's search shorter. The archive is only as good as the people who tend it.",
    ],
  },
];

const BY_SLUG = new Map(POSTS.map((p) => [p.slug, p]));
export const postBySlug = (slug: string) => BY_SLUG.get(slug);
