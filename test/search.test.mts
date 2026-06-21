import assert from "node:assert/strict";
import { searchMemorials, toResult } from "../lib/search.ts";

let n = 0;
const t = (name: string, fn: () => void) => { fn(); n++; console.log(`  ok ${name}`); };

console.log("search");

t("surname match finds the right person", () => {
  const r = searchMemorials({ q: "Lincoln" });
  assert.ok(r.length >= 1);
  assert.equal(r[0].last, "Lincoln");
});

t("full name match works", () => {
  const r = searchMemorials({ q: "Emily Dickinson" });
  assert.ok(r.some((m) => m.id === "emily-dickinson"));
  assert.equal(r[0].id, "emily-dickinson");
});

t("partial forename + surname narrows correctly", () => {
  const r = searchMemorials({ q: "Frederick Doug" });
  assert.equal(r[0].id, "frederick-douglass");
});

t("state filter restricts results", () => {
  const r = searchMemorials({ state: "VA" });
  assert.ok(r.length > 0);
  assert.ok(r.every((m) => m.cemetery.state === "VA"));
});

t("year range filter works", () => {
  const r = searchMemorials({ yearFrom: 1900, yearTo: 1950 });
  assert.ok(r.every((m) => m.deathYear >= 1900 && m.deathYear <= 1950));
  assert.ok(r.length > 0);
});

t("occupation is searchable", () => {
  const r = searchMemorials({ q: "president" });
  assert.ok(r.length >= 5, `expected several presidents, got ${r.length}`);
});

t("nonsense query returns nothing", () => {
  const r = searchMemorials({ q: "zzzznotarealname" });
  assert.equal(r.length, 0);
});

t("empty query returns the full archive", () => {
  const r = searchMemorials({});
  assert.ok(r.length >= 40);
});

t("toResult shapes a flat record", () => {
  const r = searchMemorials({ q: "Twain Clemens" });
  const res = toResult(searchMemorials({ q: "Clemens" })[0]);
  assert.equal(res.name, "Samuel Clemens");
  assert.ok(res.cemetery && res.state && res.birth);
  assert.ok(Array.isArray(r));
});

console.log(`\n${n} search tests passed`);
