import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/supabase/admin-auth';
import { getCaseStudies, getCaseStudyBySlug, createCaseStudy } from '@/lib/supabase/queries';
import { slugify } from '@/lib/utils';
import type { CaseStudy } from '@/types';
import { z } from 'zod';

const caseStudySchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2).optional(),
  category: z.string().min(1),
  description: z.string().optional(),
  short_description: z.string().nullable().optional(),
  image: z.string().nullable().optional(),
  video: z.string().nullable().optional(),
  meta_title: z.string().nullable().optional(),
  meta_description: z.string().nullable().optional(),
  og_image: z.string().nullable().optional(),
  published: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  const readAll = session && request.nextUrl.searchParams.get('all') === '1';
  const data = await getCaseStudies(!readAll);
  return NextResponse.json({ success: true, data });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validation = caseStudySchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid case study data', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const payload = validation.data;
    const slug = payload.slug || slugify(payload.title);

    const existing = await getCaseStudyBySlug(slug);
    if (existing) {
      return NextResponse.json(
        { success: false, error: 'A case study with this slug already exists' },
        { status: 409 }
      );
    }

    const result = await createCaseStudy({
      title: payload.title,
      slug,
      category: payload.category,
      description: payload.description || '',
      short_description: payload.short_description ?? null,
      image: payload.image ?? null,
      video: payload.video ?? null,
      content: { blocks: [] },
      meta_title: payload.meta_title ?? null,
      meta_description: payload.meta_description ?? null,
      og_image: payload.og_image ?? null,
      published: payload.published ?? false,
      published_at: payload.published ? new Date().toISOString() : null,
    } as Omit<CaseStudy, 'id' | 'created_at' | 'updated_at'>);

    if (!result.success || !result.data) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to create case study' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch (error) {
    console.error('Error creating case study:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create case study' },
      { status: 500 }
    );
  }
}
