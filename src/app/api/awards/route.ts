import { NextRequest, NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/supabase/admin';
import {
  getAwards,
  getAwardById,
  createAward,
  updateAward,
  deleteAward,
} from '@/lib/supabase/queries';
import ImageKit from 'imagekit';
import { z } from 'zod';

function getImageKit() {
  return new ImageKit({
    publicKey: process.env['IMAGEKIT_PUBLIC_KEY']!,
    privateKey: process.env['IMAGEKIT_PRIVATE_KEY']!,
    urlEndpoint: process.env['IMAGEKIT_URL_ENDPOINT']!,
  });
}

const createAwardSchema = z.object({
  title: z.string().optional().default(''),
  description: z.string().optional().default(''),
  image_url: z.string().url(),
  sort_order: z.number().int().optional().default(0),
  published: z.boolean().optional().default(true),
  file_id: z.string().nullable().optional(),
});

const updateAwardSchema = z.object({
  id: z.string().uuid(),
  title: z.string().optional(),
  description: z.string().optional(),
  image_url: z.string().url().optional(),
  sort_order: z.number().int().optional(),
  published: z.boolean().optional(),
  file_id: z.string().nullable().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const session = await getAdminUser();
    const isAdmin = !!session;

    if (!isAdmin) {
      const awards = await getAwards(true);
      return NextResponse.json({ success: true, data: awards });
    }

    const searchParams = request.nextUrl.searchParams;
    const all = searchParams.get('all') === '1';

    const awards = await getAwards(!all);
    return NextResponse.json({ success: true, data: awards });
  } catch (error) {
    console.error('Error fetching awards:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch awards' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getAdminUser();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validation = createAwardSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid request data', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const result = await createAward(validation.data);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to create award' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch (error) {
    console.error('Error creating award:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create award' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getAdminUser();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validation = updateAwardSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid update data', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { id, ...updates } = validation.data;
    const result = await updateAward(id, updates);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to update award' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating award:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update award' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getAdminUser();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Award ID is required' },
        { status: 400 }
      );
    }

    const existing = await getAwardById(id);
    let imageKitError: string | undefined;
    if (existing?.file_id && process.env['IMAGEKIT_PRIVATE_KEY']) {
      try {
        const imagekit = getImageKit();
        await imagekit.deleteFile(existing.file_id);
      } catch (e) {
        imageKitError = e instanceof Error ? e.message : 'ImageKit delete failed';
      }
    }

    const result = await deleteAward(id);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to delete award' },
        { status: 500 }
      );
    }

    if (imageKitError) {
      console.error('ImageKit delete warning:', imageKitError);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting award:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete award' },
      { status: 500 }
    );
  }
}