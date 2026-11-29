import type { SupportedLocale } from '../../i18n/types';

const en = {
  title: 'Education and Training',
  lingue: {
    madre: 'Mother tongue',
    altre: 'Other languages',
    altreCols: {
      comprensione: 'Understanding',
      parlato: 'Speaking',
      scritto: 'Writing',
    },
    altreFooter:
      'Levels: A1/2: Basic user - B1/2: Independent user - C1/2 Proficient user\nCommon European Framework of Reference for Languages',
  },
  patente: 'Driving licence',
};

export type ConsentMessages = typeof en;

export const messages: Record<SupportedLocale, ConsentMessages> = {
  en,
  it: {
    title: 'Istruzione e formazione',
    lingue: {
      madre: 'Lingua madre',
      altre: 'Altre lingue',
      altreCols: {
        comprensione: 'Comprensione',
        parlato: 'Parlato',
        scritto: 'Scritto',
      },
      altreFooter:
        'Livelli: A1/2 Livello base - B1/2 Livello intermedio - C1/2 Livello avanzato\nQuadro Comune Europeo di Riferimento delle Lingue',
    },
    patente: 'Patente di guida',
  },
};
