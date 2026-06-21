"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { SearchResult } from "@/lib/search";

type State = { abbr: string; name: string };

// Live search box. Queries /api/search (which filters the bundled records) and
// renders matches with no page reload. Degrades to a plain GET to /search-results
// would be ideal, but the API is static-safe and always available.
export default function SearchBox({ states, autofocus = false }: { states: State[]; autofocus?: boolean }) {
  const [q, setQ] = useState("");
  const [state, setState] = useState("");
  const [results, setResults] = useState<SearchResult[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!touched) return;
    if (timer.current) clearTimeout(timer.current);
    if (!q.trim() && !state) {
      setResults(null);
      return;
    }
    setLoading(true);
    timer.current = setTimeout(async () => {
      try {
        const params = new URLSearchParams();
        if (q.trim()) params.set("q", q.trim());
        if (state) params.set("state", state);
        const res = await fetch(`/api/search?${params.toString()}`);
        const data = await res.json();
        setResults(data.results ?? []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [q, state, touched]);

  return (
    <div className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <svg className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 stroke-ink-400" width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.2-3.2" />
          </svg>
          <input
            autoFocus={autofocus}
            value={q}
            onChange={(e) => { setQ(e.target.value); setTouched(true); }}
            placeholder="Search by name — e.g. Lincoln, Emily Dickinson"
            aria-label="Search burial records by name"
            className="w-full border border-ink-200 bg-white py-3 pl-11 pr-3 text-[15px] text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-moss-500"
          />
        </div>
        <select
          value={state}
          onChange={(e) => { setState(e.target.value); setTouched(true); }}
          aria-label="Filter by state"
          className="select-control border border-ink-200 bg-white px-3 py-3 text-[15px] text-ink-700 outline-none transition focus:border-moss-500 sm:w-48"
        >
          <option value="">All states</option>
          {states.map((s) => (
            <option key={s.abbr} value={s.abbr}>{s.name}</option>
          ))}
        </select>
      </div>

      {touched && (q.trim() || state) && (
        <div className="mt-3 border border-ink-100 bg-white">
          {loading && results === null ? (
            <p className="px-4 py-6 text-sm text-ink-400">Searching the archive…</p>
          ) : results && results.length > 0 ? (
            <ul className="divide-y divide-ink-100">
              {results.slice(0, 12).map((r) => (
                <li key={r.id}>
                  <Link href={`/memorial/${r.id}`} className="flex items-baseline justify-between gap-4 px-4 py-3 transition hover:bg-moss-50">
                    <span>
                      <span className="font-display text-[1.05rem] font-medium text-ink-900">{r.name}</span>
                      <span className="ml-2 text-[13px] text-ink-400">{r.occupation}</span>
                    </span>
                    <span className="shrink-0 text-right text-[12.5px] text-ink-400">
                      <span className="tabular">{r.birth}–{r.death}</span><br />
                      <span>{r.cemetery}, {r.state}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-6 text-sm text-ink-500">
              No records yet for that search.{" "}
              <Link href="/contribute" className="text-moss-600 underline underline-offset-4">Add this memorial</Link> to the archive.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
