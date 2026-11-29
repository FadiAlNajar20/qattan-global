/**
 * Locale configuration with no runtime dependencies.
 *
 * Kept separate from `i18n.ts` (which bundles the dictionaries) so the
 * Cloudflare Pages Function in `functions/` can share it cheaply.
 */
export const locales = ["en", "ar"] as const;

export type SupportedLocale = (typeof locales)[number];

export const defaultLocale: SupportedLocale = "en";
