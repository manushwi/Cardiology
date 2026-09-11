type MediaType = 'instagram' | 'youtube';

export function extractYouTubeVideoId(input: string): string | null {
  const patterns = [
    /[?&]v=([A-Za-z0-9_-]{11})/,
    /youtube\.com\/(?:shorts|embed|live)\/([A-Za-z0-9_-]{11})/,
    /youtu\.be\/([A-Za-z0-9_-]{11})/,
    /^\s*([A-Za-z0-9_-]{11})\s*$/,
  ];
  for (const re of patterns) {
    const m = input.match(re);
    if (m?.[1]) return m[1];
  }
  return null;
}

export function toYouTubeEmbedUrl(input: string): string | null {
  if (typeof input !== 'string') return null;
  const s = input.trim();
  if (!s) return null;

  const id = extractYouTubeVideoId(s);
  if (id) return `https://www.youtube.com/embed/${id}`;
  return null;
}

export function toInstagramEmbedUrl(input: string): string | null {
  if (typeof input !== 'string') return null;
  const s = input.trim();
  if (!s) return null;

  const idMatch = s.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
  if (idMatch?.[1]) return `https://www.instagram.com/reel/${idMatch[1]}/embed/`;

  if (/^[A-Za-z0-9_-]{6,30}$/.test(s)) return `https://www.instagram.com/reel/${s}/embed/`;
  return null;
}

export function toEmbedUrl(input: string, type: MediaType): string | null {
  if (type === 'youtube') return toYouTubeEmbedUrl(input);
  return toInstagramEmbedUrl(input);
}
