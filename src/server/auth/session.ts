import 'server-only';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAuth } from './index';

export interface AuthenticatedAdmin {
  id: string;
  name: string;
  email: string;
  role: string;
}

/**
 * Reads and verifies the current Better Auth session (cookie or JWT cookie cache).
 * Returns null when unauthenticated or not an admin.
 */
export async function getAdminSession(): Promise<AuthenticatedAdmin | null> {
  const requestHeaders = await headers();
  const sessionResult = await getAuth().api.getSession({
    headers: requestHeaders,
  });

  if (!sessionResult?.user) {
    return null;
  }

  const role =
    typeof sessionResult.user.role === 'string'
      ? sessionResult.user.role
      : 'admin';
  if (role !== 'admin') {
    return null;
  }

  return {
    id: sessionResult.user.id,
    name: sessionResult.user.name,
    email: sessionResult.user.email,
    role,
  };
}

/**
 * Server Component / Server Action guard that redirects unauthenticated users to `/login`.
 */
export async function requireAdminSession(): Promise<AuthenticatedAdmin> {
  const admin = await getAdminSession();
  if (!admin) {
    redirect('/login');
  }
  return admin;
}

/**
 * Route Handler guard supporting both Better Auth session cookies and `Authorization: Bearer <token>`.
 */
export async function requireApiAdmin(
  request: Request,
): Promise<AuthenticatedAdmin | null> {
  const auth = getAuth();
  const sessionResult = await auth.api.getSession({
    headers: request.headers,
  });

  if (sessionResult?.user) {
    const role =
      typeof sessionResult.user.role === 'string'
        ? sessionResult.user.role
        : 'admin';
    if (role !== 'admin') return null;

    return {
      id: sessionResult.user.id,
      name: sessionResult.user.name,
      email: sessionResult.user.email,
      role,
    };
  }

  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return null;
  }

  try {
    const verified = await auth.api.verifyJWT({
      body: { token },
    });
    const payload = verified?.payload;
    if (!payload?.sub || typeof payload.email !== 'string') {
      return null;
    }

    const role = typeof payload.role === 'string' ? payload.role : 'admin';
    if (role !== 'admin') {
      return null;
    }

    return {
      id: payload.sub,
      name: typeof payload.name === 'string' ? payload.name : 'CQ Admin',
      email: payload.email,
      role,
    };
  } catch {
    return null;
  }
}
