import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/supabase/admin-auth';
import { updateCaseStudy, deleteCaseStudy } from '@/lib/supabase/queries';
import { slugify } from '@/lib/utils';
import { z } from 'zod';

const caseStudyUpdateSchema = z.object({
  title: z.string().min(2).optional(),
  slug: z.string().min(2).optional(),
  category: z.string().min(1).optional(),
  description: z.string().optional(),
  short_description: z.string().nullable().optional(),
  image: z.string().nullable().optional(),
  video: z.string().nullable().optional(),
  meta_title: z.string().nullable().optional(),
  meta_description: z.string().nullable().optional(),
  og_image: z.string().nullable().optional(),
  published: z.boolean().optional(),
});

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Case study ID is required' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const validation = caseStudyUpdateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid case study data' },
        { status: 400 }
      );
    }

    const updates: Record<string, unknown> = { ...validation.data };
    if (updates['slug']) updates['slug'] = slugify(String(updates['slug']));

    const result = await updateCaseStudy(id, updates);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to update case study' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating case study:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update case study' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Case study ID is required' },
        { status: 400 }
      );
    }

    const result = await deleteCaseStudy(id);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to delete case study' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting case study:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete case study' },
      { status: 500 }
    );
  }
}
