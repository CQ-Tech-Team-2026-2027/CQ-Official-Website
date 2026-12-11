import { randomUUID } from 'node:crypto';
import { loadEnvConfig } from '@next/env';
import { hashPassword } from 'better-auth/crypto';
import { and, eq } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

loadEnvConfig(process.cwd());

const DEFAULT_ADMIN_EMAIL = 'cqiitkgp@gmail.com';
const DEFAULT_ADMIN_NAME = 'CQ Admin';

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(
      `Missing required environment variable "${name}". Set it in .env.local before running db:seed.`,
    );
  }
  return value;
}

async function seedAdmin() {
  const databaseUrl = requireEnv('DATABASE_URL');
  const adminPassword = requireEnv('ADMIN_PASSWORD');
  const securityAnswer = requireEnv('ADMIN_SECURITY_ANSWER');
  const adminEmail = (
    process.env.ADMIN_EMAIL?.trim() || DEFAULT_ADMIN_EMAIL
  ).toLowerCase();
  const adminName = process.env.ADMIN_NAME?.trim() || DEFAULT_ADMIN_NAME;

  const pool = new Pool({ connectionString: databaseUrl });
  const db = drizzle(pool, { schema });

  try {
    const [passwordHash, securityPhraseHash] = await Promise.all([
      hashPassword(adminPassword),
      hashPassword(securityAnswer),
    ]);

    const now = new Date();
    const [existingUser] = await db
      .select()
      .from(schema.user)
      .where(eq(schema.user.email, adminEmail))
      .limit(1);

    let userId: string;

    if (existingUser) {
      userId = existingUser.id;
      await db
        .update(schema.user)
        .set({
          name: adminName,
          emailVerified: true,
          role: 'admin',
          securityPhraseHash,
          updatedAt: now,
        })
        .where(eq(schema.user.id, userId));
    } else {
      userId = randomUUID();
      await db.insert(schema.user).values({
        id: userId,
        name: adminName,
        email: adminEmail,
        emailVerified: true,
        role: 'admin',
        securityPhraseHash,
        createdAt: now,
        updatedAt: now,
      });
    }

    const [existingCredential] = await db
      .select()
      .from(schema.account)
      .where(
        and(
          eq(schema.account.userId, userId),
          eq(schema.account.providerId, 'credential'),
        ),
      )
      .limit(1);

    if (existingCredential) {
      await db
        .update(schema.account)
        .set({
          accountId: userId,
          password: passwordHash,
          updatedAt: now,
        })
        .where(eq(schema.account.id, existingCredential.id));
    } else {
      await db.insert(schema.account).values({
        id: randomUUID(),
        accountId: userId,
        providerId: 'credential',
        userId,
        password: passwordHash,
        createdAt: now,
        updatedAt: now,
      });
    }

    console.log(
      `Seeded Better Auth admin "${adminEmail}" (${existingUser ? 'updated' : 'created'}).`,
    );
  } finally {
    await pool.end();
  }
}

seedAdmin().catch((error) => {
  console.error('Failed to seed admin account:', error);
  process.exit(1);
});
