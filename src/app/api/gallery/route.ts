import { NextRequest, NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/supabase/admin';
import {
  getGalleryImages,
  getGalleryImageById,
  getFeaturedGalleryImages,
  createGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
  reorderGalleryImages,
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

const createGallerySchema = z.object({
  title: z.string().optional().default(''),
  description: z.string().optional().default(''),
  image_url: z.string().url(),
  category: z.string().optional().default('general'),
  sort_order: z.number().int().optional().default(0),
  published: z.boolean().optional().default(false),
  featured: z.boolean().optional().default(false),
  file_id: z.string().nullable().optional(),
});

const updateGallerySchema = z.object({
  id: z.string().uuid(),
  title: z.string().optional(),
  description: z.string().optional(),
  image_url: z.string().url().optional(),
  category: z.string().optional(),
  sort_order: z.number().int().optional(),
  published: z.boolean().optional(),
  featured: z.boolean().optional(),
  file_id: z.string().nullable().optional(),
});

const reorderSchema = z.object({
  items: z.array(z.object({ id: z.string().uuid(), sort_order: z.number().int() })),
});

export async function GET(request: NextRequest) {
  try {
    const session = await getAdminUser();
    const isAdmin = !!session;

    if (!isAdmin) {
      const images = await getGalleryImages(true);
      return NextResponse.json({ success: true, data: images });
    }

    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category') || undefined;
    const all = searchParams.get('all') === '1';
    const featured = searchParams.get('featured') === '1';

    if (featured) {
      const images = await getFeaturedGalleryImages();
      return NextResponse.json({ success: true, data: images });
    }

    let images = await getGalleryImages(!all);

    if (category) {
      images = images.filter((img) => img.category === category);
    }

    return NextResponse.json({ success: true, data: images });
  } catch (error) {
    console.error('Error fetching gallery images:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch gallery images' },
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
    const validation = createGallerySchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid request data', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const result = await createGalleryImage(validation.data);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to create gallery image' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch (error) {
    console.error('Error creating gallery image:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create gallery image' },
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

    if (body.items && Array.isArray(body.items)) {
      const validation = reorderSchema.safeParse(body);
      if (!validation.success) {
        return NextResponse.json(
          { success: false, error: 'Invalid reorder data', details: validation.error.flatten() },
          { status: 400 }
        );
      }
      const result = await reorderGalleryImages(validation.data.items);
      if (!result.success) {
        return NextResponse.json(
          { success: false, error: result.error || 'Failed to reorder' },
          { status: 500 }
        );
      }
      return NextResponse.json({ success: true });
    }

    const validation = updateGallerySchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid update data', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { id, ...updates } = validation.data;
    const result = await updateGalleryImage(id, updates);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to update gallery image' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating gallery image:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update gallery image' },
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
        { success: false, error: 'Image ID is required' },
        { status: 400 }
      );
    }

    const existing = await getGalleryImageById(id);
    let imageKitError: string | undefined;
    if (existing?.file_id && process.env['IMAGEKIT_PRIVATE_KEY']) {
      try {
        const imagekit = getImageKit();
        await imagekit.deleteFile(existing.file_id);
      } catch (e) {
        imageKitError = e instanceof Error ? e.message : 'ImageKit delete failed';
      }
    }

    const result = await deleteGalleryImage(id);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to delete gallery image' },
        { status: 500 }
      );
    }

    if (imageKitError) {
      console.error('ImageKit delete warning:', imageKitError);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting gallery image:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete gallery image' },
      { status: 500 }
    );
  }
}
