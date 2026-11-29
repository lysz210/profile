import type { SupportedLocale } from '../../i18n/types';

const en = {
  title: 'Personal information',
  nominativo: 'Name Surname',
  socials: 'Socials',
};

export type ConsentMessages = typeof en;

export const messages: Record<SupportedLocale, ConsentMessages> = {
  en,
  it: {
    title: 'Informazioni personali',
    nominativo: 'Nome e Cognome',
    socials: 'Contatti social',
  },
};
