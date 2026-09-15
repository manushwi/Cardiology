import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';
import ImageKit from 'imagekit';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    const key = m[1];
    let value = m[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}
loadEnv();

const WATERMARK_TEXT = 'BISWAS HEART CARE';
const WATERMARK_ANGLE = -30;
const WATERMARK_DARK_OPACITY = 0.4;
const WATERMARK_LIGHT_OPACITY = 0.7;

function watermarkPositions(width, height) {
  return [
    { x: width * 0.15, y: height * 0.15 },
    { x: width * 0.85, y: height * 0.15 },
    { x: width * 0.5, y: height * 0.5 },
    { x: width * 0.15, y: height * 0.85 },
    { x: width * 0.85, y: height * 0.85 },
  ];
}

function watermarkFontSize(width) {
  return Math.min(56, Math.max(22, Math.round(width / 60)));
}

function textElement(x, y, fontSize, fill, opacity, dx = 0, dy = 0) {
  return (
    `<text x="${x + dx}" y="${y + dy}" font-size="${fontSize}" font-family="Arial,sans-serif" font-weight="bold" ` +
    `fill="${fill}" opacity="${opacity}" transform="rotate(${WATERMARK_ANGLE} ${x} ${y})" text-anchor="middle">${WATERMARK_TEXT}</text>`
  );
}

