import assert from "node:assert/strict";
import { MEMORIALS } from "../lib/data/memorials.ts";
import { CEMETERIES, cemeteryById } from "../lib/data/cemeteries.ts";
import { STATES, stateByAbbr } from "../lib/data/states.ts";
import { ALL_MEMORIALS, surnameSlug, countySlug } from "../lib/records.ts";

let n = 0;
const t = (name: string, fn: () => void) => { fn(); n++; console.log(`  ok ${name}`); };

console.log("data integrity");

t("all 50 states + DC present", () => {
  assert.equal(STATES.length, 51);
  assert.ok(stateByAbbr("NY"));
  assert.ok(stateByAbbr("DC"));
});

t("memorial ids are unique", () => {
  const ids = new Set(MEMORIALS.map((m) => m.id));
  assert.equal(ids.size, MEMORIALS.length);
});

t("cemetery ids are unique", () => {
  const ids = new Set(CEMETERIES.map((c) => c.id));
  assert.equal(ids.size, CEMETERIES.length);
});

t("every memorial points at a real cemetery", () => {
  for (const m of MEMORIALS) {
    assert.ok(cemeteryById(m.cemeteryId), `missing cemetery ${m.cemeteryId} for ${m.id}`);
  }
});

t("every memorial hydrates (no dangling refs)", () => {
  assert.equal(ALL_MEMORIALS.length, MEMORIALS.length);
});

t("every cemetery state is a known state", () => {
  for (const c of CEMETERIES) assert.ok(stateByAbbr(c.state), `bad state ${c.state} for ${c.id}`);
});

t("birth precedes death for every memorial", () => {
  for (const m of MEMORIALS) {
    assert.ok(m.birthYear < m.deathYear, `${m.id} birth >= death`);
    assert.ok(m.birthYear > 1500 && m.deathYear < 2100, `${m.id} years out of range`);
  }
});

t("coordinates are plausible US bounds", () => {
  for (const c of CEMETERIES) {
    assert.ok(c.lat > 18 && c.lat < 72, `${c.id} lat ${c.lat}`);
    assert.ok(c.lng > -180 && c.lng < -60, `${c.id} lng ${c.lng}`);
  }
});

t("slug helpers produce clean slugs", () => {
  assert.equal(surnameSlug("von Neumann"), "von-neumann");
  assert.equal(surnameSlug("O'Brien"), "o-brien");
  assert.equal(countySlug("Los Angeles County"), "los-angeles");
  assert.equal(countySlug("Baltimore City"), "baltimore-city");
});

console.log(`\n${n} data tests passed`);
