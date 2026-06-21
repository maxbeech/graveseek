// Upgrade path only — the live site renders from lib/data/* and needs no DB.
// When DATABASE_URL is set (Neon via the Vercel Marketplace integration), install
// drizzle-kit and run `npx drizzle-kit push` to apply lib/db/schema.ts.
// Kept dependency-free (no `drizzle-kit` import) so it never affects the build.

const config = {
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql" as const,
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
};

export default config;
