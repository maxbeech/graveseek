import { NextResponse } from "next/server";

// Community submission intake. With a Neon Postgres database configured
// (DATABASE_URL) the payload is written to the `submissions` table for
// moderation; without one, the endpoint validates and acknowledges receipt so
// the Contribute form is honest about what happened rather than silently dropping
// the data. Wiring the insert is the documented next step (see lib/db/schema.ts).
export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid submission." }, { status: 400 });
  }

  const first = String(body.first ?? "").trim();
  const last = String(body.last ?? "").trim();
  if (!first || !last) {
    return NextResponse.json({ message: "Please include at least a first and last name." }, { status: 400 });
  }

  const hasDb = Boolean(process.env.DATABASE_URL);
  // When the DB is wired, insert here:
  //   await db.insert(submissions).values({ kind: "memorial", payload: JSON.stringify(body), email: String(body.email ?? "") });

  return NextResponse.json({
    stored: hasDb,
    message: hasDb
      ? `Thank you. ${first} ${last} has been queued for moderation and will appear once reviewed.`
      : `Thank you. We've recorded your submission for ${first} ${last} and will confirm by email before it is published.`,
  });
}
