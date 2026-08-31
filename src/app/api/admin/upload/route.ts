import { NextRequest, NextResponse } from 'next/server';
import ImageKit from 'imagekit';
import { getAdminSession } from '@/lib/supabase/admin-auth';

function getImageKit() {
  return new ImageKit({
    publicKey: process.env['IMAGEKIT_PUBLIC_KEY']!,
    privateKey: process.env['IMAGEKIT_PRIVATE_KEY']!,
    urlEndpoint: process.env['IMAGEKIT_URL_ENDPOINT']!,
  });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  if (!process.env['IMAGEKIT_PRIVATE_KEY'] || !process.env['IMAGEKIT_URL_ENDPOINT']) {
    return NextResponse.json(
      { success: false, error: 'ImageKit is not configured' },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { file, fileName, folder } = body;

    if (!file || !fileName) {
      return NextResponse.json(
        { success: false, error: 'file and fileName are required' },
        { status: 400 }
      );
    }

    // Strip data URL prefix if present (data:image/webp;base64,....)
    let base64 = String(file);
    const mimeMatch = base64.match(/^data:([^;]+);base64,(.*)$/);
    if (mimeMatch && mimeMatch[2]) {
      base64 = mimeMatch[2];
    }

    if (!/^[A-Za-z0-9+/=]+$/.test(base64)) {
      return NextResponse.json({ success: false, error: 'Invalid file payload' }, { status: 400 });
    }

    const safeName = String(fileName).replace(/[^a-zA-Z0-9._-]/g, '_');
    const safeFolder = folder ? `/${String(folder).replace(/^\/+|\/+$/g, '')}` : undefined;

    const imagekit = getImageKit();
    const result = await imagekit.upload({
      file: base64,
      fileName: safeName,
      ...(safeFolder ? { folder: safeFolder } : {}),
    });

    return NextResponse.json({
      success: true,
      data: {
        url: result.url,
        fileId: result.fileId,
        name: result.name,
      },
    });
  } catch (error) {
    console.error('ImageKit upload error:', error);
    return NextResponse.json({ success: false, error: 'Upload failed' }, { status: 500 });
  }
}
