/**
 * Centralized Site Configuration
 *
 * Reads values dynamically from environment variables with safe defaults.
 * Update NEXT_PUBLIC_SITE_URL or NEXT_PUBLIC_SITE_NAME in .env to change the website domain or branding.
 */

export const SITE_NAME: string =
  process.env.NEXT_PUBLIC_SITE_NAME || 'Pavitra Industries';

export const SITE_URL: string = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://pavitra-industries-flax.vercel.app'
).replace(/\/+$/, '');

export const SITE_PHONE: string =
  process.env.NEXT_PUBLIC_SITE_PHONE || '+91 97249 25394';

export const SITE_EMAIL: string =
  process.env.NEXT_PUBLIC_SITE_EMAIL || 'salespavitramotor@gmail.com';

export const BROCHURE_URL: string =
  process.env.NEXT_PUBLIC_BROCHURE_URL ||
  `${SITE_URL}/wp-content/uploads/2025/07/PAVITRA-BROUCH.pdf`;

export const VIDEO_URL: string =
  process.env.NEXT_PUBLIC_VIDEO_URL ||
  `${SITE_URL}/wp-content/uploads/2025/06/WhatsApp-Video-2025-06-20-at-12.41.51_af34fee7.mp4`;

/**
 * Generates an absolute, canonical URL using the centralized SITE_URL.
 * Supports paths with or without leading slashes.
 */
export function getAbsoluteUrl(path: string = ''): string {
  if (!path) return `${SITE_URL}/`;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}
