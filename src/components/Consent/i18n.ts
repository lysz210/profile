import type { SupportedLocale } from '../../i18n/types';

const en = {
  title: 'Consent to the processing of personal information',
  content:
    'In accordance with Regulation (EU) 2016/679 (GDPR) and Italian Legislative Decree 196/2003 (as amended by Legislative Decree 101/2018), I hereby authorize the processing of my personal data contained in this CV for recruiting purposes.',
};

export type ConsentMessages = typeof en;

export const messages: Record<SupportedLocale, ConsentMessages> = {
  en,
  it: {
    title: 'Consenso al trattamento dei dati',
    content:
      "Autorizzo il trattamento dei miei dati personali ai sensi del Decreto Legislativo 101/2018 e dell'art. 13 GDPR (Regolamento UE 2016/679) ai fini della ricerca e selezione del personale.",
  },
};