function buildWatermarkSvg(width, height) {
  const fontSize = watermarkFontSize(width);
  const lines = [];
  for (const { x, y } of watermarkPositions(width, height)) {
    // Dark layer with a slight offset acts as a shadow/edge on light
    // backgrounds; the light layer carries the text on dark photos. Together
    // they stay readable on certificates (white) and gallery shots (dark).
    lines.push(
      textElement(x, y, fontSize, 'rgba(10,10,10,1)', WATERMARK_DARK_OPACITY, 1, 1),
      textElement(x, y, fontSize, 'rgba(255,255,255,1)', WATERMARK_LIGHT_OPACITY)
    );
  }
  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${lines.join('')}</svg>`;
}

async function addWatermark(buffer) {
  const metadata = await sharp(buffer).metadata();
  const width = metadata.width || 1200;
  const height = metadata.height || 800;
  const wm = Buffer.from(buildWatermarkSvg(width, height));
  return sharp(buffer).composite([{ input: wm, top: 0, left: 0 }]).toBuffer();
}

// Because the watermark is sparse (5 spots) and semi-transparent, a whole-image
// mean difference is too small to tell a clean image from an already-watermarked
// one. Instead we compare only the regions where the watermark text is drawn:
// a clean image shows a big change there, a watermarked one barely changes.
async function regionMeanAbsDiff(a, b, width, height) {
  const fontSize = watermarkFontSize(width);
  const box = Math.round(fontSize * 6);
  let sum = 0;
  let count = 0;

  for (const { x, y } of watermarkPositions(width, height)) {
    const left = Math.floor(x - box / 2);
    const top = Math.floor(y - box / 2);
    if (left < 0 || top < 0 || left + box > width || top + box > height) {
      const l = Math.max(0, left);
      const t = Math.max(0, top);
      const w = Math.min(box, width - l);
      const h = Math.min(box, height - t);
      const [ra, rb] = await Promise.all([
        sharp(a).extract({ left: l, top: t, width: w, height: h }).raw().toBuffer(),
        sharp(b).extract({ left: l, top: t, width: w, height: h }).raw().toBuffer(),
      ]);
      for (let i = 0; i < ra.length; i += 1) sum += Math.abs(ra[i] - rb[i]);
      count += ra.length;
      continue;
    }
    const [ra, rb] = await Promise.all([
      sharp(a).extract({ left, top, width: box, height: box }).raw().toBuffer(),
      sharp(b).extract({ left, top, width: box, height: box }).raw().toBuffer(),
    ]);
    for (let i = 0; i < ra.length; i += 1) sum += Math.abs(ra[i] - rb[i]);
    count += ra.length;
  }

  return count ? sum / count : 0;
}

async function isWatermarked(buffer) {
  const metadata = await sharp(buffer).metadata();
  const width = metadata.width || 1200;
  const height = metadata.height || 800;
  const wm = await addWatermark(buffer);
  // A clean image changes a lot where the watermark lands; an already-watermarked
  // image barely changes (double overlay). Threshold keeps it idempotent.
  return (await regionMeanAbsDiff(buffer, wm, width, height)) < 1.0;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ikPublic = process.env.IMAGEKIT_PUBLIC_KEY;
const ikPrivate = process.env.IMAGEKIT_PRIVATE_KEY;
const ikEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;

if (!supabaseUrl || !supabaseKey || !ikPublic || !ikPrivate || !ikEndpoint) {
  console.error('Missing required env vars (Supabase + ImageKit).');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);
const imagekit = new ImageKit({ publicKey: ikPublic, privateKey: ikPrivate, urlEndpoint: ikEndpoint });

const FORCE = process.env.FORCE === '1';

const ROW_ID = process.argv[3] || '';
const TABLES = [
  { table: 'gallery_images', folder: 'gallery' },
  { table: 'awards', folder: 'certificates' },
].filter((t) => !process.argv[2] || t.table === process.argv[2]);

let ok = 0;
let skipped = 0;
let failed = 0;

async function processRow({ table, folder }, row) {
  const { id, image_url: imageUrl, file_id: oldFileId } = row;
  if (!imageUrl) {
    skipped += 1;
    console.log(`[skip] ${table}/${id} no image_url`);
    return;
  }

  // Deterministic idempotency: files we uploaded already carry a
  // 'watermarked' tag. Skip them without downloading (the old pixel
  // heuristic is too weak to distinguish a light watermark reliably).
  if (oldFileId) {
    try {
      const details = await imagekit.getFileDetails(oldFileId);
      const tags = details?.tags || [];
      if (tags.includes('watermarked')) {
        skipped += 1;
        console.log(`[skip] ${table}/${id} already watermarked (tag)`);
        return;
      }
    } catch {
      // File detail lookup failed; fall through to the pixel check below
    }
  }

  const urlNoQuery = imageUrl.split('?')[0];
  const fileName = decodeURIComponent(urlNoQuery.split('/').pop() || `image-${id}.jpg`);

  try {
    console.log(`[work] ${table}/${id} downloading...`);
    const response = await fetch(imageUrl, { signal: AbortSignal.timeout(60000) });
    if (!response.ok) throw new Error(`download ${response.status}`);
    const original = Buffer.from(await response.arrayBuffer());

    if (!FORCE && await isWatermarked(original)) {
      skipped += 1;
      console.log(`[skip] ${table}/${id} already watermarked`);
      return;
    }

    const watermarked = await addWatermark(original);

    const upload = await imagekit.upload({
      file: watermarked.toString('base64'),
      fileName,
      folder: `/${folder}`,
      tags: ['watermarked'],
    });

    const { error: updateError } = await supabase
      .from(table)
      .update({ image_url: upload.url, file_id: upload.fileId })
      .eq('id', id);

    if (updateError) throw updateError;

    if (oldFileId) {
      try {
        await imagekit.deleteFile(oldFileId);
        console.log(`[deleted-old] ${table}/${id} ${oldFileId}`);
      } catch (e) {
        console.log(`[warn] could not delete old file ${oldFileId}: ${e.message}`);
      }
    }

    ok += 1;
    console.log(`[ok] ${table}/${id} -> ${fileName} (${(watermarked.length / 1024).toFixed(0)}KB)`);
  } catch (e) {
    failed += 1;
    console.error(`[fail] ${table}/${id}: ${e.message}`);
  }
}

(async () => {
  for (const t of TABLES) {
    const { data, error } = await supabase.from(t.table).select('id, image_url, file_id');
    if (error) {
      console.error(`Query error on ${t.table}:`, error.message);
      continue;
    }
    console.log(`\n=== ${t.table}: ${data.length} rows ===`);
    for (const row of data) {
      if (ROW_ID && !row.id.startsWith(ROW_ID)) continue;
      await processRow(t, row);
    }
  }
  console.log(`\nDone. ok=${ok} skipped=${skipped} failed=${failed}`);
  process.exit(failed > 0 ? 1 : 0);
})();