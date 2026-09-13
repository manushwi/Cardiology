import type { SEOMetadata } from '@/types';

export const TITLE_MIN = 30;
export const TITLE_MAX = 60;
export const DESC_MIN = 70;
export const DESC_MAX = 160;
export const KEYWORD_TARGET = 3;

export type SeoIssueLevel = 'error' | 'warning';

export interface SeoIssue {
  field: string;
  label: string;
  message: string;
  level: SeoIssueLevel;
}

export interface SeoScore {
  score: number;
  earned: number;
  available: number;
  issues: SeoIssue[];
}

const isNonEmpty = (v: unknown): boolean => typeof v === 'string' && v.trim().length > 0;

function isHttpUrl(v: string | null | undefined): boolean {
  if (!v) return false;
  try {
    const url = new URL(v);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Structured data is healthy when it parses to a non-empty object that
 * declares a schema.org @type (or a @graph carrying @type entries).
 */
function structuredDataValid(v: unknown): boolean {
  let parsed: unknown = v;
  if (typeof v === 'string') {
    try {
      parsed = JSON.parse(v);
    } catch {
      return false;
    }
  }
  if (!parsed || typeof parsed !== 'object') return false;
  const value = parsed as Record<string, unknown>;
  const entries = Array.isArray(value['@graph']) ? (value['@graph'] as unknown[]) : [value];
  return entries.some((entry) => {
    if (!entry || typeof entry !== 'object') return false;
    const e = entry as Record<string, unknown>;
    return isNonEmpty(e['@type']);
  });
}

export function structuredDataIsValid(v: unknown): boolean {
  return structuredDataValid(v);
}

function titleHasKeyword(title: string | null | undefined, keywords: string[]): boolean {
  if (!title || !title.trim() || keywords.length === 0) return false;
  const t = title.toLowerCase();
  const significant = (word: string) => word.length >= 4;
  return keywords.some((k) => {
    if (!isNonEmpty(k)) return false;
    const phrase = k.toLowerCase();
    if (t.includes(phrase)) return true;
    // A phrase like "cardiologist kolkata" normally appears split across the
    // title; count it when its key words are present.
    const words = phrase.split(/\s+/).filter(significant);
    return words.length > 0 && words.some((w) => t.includes(w));
  });
}

/**
 * Audits one page's SEO metadata into a weighted 0-100 score plus a list of
 * actionable issues. Missing/empty values are errors; weak lengths or thin
 * keyword/title alignment are warnings.
 */
export function auditSeoRow(row: SEOMetadata | null): SeoScore {
  const title = row?.meta_title ?? null;
  const description = row?.meta_description ?? null;
  const keywords = row?.keywords ?? [];
  const ogTitle = row?.og_title ?? null;
  const ogDescription = row?.og_description ?? null;
  const ogImage = row?.og_image ?? null;
  const canonical = row?.canonical_url ?? null;
  const structured = structuredDataValid(row?.structured_data);

  const issues: SeoIssue[] = [];
  let earned = 0;

  // Meta title (20) — presence + healthy length
  if (title && title.trim()) {
    earned += 15;
    const len = title.length;
    if (len >= TITLE_MIN && len <= TITLE_MAX) {
      earned += 5;
    } else if (len < TITLE_MIN) {
      earned += 2;
      issues.push({
        field: 'meta_title',
        label: 'Meta Title',
        message: `Title is ${len} chars — aim for ${TITLE_MIN}-${TITLE_MAX} so it isn't truncated in search results.`,
        level: 'warning',
      });
    } else {
      issues.push({
        field: 'meta_title',
        label: 'Meta Title',
        message: `Title is ${len} chars — over ${TITLE_MAX} may get cut off in search results.`,
        level: 'warning',
      });
    }
  } else {
    issues.push({
      field: 'meta_title',
      label: 'Meta Title',
      message: 'Add a meta title (50-60 characters works best).',
      level: 'error',
    });
  }

  // Meta description (20) — presence + healthy length
  if (description && description.trim()) {
    earned += 15;
    const len = description.length;
    if (len >= DESC_MIN && len <= DESC_MAX) {
      earned += 5;
    } else if (len < DESC_MIN) {
      issues.push({
        field: 'meta_description',
        label: 'Meta Description',
        message: `Description is ${len} chars — aim for ${DESC_MIN}-${DESC_MAX}.`,
        level: 'warning',
      });
    } else {
      issues.push({
        field: 'meta_description',
        label: 'Meta Description',
        message: `Description is ${len} chars — over ${DESC_MAX} may be truncated.`,
        level: 'warning',
      });
    }
  } else {
    issues.push({
      field: 'meta_description',
      label: 'Meta Description',
      message: 'Add a meta description (120-160 characters reads best).',
      level: 'error',
    });
  }

  // Keywords (10) — present + decent coverage
  const cleanKeywords = keywords.filter(isNonEmpty);
  if (cleanKeywords.length >= 1) {
    earned += 5;
    if (cleanKeywords.length >= KEYWORD_TARGET) {
      earned += 5;
    } else {
      issues.push({
        field: 'keywords',
        label: 'Keywords',
        message: `Only ${cleanKeywords.length} keyword(s) — add at least ${KEYWORD_TARGET} relevant keywords.`,
        level: 'warning',
      });
    }
  } else {
    issues.push({
      field: 'keywords',
      label: 'Keywords',
      message: 'Add keywords so search engines understand what the page is about.',
      level: 'warning',
    });
  }

  // Open Graph (10) — title + description
  if (isNonEmpty(ogTitle)) {
    earned += 5;
  } else {
    issues.push({
      field: 'og_title',
      label: 'OG Title',
      message: 'Add an OG title so social shares look polished.',
      level: 'warning',
    });
  }
  if (isNonEmpty(ogDescription)) {
    earned += 5;
  } else {
    issues.push({
      field: 'og_description',
      label: 'OG Description',
      message: 'Add an OG description for the social share card.',
      level: 'warning',
    });
  }

  // OG image (10)
  if (isHttpUrl(ogImage)) {
    earned += 10;
  } else {
    issues.push({
      field: 'og_image',
      label: 'OG Image',
      message: isNonEmpty(ogImage)
        ? 'OG image should be a full http(s) URL.'
        : 'Set an OG image so shares render a preview card.',
      level: 'error',
    });
  }

  // Canonical (10)
  if (isHttpUrl(canonical)) {
    earned += 10;
  } else {
    issues.push({
      field: 'canonical_url',
      label: 'Canonical',
      message: isNonEmpty(canonical)
        ? 'Canonical should be a full http(s) URL pointing at the page.'
        : 'Add a canonical URL to prevent duplicate-content dilution.',
      level: 'error',
    });
  }

  // Structured data (10)
  if (structured) {
    earned += 10;
  } else {
    const hasContent =
      row?.structured_data != null &&
      (typeof row.structured_data === 'string'
        ? row.structured_data.trim().length > 0
        : Object.keys(row.structured_data as object).length > 0);
    issues.push({
      field: 'structured_data',
      label: 'Structured Data',
      message: hasContent
        ? 'Structured data must be valid JSON-LD that declares an @type.'
        : 'Add JSON-LD structured data (e.g. MedicalProcedure / FAQ) to qualify for rich results.',
      level: 'warning',
    });
  }

  // Title keyword alignment (10)
  if (titleHasKeyword(title, cleanKeywords)) {
    earned += 10;
  } else if (cleanKeywords.length > 0) {
    issues.push({
      field: 'meta_title',
      label: 'Title Keyword',
      message: 'Work your primary keyword into the meta title for better relevance.',
      level: 'warning',
    });
  }

  const available = 100;
  return {
    score: Math.max(0, Math.min(100, Math.round((earned / available) * 100))),
    earned,
    available,
    issues,
  };
}
