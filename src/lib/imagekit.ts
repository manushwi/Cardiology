export const IMAGEKIT_URL_ENDPOINT =
  process.env['NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT'] || 'https://ik.imagekit.io/saurabhbiswas/';

interface ImageKitOptions {
  w?: number;
  h?: number;
  q?: number;
  format?: 'webp' | 'avif' | 'auto' | 'gif';
  crop?: boolean;
}

/**
 * Builds an ImageKit URL for the given path (relative to the endpoint root).
 * ImageKit transforms are appended via the `tr` query parameter. GIFs are
 * served as-is (no f-auto) so animation is preserved.
 *
 * @example
 *   imagekitUrl('procedures/rota-ablation-atherectomy.gif', { q: 80 })
 *   // https://ik.imagekit.io/saurabhbiswas/procedures/rota-ablation-atherectomy.gif?tr=q-80
 */
export function imagekitUrl(path: string, options: ImageKitOptions = {}) {
  const base = `${IMAGEKIT_URL_ENDPOINT}${path.replace(/^\/+/, '')}`;
  const tr: string[] = [];

  if (options.w) tr.push(`w-${options.w}`);
  if (options.h) tr.push(`h-${options.h}`);
  if (options.q) tr.push(`q-${options.q}`);
  if (options.format && options.format !== 'gif') tr.push(`f-${options.format}`);
  if (options.crop && (options.w || options.h)) tr.push('c-main');

  return tr.length ? `${base}?tr=${tr.join(',')}` : base;
}

export const IMAGES = {
  landing: imagekitUrl('assets/landing.png'),
  logo: imagekitUrl('assets/logo-only.jpeg'),
} as const;

export const PROCEDURE_IMAGES: Record<string, string> = {
  'complex-coronary-angioplasty': imagekitUrl('procedures/complex-coronary-angioplasty.gif'),
  'pacemaker-implantation': imagekitUrl('procedures/pacemaker-implantation.gif'),
  'icd-crtd-implantation': imagekitUrl('procedures/icd-crtd-implantation.gif'),
  'tavi-tavr': imagekitUrl('procedures/tavi-tavr.gif'),
  'asd-vsd-pda-closure': imagekitUrl('procedures/asd-vsd-pda-closure.gif'),
  'radial-coronary-angiography': imagekitUrl('procedures/radial-coronary-angiography.gif'),
  'rota-ablation-atherectomy': imagekitUrl('procedures/rota-ablation-atherectomy.gif'),
  'peripheral-angioplasty': imagekitUrl('procedures/peripheral-angioplasty.gif'),
  'structural-heart-treatment': imagekitUrl('procedures/structural-heart-treatment.gif'),
};
