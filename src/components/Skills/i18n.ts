import type { SupportedLocale } from '../../i18n/types';

const en = {
  title: 'Personal skills',
};

export type ConsentMessages = typeof en;

export const messages: Record<SupportedLocale, ConsentMessages> = {
  en,
  it: {
    title: 'Competenze personali',
  },
};
