import { NextRequest, NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/supabase/admin';
import {
  createReview,
  getPublishedReviews,
  getReviews,
  updateReview,
  deleteReview,
} from '@/lib/supabase/queries';
import { z } from 'zod';

const createReviewSchema = z.object({
  patient_name: z.string().min(2, 'Please enter your name'),
  condition: z.string().max(100).optional(),
  rating: z.number().int().min(1).max(5),
  quote: z.string().min(3, 'Please share your experience').max(2000),
  consent_granted: z.boolean().refine((val) => val === true, {
    message: 'Please grant consent for public display',
  }),
  contact_email: z.string().email().optional(),
});

const updateReviewSchema = z.object({
  patient_name: z.string().min(2).optional(),
  condition: z.string().max(100).nullable().optional(),
  rating: z.number().int().min(1).max(5).optional(),
  quote: z.string().min(3).optional(),
  consent_granted: z.boolean().optional(),
  contact_email: z.string().email().nullable().optional(),
  avatar_url: z.string().nullable().optional(),
  status: z.enum(['pending', 'published', 'rejected']).optional(),
  featured: z.boolean().optional(),
  sort_order: z.number().int().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const requestedStatus = searchParams.get('status');

    // Admin can filter by status; public always gets published only
    const session = await getAdminUser();

    if (session) {
      const { data, total } = await getReviews({
        status: (requestedStatus as 'pending' | 'published' | 'rejected') || undefined,
        page: parseInt(searchParams.get('page') || '1'),
        pageSize: parseInt(searchParams.get('pageSize') || '50'),
      });
      return NextResponse.json({ success: true, data, total });
    }

    const data = await getPublishedReviews();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch reviews' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = createReviewSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: validation.error.errors[0]?.message || 'Invalid review data',
          details: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const result = await createReview({
      ...validation.data,
      condition: validation.data.condition ?? null,
      contact_email: validation.data.contact_email ?? null,
    });

    if (!result.success || !result.data) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to submit review' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your review was submitted and will be published after review.',
      data: { id: result.data.id },
    });
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json({ success: false, error: 'Failed to submit review' }, { status: 500 });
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
      return NextResponse.json({ success: false, error: 'Review ID is required' }, { status: 400 });
    }

    const validation = updateReviewSchema.safeParse(updates);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid update data', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const result = await updateReview(id, validation.data);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to update review' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating review:', error);
    return NextResponse.json({ success: false, error: 'Failed to update review' }, { status: 500 });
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
      return NextResponse.json({ success: false, error: 'Review ID is required' }, { status: 400 });
    }

    const result = await deleteReview(id);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to delete review' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting review:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete review' }, { status: 500 });
  }
}
