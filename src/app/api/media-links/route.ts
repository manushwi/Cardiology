import { NextRequest, NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/supabase/admin';
import {
  getMediaLinks,
  getAllMediaLinks,
  createMediaLink,
  updateMediaLink,
  deleteMediaLink,
} from '@/lib/supabase/queries';
import { z } from 'zod';

const createMediaLinkSchema = z.object({
  type: z.enum(['instagram', 'youtube']),
  url: z.string().url('Please enter a valid URL'),
  caption: z.string().min(1, 'Caption is required').max(200),
  sort_order: z.number().int().optional().default(0),
  published: z.boolean().optional().default(true),
});

const updateMediaLinkSchema = z.object({
  type: z.enum(['instagram', 'youtube']).optional(),
  url: z.string().url().optional(),
  caption: z.string().min(1).max(200).optional(),
  sort_order: z.number().int().optional(),
  published: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const typeParam = searchParams.get('type');
    const type = typeParam === 'instagram' || typeParam === 'youtube' ? typeParam : undefined;

    const session = await getAdminUser();

    if (session) {
      const data = await getAllMediaLinks(type);
      return NextResponse.json({ success: true, data });
    }

    const data = await getMediaLinks(type);
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching media links:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch media links' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const session = await getAdminUser();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validation = createMediaLinkSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: validation.error.errors[0]?.message || 'Invalid media link data',
          details: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const result = await createMediaLink(validation.data);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to create media link' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch (error) {
    console.error('Error creating media link:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create media link' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const session = await getAdminUser();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Media link ID is required' },
        { status: 400 }
      );
    }

    const validation = updateMediaLinkSchema.safeParse(updates);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid update data', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const result = await updateMediaLink(id, validation.data);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to update media link' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating media link:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update media link' },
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
    const { searchParams } = request.nextUrl;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Media link ID is required' },
        { status: 400 }
      );
    }

    const result = await deleteMediaLink(id);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to delete media link' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting media link:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete media link' },
      { status: 500 }
    );
  }
}
