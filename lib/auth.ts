import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const COOKIE = 'tact_admin';

function token(): string | null {
  const pass = process.env.ADMIN_PASSWORD;
  if (!pass) return null;
  return createHmac('sha256', pass).update('tact-admin-v1').digest('hex');
}

export async function isAdmin(): Promise<boolean> {
  const expected = token();
  if (!expected) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value || value.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(value), Buffer.from(expected));
}

export async function signIn(password: string): Promise<boolean> {
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) return false;
  const expected = token();
  if (!expected) return false;
  (await cookies()).set(COOKIE, expected, {
    httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 12,
    secure: process.env.NODE_ENV === 'production'
  });
  return true;
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}
