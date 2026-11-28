export const SUPPORTED_LOCALES = ['en', 'it'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export interface LocalizedLink {
  href: string;
  label: string;
  title: string;
}
