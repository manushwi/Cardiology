import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { createServerSupabaseClient, createServerSupabaseClientWithServiceRole } from './server';

const JWT_SECRET = new TextEncoder().encode(process.env['ADMIN_JWT_SECRET']!);
const COOKIE_NAME = process.env['ADMIN_COOKIE_NAME'] || 'nanobot_admin_session';
const COOKIE_DOMAIN = process.env['ADMIN_COOKIE_DOMAIN'] || 'localhost';

export interface AdminSession {
  id: string;
  email: string;
  name: string | null;
  role: string;
}

export async function createAdminSession(admin: AdminSession): Promise<string> {
  const token = await new SignJWT({ ...admin })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET);

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env['NODE_ENV'] === 'production',
    sameSite: 'lax',
    domain: COOKIE_DOMAIN === 'localhost' ? undefined : COOKIE_DOMAIN,
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return token;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as AdminSession;
  } catch {
    return null;
  }
}

export async function destroyAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function verifyAdminCredentials(email: string, password: string): Promise<AdminSession | null> {
  // Use mock data for demo
  const { mockVerifyAdminCredentials } = await import('@/lib/mock-data');
  return mockVerifyAdminCredentials(email, password);
}

export async function createAdmin(email: string, password: string, name: string): Promise<{ success: boolean; error?: string }> {
  // For demo, just return success
  return { success: true };
}

export async function requestPasswordReset(email: string): Promise<{ success: boolean; error?: string }> {
  // For demo, just return success
  return { success: true };
}

export async function resetPassword(token: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
  // For demo, just return success
  return { success: true };
}