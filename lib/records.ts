import { MEMORIALS } from "./data/memorials";
import { CEMETERIES, cemeteryById } from "./data/cemeteries";
import { STATES, stateByAbbr, stateBySlug } from "./data/states";
import type { Memorial, Cemetery } from "./data/types";

export type MemorialFull = Memorial & { cemetery: Cemetery; stateName: string; stateSlug: string };

function hydrate(m: Memorial): MemorialFull | null {
  const cemetery = cemeteryById(m.cemeteryId);
  if (!cemetery) return null;
  const st = stateByAbbr(cemetery.state);
  return { ...m, cemetery, stateName: st?.name ?? cemetery.state, stateSlug: st?.slug ?? cemetery.state.toLowerCase() };
}

export const ALL_MEMORIALS: MemorialFull[] = MEMORIALS.map(hydrate).filter((x): x is MemorialFull => x !== null);

const BY_ID = new Map(ALL_MEMORIALS.map((m) => [m.id, m]));
export const memorialById = (id: string) => BY_ID.get(id);

export const fullName = (m: Pick<Memorial, "first" | "last">) => `${m.first} ${m.last}`.trim();

// ── Cemetery helpers ──────────────────────────────────────────────────────
export const memorialsInCemetery = (cemeteryId: string) =>
  ALL_MEMORIALS.filter((m) => m.cemeteryId === cemeteryId).sort((a, b) => a.last.localeCompare(b.last));

export const cemeteriesInState = (abbr: string) =>
  CEMETERIES.filter((c) => c.state === abbr).sort((a, b) => a.name.localeCompare(b.name));

export const cemeteryCount = (abbr: string) => cemeteriesInState(abbr).length;

export const memorialsInState = (abbr: string) =>
  ALL_MEMORIALS.filter((m) => m.cemetery.state === abbr);

// Distinct counties (with cemeteries) within a state.
export function countiesInState(abbr: string): { county: string; slug: string; cemeteries: Cemetery[] }[] {
  const map = new Map<string, Cemetery[]>();
  for (const c of cemeteriesInState(abbr)) {
    const arr = map.get(c.county) ?? [];
    arr.push(c);
    map.set(c.county, arr);
  }
  return [...map.entries()]
    .map(([county, cemeteries]) => ({ county, slug: countySlug(county), cemeteries }))
    .sort((a, b) => a.county.localeCompare(b.county));
}

export const countySlug = (county: string) =>
  county.toLowerCase().replace(/\s+county$/i, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// ── Surname helpers (name landing pages) ──────────────────────────────────
export const surnameSlug = (last: string) =>
  last.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function surnameIndex(): { last: string; slug: string; count: number }[] {
  const map = new Map<string, number>();
  for (const m of ALL_MEMORIALS) map.set(m.last, (map.get(m.last) ?? 0) + 1);
  return [...map.entries()]
    .map(([last, count]) => ({ last, slug: surnameSlug(last), count }))
    .sort((a, b) => a.last.localeCompare(b.last));
}

export const memorialsBySurnameSlug = (slug: string) =>
  ALL_MEMORIALS.filter((m) => surnameSlug(m.last) === slug).sort((a, b) => a.first.localeCompare(b.first));

// ── Stats for the homepage ────────────────────────────────────────────────
export const STATS = {
  memorials: ALL_MEMORIALS.length,
  cemeteries: CEMETERIES.length,
  states: new Set(CEMETERIES.map((c) => c.state)).size,
  surnames: surnameIndex().length,
};

export { STATES, CEMETERIES, stateBySlug, cemeteryById };
