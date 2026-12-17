import 'server-only';

import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { APIError, createAuthMiddleware } from 'better-auth/api';
import { verifyPassword } from 'better-auth/crypto';
import { nextCookies } from 'better-auth/next-js';
import { bearer, jwt } from 'better-auth/plugins';
import { eq } from 'drizzle-orm';
import { getDatabase } from '@/server/db';
import * as schema from '@/server/db/schema';

function resolveAuthConfig() {
  const secret = process.env.BETTER_AUTH_SECRET?.trim();
  if (!secret || secret.length < 32) {
    throw new Error(
      'BETTER_AUTH_SECRET must be set in .env.local and be at least 32 characters long.',
    );
  }

  const baseURL =
    process.env.BETTER_AUTH_URL?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    'http://localhost:3000';

  const trustedOrigins = Array.from(
    new Set(
      [baseURL, process.env.NEXT_PUBLIC_SITE_URL?.trim()].filter(
        (origin): origin is string => Boolean(origin),
      ),
    ),
  );

  return { secret, baseURL, trustedOrigins };
}

async function extractSecurityAnswer(ctx: {
  headers?: Headers;
  request?: Request;
}): Promise<string> {
  const headerAnswer = ctx.headers?.get('x-security-answer');
  if (headerAnswer) {
    return headerAnswer.trim();
  }

  if (ctx.request && !ctx.request.bodyUsed) {
    try {
      const body = (await ctx.request.clone().json()) as {
        securityAnswer?: unknown;
      };
      if (typeof body?.securityAnswer === 'string') {
        return body.securityAnswer.trim();
      }
    } catch {
      // Non-JSON payloads are handled by missing-answer check below.
    }
  }

  return '';
}

function createAuthInstance() {
  const { secret, baseURL, trustedOrigins } = resolveAuthConfig();
  const db = getDatabase();

  return betterAuth({
    secret,
    baseURL,
    trustedOrigins,
    database: drizzleAdapter(db, {
      provider: 'pg',
      schema: {
        user: schema.user,
        session: schema.session,
        account: schema.account,
        verification: schema.verification,
        jwks: schema.jwks,
      },
    }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
      requireEmailVerification: false,
    },
    user: {
      additionalFields: {
        role: {
          type: 'string',
          required: false,
          defaultValue: 'admin',
          input: false,
        },
        securityPhraseHash: {
          type: 'string',
          required: false,
          input: false,
          returned: false,
        },
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
      cookieCache: {
        enabled: true,
        maxAge: 60 * 5,
        strategy: 'jwt',
      },
    },
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path !== '/sign-in/email') return;

        const email =
          typeof ctx.body?.email === 'string'
            ? ctx.body.email.trim().toLowerCase()
            : '';
        const securityAnswer = await extractSecurityAnswer(ctx);

        if (!securityAnswer) {
          throw new APIError('BAD_REQUEST', {
            message: 'Security verification answer is required.',
          });
        }

        if (!email) {
          throw new APIError('UNAUTHORIZED', {
            message: 'Invalid email or password',
          });
        }

        const [foundUser] = await db
          .select({
            id: schema.user.id,
            securityPhraseHash: schema.user.securityPhraseHash,
          })
          .from(schema.user)
          .where(eq(schema.user.email, email))
          .limit(1);

        if (!foundUser?.securityPhraseHash) {
          throw new APIError('UNAUTHORIZED', {
            message: 'Invalid email or password',
          });
        }

        const isValidPhrase = await verifyPassword({
          hash: foundUser.securityPhraseHash,
          password: securityAnswer,
        });

        if (!isValidPhrase) {
          throw new APIError('UNAUTHORIZED', {
            message: 'Invalid email or password',
          });
        }
      }),
    },
    plugins: [
      jwt({
        sessionCookieCache: true,
        jwks: {
          keyPairConfig: {
            alg: 'EdDSA',
            crv: 'Ed25519',
          },
        },
        jwt: {
          issuer: baseURL,
          audience: baseURL,
          expirationTime: '15m',
          definePayload: ({ user, session }) => ({
            sub: user.id,
            email: user.email,
            name: user.name,
            role: (user as { role?: string }).role ?? 'admin',
            sessionId: session.id,
          }),
        },
      }),
      bearer(),
      nextCookies(),
    ],
  });
}

export type AuthInstance = ReturnType<typeof createAuthInstance>;

const globalForAuth = globalThis as unknown as {
  betterAuthInstance?: AuthInstance;
};

/**
 * Returns the lazily initialized Better Auth server instance so Next.js build
 * passes before runtime env vars are populated while enforcing strict checks at runtime.
 */
export function getAuth(): AuthInstance {
  if (!globalForAuth.betterAuthInstance) {
    globalForAuth.betterAuthInstance = createAuthInstance();
  }
  return globalForAuth.betterAuthInstance;
}
