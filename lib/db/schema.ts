// Drizzle schema — the documented upgrade path from the bundled seed arrays to a
// live Postgres source. The public site renders statically from lib/data/* so it
// deploys without a database; when a Neon Postgres instance is provisioned (via
// the Vercel Marketplace integration, injecting DATABASE_URL), these tables back
// community submissions, photo requests and the Cemetery Pro portal. Mirror the
// shapes in lib/data/types.ts.
//
//   import { drizzle } from "drizzle-orm/neon-http";
//   import { neon } from "@neondatabase/serverless";
//   export const db = drizzle(neon(process.env.DATABASE_URL!), { schema });
//
// Apply with: npx drizzle-kit push

import { pgTable, serial, text, integer, doublePrecision, timestamp, boolean, index } from "drizzle-orm/pg-core";

export const cemeteries = pgTable("cemeteries", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  county: text("county").notNull(),
  state: text("state").notNull(),
  established: text("established"),
  lat: doublePrecision("lat"),
  lng: doublePrecision("lng"),
  blurb: text("blurb"),
}, (t) => ({ stateIdx: index("cem_state_idx").on(t.state) }));

export const memorials = pgTable("memorials", {
  id: text("id").primaryKey(),
  first: text("first").notNull(),
  last: text("last").notNull(),
  birth: text("birth"),
  birthYear: integer("birth_year"),
  death: text("death"),
  deathYear: integer("death_year"),
  cemeteryId: text("cemetery_id").notNull().references(() => cemeteries.id),
  occupation: text("occupation"),
  epitaph: text("epitaph"),
  note: text("note"),
  photoUrl: text("photo_url"),
  submittedBy: text("submitted_by"),
  approved: boolean("approved").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (t) => ({
  lastIdx: index("mem_last_idx").on(t.last),
  cemIdx: index("mem_cemetery_idx").on(t.cemeteryId),
}));

// Community contributions awaiting moderation (record corrections, new memorials,
// photo-request fulfilment). Surfaced in the Cemetery Pro portal.
export const submissions = pgTable("submissions", {
  id: serial("id").primaryKey(),
  kind: text("kind").notNull(), // "memorial" | "photo_request" | "correction"
  payload: text("payload").notNull(), // JSON
  email: text("email"),
  status: text("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
