export type Faq = { q: string; a: string };

// Used on the homepage and emitted as schema.org FAQPage JSON-LD for GEO.
export const HOME_FAQ: Faq[] = [
  {
    q: "How do I find someone's grave?",
    a: "Search GraveSeek by the person's name, then narrow by cemetery, city, state or year of death. Each match opens a memorial page with the burial location, birth and death dates, any documented epitaph, and the cemetery's GPS coordinates so you can find the plot on a map.",
  },
  {
    q: "Is GraveSeek free?",
    a: "Yes. Searching the directory, viewing memorial pages and browsing cemeteries are free and require no account. Optional paid tiers add photo requests from local volunteers, family-tree CSV export and a cemetery-management portal.",
  },
  {
    q: "Where does the burial data come from?",
    a: "The directory is seeded with publicly documented historical burials and is extended by the National Cemetery Administration's public-domain records and by community submissions. Anyone can add a memorial or correct a record.",
  },
  {
    q: "Can I add a memorial or upload a gravestone photo?",
    a: "Yes. Use the Contribute page to submit a new memorial, a correction, or a photo. Submissions are reviewed before they appear so the archive stays accurate.",
  },
  {
    q: "I manage a cemetery - can I list our records?",
    a: "Cemetery Pro lets administrators bulk-import records by CSV, build an interactive plot map, embed a search widget on their own site, and view visitor analytics. It is a paid tier; contact us for onboarding.",
  },
  {
    q: "How is GraveSeek different from Find A Grave or BillionGraves?",
    a: "GraveSeek is built mobile-first with fast, structured pages and clean URLs for every name, cemetery and county. Every memorial ships machine-readable schema.org data and an /llms.txt summary, so search engines and AI assistants can cite burial facts directly.",
  },
];
