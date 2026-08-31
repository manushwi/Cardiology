import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import { createServerSupabaseClientWithServiceRole } from './server';
import { randomBytes } from 'crypto';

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

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<AdminSession | null> {
  const supabase = await createServerSupabaseClientWithServiceRole();
  const { data, error } = await supabase
    .from('admins')
    .select('id, email, name, role, password_hash')
    .eq('email', email.toLowerCase().trim())
    .single();

  if (error || !data || !data.password_hash) return null;

  const valid = await bcrypt.compare(password, data.password_hash);
  if (!valid) return null;

  return { id: data.id, email: data.email, name: data.name, role: data.role };
}

export async function createAdmin(
  email: string,
  password: string,
  name: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createServerSupabaseClientWithServiceRole();
  const passwordHash = await bcrypt.hash(password, 10);

  const { error } = await supabase
    .from('admins')
    .insert({ email: email.toLowerCase().trim(), password_hash: passwordHash, name });

  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function requestPasswordReset(
  email: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createServerSupabaseClientWithServiceRole();
  const token = randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + 60 * 60 * 1000).toISOString();

  const { data, error } = await supabase
    .from('admins')
    .update({ password_reset_token: token, password_reset_expires: expires })
    .eq('email', email.toLowerCase().trim())
    .select('email')
    .single();

  if (error || !data) return { success: false, error: 'No admin found with that email' };
  return { success: true, error: undefined };
}

export async function resetPassword(
  token: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createServerSupabaseClientWithServiceRole();
  const passwordHash = await bcrypt.hash(newPassword, 10);

  const { error } = await supabase
    .from('admins')
    .update({
      password_hash: passwordHash,
      password_reset_token: null,
      password_reset_expires: null,
    })
    .eq('password_reset_token', token)
    .gt('password_reset_expires', new Date().toISOString());

  if (error) return { success: false, error: 'Invalid or expired reset token' };
  return { success: true };
}
