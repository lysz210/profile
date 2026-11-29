import type { SupportedLocale } from '../../i18n/types';

const en = {
  title: 'Work experience',
};

export type ConsentMessages = typeof en;

export const messages: Record<SupportedLocale, ConsentMessages> = {
  en,
  it: {
    title: 'Esperienze professionali',
  },
};
