import sharp from 'sharp';

const WATERMARK_TEXT = 'BISWAS HEART CARE';
const WATERMARK_ANGLE = -30;
const WATERMARK_DARK_OPACITY = 0.55;
const WATERMARK_LIGHT_OPACITY = 0.85;

export function watermarkPositions(width: number, height: number) {
  return [
    { x: width * 0.15, y: height * 0.15 },
    { x: width * 0.85, y: height * 0.15 },
    { x: width * 0.5, y: height * 0.5 },
    { x: width * 0.15, y: height * 0.85 },
    { x: width * 0.85, y: height * 0.85 },
  ];
}

export function watermarkFontSize(width: number): number {
  return Math.min(56, Math.max(22, Math.round(width / 60)));
}

function textElement(
  x: number,
  y: number,
  fontSize: number,
  fill: string,
  opacity: number,
  dx = 0,
  dy = 0
): string {
  return (
    `<text x="${x + dx}" y="${y + dy}" font-size="${fontSize}" font-family="Arial,sans-serif" font-weight="bold" ` +
    `fill="${fill}" opacity="${opacity}" transform="rotate(${WATERMARK_ANGLE} ${x} ${y})" text-anchor="middle">${WATERMARK_TEXT}</text>`
  );
}

export function buildWatermarkSvg(width: number, height: number): string {
  const fontSize = watermarkFontSize(width);
  const lines: string[] = [];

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

export async function addWatermark(imageBuffer: Buffer): Promise<Buffer> {
  const metadata = await sharp(imageBuffer).metadata();
  const width = metadata.width || 1200;
  const height = metadata.height || 800;

  const watermarkSvg = Buffer.from(buildWatermarkSvg(width, height));

  return sharp(imageBuffer)
    .composite([{ input: watermarkSvg, top: 0, left: 0 }])
    .toBuffer();
}
