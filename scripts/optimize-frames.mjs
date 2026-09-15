// Re-encode the mobile scroll-animation frames into leaner progressive JPEGs.
// Originals are never touched — output goes to a new folder so paths can be
// swapped back easily if needed.
//
// Usage: node scripts/optimize-frames.mjs
//
// The stored mobile frames are 2560px wide but the canvas draws them at ≤2x
// DPR on a ~430px-wide portrait screen, so 1280px is more than enough and
// roughly halves the download size. Desktop frames are left untouched at
// 1920px (recompressing them barely changed their size and risks artifacts).

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const QUALITY = 75;
const job = {
  src: 'public/assets/scroll animation mobile new',
  out: 'public/assets/scroll-animation-mobile-web',
  width: 1280,
};

fs.mkdirSync(job.out, { recursive: true });
const files = fs
  .readdirSync(job.src)
  .filter((f) => /\.jpg$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

let before = 0;
let after = 0;

for (let i = 0; i < files.length; i++) {
  const file = files[i];
  const srcPath = path.join(job.src, file);
  const outPath = path.join(job.out, file);
  before += fs.statSync(srcPath).size;

  const buf = await sharp(srcPath)
    .resize({ width: job.width, withoutEnlargement: true })
    .jpeg({ quality: QUALITY, progressive: true, mozjpeg: true })
    .toBuffer();
  fs.writeFileSync(outPath, buf);
  after += buf.length;

  const text = `${job.out}  ${i + 1}/${files.length}  ${(after / 1048576).toFixed(1)}MB`;
  process.stdout.write(`\r${text}${' '.repeat(20)}`);
}

process.stdout.write('\n');
console.log(`${job.out}: ${(before / 1048576).toFixed(1)}MB -> ${(after / 1048576).toFixed(1)}MB (-${Math.round((1 - after / before) * 100)}%)`);