import assert from "node:assert/strict";
import { ALL_MEMORIALS, CEMETERIES, surnameIndex, countiesInState } from "../lib/records.ts";
import { STATES } from "../lib/data/states.ts";
import { POSTS } from "../lib/posts.ts";
import { HOME_FAQ } from "../lib/faq.ts";

let n = 0;
const t = (name: string, fn: () => void) => { fn(); n++; console.log(`  ok ${name}`); };

console.log("seo surface");

t("programmatic page count is meaningful", () => {
  const memorialPages = ALL_MEMORIALS.length;
  const cemeteryPages = CEMETERIES.length;
  const statePages = STATES.length;
  const surnamePages = surnameIndex().length;
  let countyPages = 0;
  for (const s of STATES) countyPages += countiesInState(s.abbr).length;
  const total = memorialPages + cemeteryPages + statePages + surnamePages + countyPages + POSTS.length;
  console.log(`    pages: memorials=${memorialPages} cemeteries=${cemeteryPages} states=${statePages} counties=${countyPages} surnames=${surnamePages} posts=${POSTS.length} total=${total}`);
  assert.ok(total > 120, `expected a broad SEO surface, got ${total}`);
});

t("every post has a unique slug and body", () => {
  const slugs = new Set(POSTS.map((p) => p.slug));
  assert.equal(slugs.size, POSTS.length);
  for (const p of POSTS) {
    assert.ok(p.body.length >= 3, `${p.slug} too short`);
    assert.ok(p.title && p.description);
    // YAML/colon safety isn't a concern (no frontmatter), but titles must be plain.
    assert.ok(!p.title.includes("\n"));
  }
});

t("FAQ entries are well-formed for JSON-LD", () => {
  assert.ok(HOME_FAQ.length >= 4);
  for (const f of HOME_FAQ) {
    assert.ok(f.q.endsWith("?"), `FAQ q not a question: ${f.q}`);
    assert.ok(f.a.length > 40);
  }
});

t("no AI-tell punctuation in body copy", () => {
  // Style guide forbids em/en dashes and smart quotes in source copy.
  const banned = /[–—‘’“”…]/;
  for (const p of POSTS) {
    for (const para of p.body) assert.ok(!banned.test(para), `banned char in ${p.slug}`);
  }
  for (const f of HOME_FAQ) {
    assert.ok(!banned.test(f.q) && !banned.test(f.a), `banned char in FAQ`);
  }
});

t("surname slugs are url-safe", () => {
  for (const s of surnameIndex()) {
    assert.match(s.slug, /^[a-z0-9-]+$/, `bad slug ${s.slug}`);
  }
});

console.log(`\n${n} seo tests passed`);
