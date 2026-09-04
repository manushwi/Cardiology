import { redirect } from 'next/navigation';
import { getAdminUser } from '@/lib/supabase/admin';
import AdminSidebar from '@/components/admin/layout/AdminSidebar';

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getAdminUser();

  if (!admin) {
    redirect('/admin/login');
  }

  return <AdminSidebar>{children}</AdminSidebar>;
}
