import { NextRequest, NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/supabase/admin';
import { getAllSEOMetadata, setSEOMetadata, deleteSEOMetadata } from '@/lib/supabase/queries';
import type { SEOMetadata } from '@/types';
import { z } from 'zod';

const seoRowSchema = z.object({
  page_path: z.string().min(1),
  meta_title: z.string().nullable().optional(),
  meta_description: z.string().nullable().optional(),
  keywords: z.array(z.string()).optional(),
  og_image: z.string().nullable().optional(),
  og_title: z.string().nullable().optional(),
  og_description: z.string().nullable().optional(),
  canonical_url: z.string().nullable().optional(),
  is_indexable: z.boolean().optional(),
  structured_data: z.unknown().nullable().optional(),
});

export async function GET() {
  const session = await getAdminUser();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const data = await getAllSEOMetadata();
  return NextResponse.json({ success: true, data });
}

export async function PUT(request: NextRequest) {
  const session = await getAdminUser();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validation = seoRowSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid SEO metadata', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const result = await setSEOMetadata(validation.data as Omit<SEOMetadata, 'id' | 'updated_at'>);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to save SEO metadata' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving SEO metadata:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save SEO metadata' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getAdminUser();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validation = z
      .object({
        page_paths: z.array(z.string().min(1)).min(1).max(100),
      })
      .safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid delete request', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const result = await deleteSEOMetadata(validation.data.page_paths);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to delete SEO metadata' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting SEO metadata:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete SEO metadata' },
      { status: 500 }
    );
  }
}
