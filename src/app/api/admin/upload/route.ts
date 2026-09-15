import { NextRequest, NextResponse } from 'next/server';
import ImageKit from 'imagekit';
import { getAdminUser } from '@/lib/supabase/admin';
import { addWatermark } from '@/lib/watermark';
import sharp from 'sharp';

async function isRasterImage(buffer: Buffer): Promise<boolean> {
  try {
    const metadata = await sharp(buffer).metadata();
    return Boolean(metadata.width && metadata.height) && metadata.format !== 'gif';
  } catch {
    return false;
  }
}

function getImageKit() {
  return new ImageKit({
    publicKey: process.env['IMAGEKIT_PUBLIC_KEY']!,
    privateKey: process.env['IMAGEKIT_PRIVATE_KEY']!,
    urlEndpoint: process.env['IMAGEKIT_URL_ENDPOINT']!,
  });
}

export async function POST(request: NextRequest) {
  const session = await getAdminUser();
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
    const contentType = request.headers.get('content-type') || '';
    let file: string | File;
    let fileName: string;
    let folder: string | undefined;

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const uploaded = formData.get('file');
      if (!(uploaded instanceof File)) {
        return NextResponse.json(
          { success: false, error: 'file is required (FormData)' },
          { status: 400 }
        );
      }
      file = uploaded;
      fileName = uploaded.name;
      folder = String(formData.get('folder') || 'admin');
    } else {
      const body = await request.json();
      const sentFileName = body.fileName;
      if (!body.file || !sentFileName) {
        return NextResponse.json(
          { success: false, error: 'file and fileName are required' },
          { status: 400 }
        );
      }
      file = body.file;
      fileName = sentFileName;
      folder = body.folder;
    }

    // Convert a File (FormData) to base64, or use the base64/data-URL string as-is
    let base64: string;
    if (file instanceof File) {
      const arrayBuffer = await file.arrayBuffer();
      base64 = Buffer.from(arrayBuffer).toString('base64');
    } else {
      base64 = String(file);
    }

    // Strip data URL prefix if present (data:image/webp;base64,....)
    const mimeMatch = base64.match(/^data:([^;]+);base64,(.*)$/);
    if (mimeMatch && mimeMatch[2]) {
      base64 = mimeMatch[2];
    }

    if (!/^[A-Za-z0-9+/=]+$/.test(base64)) {
      return NextResponse.json({ success: false, error: 'Invalid file payload' }, { status: 400 });
    }

    // Apply a watermark automatically before storing. Any decodable raster image
    // (gallery, certificates/awards, case studies, etc.) gets branded on every
    // upload; animated GIFs and non-image files pass through untouched. We probe
    // the bytes with sharp rather than trusting the client MIME header, which is
    // often empty or wrong.
    const inputBuffer = Buffer.from(base64, 'base64');
    let watermarked = false;
    if (await isRasterImage(inputBuffer)) {
      base64 = (await addWatermark(inputBuffer)).toString('base64');
      watermarked = true;
    }

    const safeName = String(fileName).replace(/[^a-zA-Z0-9._-]/g, '_');
    const safeFolder = folder ? `/${String(folder).replace(/^\/+|\/+$/g, '')}` : undefined;

    const imagekit = getImageKit();
    const result = await imagekit.upload({
      file: base64,
      fileName: safeName,
      ...(safeFolder ? { folder: safeFolder } : {}),
      // Tag marks the file as already watermarked so backfill runs can skip it
      ...(watermarked ? { tags: ['watermarked'] } : {}),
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
