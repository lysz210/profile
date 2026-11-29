import { createRouter, createWebHistory } from 'vue-router';
import { i18n } from '../i18n';
import { SUPPORTED_LOCALES, type SupportedLocale } from '../i18n/types';
import Cv from '../pages/cv.vue';

const DEFAULT_LOCALE: SupportedLocale = 'en';

// Generates `'en|it'` automatically from SUPPORTED_LOCALES
const localePattern = SUPPORTED_LOCALES.join('|');

function isSupportedLocale(value: unknown): value is SupportedLocale {
  return (
    typeof value === 'string' &&
    SUPPORTED_LOCALES.includes(value as SupportedLocale)
  );
}

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      // Matches `/`, `/en`, or `/it`
      path: `/:locale(${localePattern})?`,
      name: 'cv-print',
      component: Cv,
    },
  ],
});

router.beforeEach((to) => {
  const param = to.params.locale;
  const locale = isSupportedLocale(param) ? param : DEFAULT_LOCALE;
  i18n.global.locale.value = locale;
});
