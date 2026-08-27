import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminCredentials, createAdminSession } from '@/lib/supabase/admin-auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, remember } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const admin = await verifyAdminCredentials(email, password);

    if (!admin) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    await createAdminSession(admin);

    return NextResponse.json({
      success: true,
      data: { admin: { id: admin.id, email: admin.email, name: admin.name, role: admin.role } },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const { destroyAdminSession } = await import('@/lib/supabase/admin-auth');
  await destroyAdminSession();
  return NextResponse.json({ success: true });
}