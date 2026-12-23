import { PROFILE } from '../data/profile';

/**
 * Returns the canonical site URL configured in PROFILE.websiteUrl
 * (e.g. "https://boytone.org") so every page, PDF, and QR code displays it consistently.
 */
export function getSiteUrl(): string {
  return PROFILE.websiteUrl.replace(/\/+$/, '');
}

/**
 * Builds the full URL for a specific section anchor (e.g. "services" -> "https://boytone.org/#services").
 */
export function getSectionUrl(sectionId?: string): string {
  const base = getSiteUrl();
  if (!sectionId) {
    return base;
  }
  const cleanId = sectionId.replace(/^#/, '');
  return `${base}/#${cleanId}`;
}
