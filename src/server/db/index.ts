import "server-only";

import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export type AppDatabase = NeonHttpDatabase<typeof schema>;

/**
 * Creates a stateless HTTP Drizzle client for Neon Postgres.
 * Uses fetch transport so it works identically on Cloudflare Workers and Node.js.
 */
export function getDatabase(): AppDatabase {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not configured. Set it in .env.local (or Cloudflare secrets) before querying Neon Postgres.",
    );
  }

  const sql = neon(connectionString);
  return drizzle(sql, { schema });
}
