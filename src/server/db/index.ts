import 'server-only';

import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

export type AppDatabase = NodePgDatabase<typeof schema>;

const globalForDb = globalThis as unknown as {
  pgPool?: Pool;
  drizzleDb?: AppDatabase;
};

export function getDatabase(): AppDatabase {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      'DATABASE_URL is not configured. Set it in .env.local before querying PostgreSQL.',
    );
  }

  if (!globalForDb.drizzleDb) {
    const pool =
      globalForDb.pgPool ??
      new Pool({
        connectionString,
      });

    if (process.env.NODE_ENV !== 'production') {
      globalForDb.pgPool = pool;
    }

    globalForDb.drizzleDb = drizzle(pool, { schema });
  }

  return globalForDb.drizzleDb;
}
