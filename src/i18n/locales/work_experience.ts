import type { SupportedLocale, LocalizedLink } from '../types';

export const WORK_EXPERIENCE_KEYS = [
  'interlogica',
  'ti',
  'sit',
  'flunch',
  'mcdonalds',
  'family',
] as const;

export type WorkExperienceKey = (typeof WORK_EXPERIENCE_KEYS)[number];

export interface CompanyInfo {
  name?: string; // Used when there is no link (e.g., family business)
  link?: LocalizedLink;
  address?: string;
}

export interface WorkExperienceItem {
  from: string;
  periodo: string;
  ruolo: string;
  clientLink?: LocalizedLink; // Optional link when working as a consultant at a client site
  azienda: CompanyInfo;
  attivita?: string[];
  settore: string;
}

export type WorkExperienceMessages = Record<
  WorkExperienceKey,
  WorkExperienceItem
>;

const en: WorkExperienceMessages = {
  interlogica: {
    from: '202112',
    periodo: 'December 2021 – Present',
    ruolo: 'Backend Developer',
    azienda: {
      link: {
        href: 'https://www.interlogica.it/en/about/',
        label: 'Interlogica Srl',
        title: 'Link to Interlogica homepage',
      },
      address: 'Via Miranese 91, 30174 Venezia VE',
    },
    attivita: [
      'Backend developer for Unipol Rental',
      'Billing module with Yii2 framework',
      'PoC for AI framework integration',
    ],
    settore: 'Information Technology',
  },
  ti: {
    from: '201901',
    periodo: 'January 2019 – November 2021',
    ruolo: 'IT Consultant at Reply in Silea',
    clientLink: {
      href: 'https://www.reply.com/en/',
      label: 'Reply',
      title: 'Link to Reply homepage',
    },
    azienda: {
      link: {
        href: 'https://www.telematicainformatica.it/',
        label: 'Telematica Informatica Srl',
        title: 'Link to Telematica Informatica Srl homepage',
      },
      address: 'Corso Rosselli 240, 10141 Torino',
    },
    attivita: [
      'Microservices with Java for Genertel',
      'Full-stack development with Java for Generali non-auto insurance and Genertel',
    ],
    settore: 'Information Technology',
  },
  sit: {
    from: '201608',
    periodo: 'August 2016 – December 2018',
    ruolo: 'Web Developer',
    azienda: {
      link: {
        href: 'https://www.facebook.com/studioitaliatech',
        label: 'Studio Italia Tech S.r.l.',
        title: 'Link to Studio Italia Tech S.r.l. Facebook page',
      },
      address: 'Via Pialoi 30, 30020 Marcon, Venezia (Italy)',
    },
    attivita: [
      'Full-stack development with PHP',
      'Electron application distributed locally with CouchDB',
      'Distributed NoSQL database with CouchDB and PouchDB client for automated task processing',
      'Automation of repeatable tasks with scripting',
    ],
    settore: 'Information Technology',
  },
  flunch: {
    from: '2004',
    periodo: '2004 – June 21, 2013',
    ruolo: 'Pizza Maker',
    azienda: {
      link: {
        href: 'http://www.flunch.it/',
        label: 'Flunch Italia S.r.l.',
        title: 'Link to official Flunch Italia homepage',
      },
      address: 'Via Don Tosatto 1, Mestre (Venezia)',
    },
    settore: 'Self-service restaurant',
  },
  mcdonalds: {
    from: '2002',
    periodo: '2002 – 2004',
    ruolo: 'Crew Member',
    azienda: {
      link: {
        href: 'http://www.caribesrl.com/index.html',
        label: 'Caribe S.r.l.',
        title: 'Link to Caribe S.r.l. homepage',
      },
      address: "McDonald's franchise, Calle Larga San Marco, Venezia",
    },
    settore: 'Fast-food restaurant',
  },
  family: {
    from: '1996',
    periodo: '1996 – 2002',
    ruolo: 'Family Business Assistant',
    azienda: {
      name: 'Friendshop of the world (family business)',
    },
    settore: 'Leather goods & bag manufacturing and retail',
  },
};

export const messages: Record<SupportedLocale, WorkExperienceMessages> = {
  en,
  it: {
    interlogica: {
      from: '202112',
      periodo: 'dicembre 2021 – in corso',
      ruolo: 'Sviluppatore Backend',
      azienda: {
        link: {
          href: 'https://www.interlogica.it/about/',
          label: 'Interlogica Srl',
          title: 'Link alla homepage di Interlogica',
        },
        address: 'Via Miranese 91, 30174 Venezia VE',
      },
      attivita: [
        'Sviluppatore backend per Unipol Rental',
        'Modulo di fatturazione con framework Yii2',
        'PoC per l’integrazione di framework AI',
      ],
      settore: 'Information Technology',
    },
    ti: {
      from: '201901',
      periodo: 'gennaio 2019 – novembre 2021',
      ruolo: 'Consulente IT presso Reply a Silea',
      clientLink: {
        href: 'https://www.reply.com/it/',
        label: 'Reply',
        title: 'Link alla homepage di Reply',
      },
      azienda: {
        link: {
          href: 'https://www.telematicainformatica.it/',
          label: 'Telematica Informatica Srl',
          title: 'Link alla homepage di Telematica Informatica Srl',
        },
        address: 'Corso Rosselli 240, 10141 Torino',
      },
      attivita: [
        'Microservizi in Java per Genertel',
        'Sviluppo full-stack in Java per il ramo danni (non-auto) di Generali e per Genertel',
      ],
      settore: 'Information Technology',
    },
    sit: {
      from: '201608',
      periodo: 'agosto 2016 – dicembre 2018',
      ruolo: 'Sviluppatore Web',
      azienda: {
        link: {
          href: 'https://www.facebook.com/studioitaliatech',
          label: 'Studio Italia Tech S.r.l.',
          title: 'Link alla pagina Facebook di Studio Italia Tech S.r.l.',
        },
        address: 'Via Pialoi 30, 30020 Marcon, Venezia (Italia)',
      },
      attivita: [
        'Sviluppo full-stack in PHP',
        'Applicazione Electron distribuita localmente con CouchDB',
        'Database NoSQL distribuito con CouchDB e client PouchDB per l’elaborazione automatizzata di task',
        'Automazione di attività ripetitive tramite scripting',
      ],
      settore: 'Information Technology',
    },
    flunch: {
      from: '2004',
      periodo: '2004 – 21 giugno 2013',
      ruolo: 'Pizzaiolo',
      azienda: {
        link: {
          href: 'http://www.flunch.it/',
          label: 'Flunch Italia S.r.l.',
          title: 'Link alla homepage ufficiale di Flunch Italia',
        },
        address: 'Via Don Tosatto 1, Mestre (Venezia)',
      },
      settore: 'Ristorazione self-service',
    },
    mcdonalds: {
      from: '2002',
      periodo: '2002 – 2004',
      ruolo: 'Addetto generico',
      azienda: {
        link: {
          href: 'http://www.caribesrl.com/index.html',
          label: 'Caribe S.r.l.',
          title: 'Link alla homepage di Caribe S.r.l.',
        },
        address: "McDonald's in franchising, Calle Larga San Marco, Venezia",
      },
      settore: 'Ristorazione fast-food',
    },
    family: {
      from: '1996',
      periodo: '1996 – 2002',
      ruolo: 'Collaboratore in azienda di famiglia',
      azienda: {
        name: 'Friendshop of the world (azienda di famiglia)',
      },
      settore: 'Lavorazione e vendita di borse e pelletteria',
    },
  },
};
