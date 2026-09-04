import type { User } from '@supabase/supabase-js';
import { createServerSupabaseClient } from './server';

export interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
}

/**
 * Determines whether a Supabase user is an admin.
 * Admin = user has app_metadata.role === 'admin'.
 * Role is set via: UPDATE auth.users SET raw_app_meta_data = jsonb_set(raw_app_meta_data, '{role}', '"admin"') WHERE email = '...';
 */
export function userIsAdmin(user: User): AdminUser | null {
  if (!user) return null;
  if (user.app_metadata?.['role'] !== 'admin') return null;
  return {
    id: user.id,
    email: user.email ?? '',
    name: (user.user_metadata?.['name'] as string | undefined) ?? null,
    role: 'admin',
  };
}

/**
 * Returns the currently authenticated Supabase user if they are an admin,
 * otherwise null.
 */
export async function getAdminUser(): Promise<AdminUser | null> {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;

  return userIsAdmin(user);
}

export async function isAdmin(): Promise<boolean> {
  const user = await getAdminUser();
  return user !== null;
}
