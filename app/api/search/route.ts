import { NextResponse } from "next/server";
import { searchMemorials, toResult } from "@/lib/search";

// Search endpoint. Filters the bundled records — no external data source, so it
// is always available and never half-fails. Reads q, state, cemetery, year range.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? undefined;
  const state = searchParams.get("state") ?? undefined;
  const cemetery = searchParams.get("cemetery") ?? undefined;
  const yearFrom = searchParams.get("yearFrom");
  const yearTo = searchParams.get("yearTo");

  const results = searchMemorials({
    q,
    state: state || undefined,
    cemetery: cemetery || undefined,
    yearFrom: yearFrom ? Number(yearFrom) : undefined,
    yearTo: yearTo ? Number(yearTo) : undefined,
  })
    .slice(0, 50)
    .map(toResult);

  return NextResponse.json({ count: results.length, results });
}
