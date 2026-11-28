import { createI18n } from 'vue-i18n';

import { SUPPORTED_LOCALES } from './types';
import type { SupportedLocale } from './types';

export const i18n = createI18n({
  legacy: false,
  locale: 'en' satisfies SupportedLocale,
  fallbackLocale: 'en' satisfies SupportedLocale,
  availableLocales: [...SUPPORTED_LOCALES],
  messages: {
    en: {},
    it: {},
  },
});
