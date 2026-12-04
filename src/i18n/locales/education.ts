import type { SupportedLocale, LocalizedLink } from '../types';

export type EducationItem = {
  periodo: string;
  istituto: string | LocalizedLink;
  corso: string | LocalizedLink;
};

const education: Array<EducationItem> = [
  {
    periodo: 'September 2013 – Present',
    istituto: {
      href: 'https://www.unive.it/english',
      title: "Link to Ca' Foscari University homepage",
      label: "Ca' Foscari University of Venice",
    },
    corso: {
      href: 'https://www.unive.it/degree/ct3',
      title:
        "Link to the Bachelor's degree in Computer Science at Ca' Foscari University",
      label: "Bachelor's Degree in Computer Science",
    },
  },
  {
    periodo: 'October 2009 – June 2013',
    istituto: {
      href: 'https://www.zuccante.it',
      title: 'Link to C. Zuccante Technical Institute in Mestre',
      label: 'ITIS C. Zuccante',
    },
    corso: {
      href: 'https://www.zuccante.it/corso-serale',
      title:
        'Link to the evening Computer Science program at Zuccante Institute',
      label: 'High School Diploma in Computer Science (Evening Program)',
    },
  },
  {
    periodo: 'February 2008',
    istituto: {
      href: 'https://www.facebook.com/PBSAcademy-29696457373/timeline/',
      title: 'Link to PBS Academy Facebook page',
      label: 'PBS Academy',
    },
    corso: {
      href: 'https://www.facebook.com/PBSAcademy-29696457373/timeline/',
      title: 'Link to PBS Academy courses on Facebook',
      label: 'Basic Bartending & Mixology Course',
    },
  },
];

export type OthersLanguageItem = {
  name: string;
  comprensione: string;
  parlato: string;
  scritto: string;
};

export type LanguagesItem = {
  motherTongue: string;
  others: Array<OthersLanguageItem>;
};
const languages: LanguagesItem = {
  motherTongue: 'Italian',
  others: [
    {
      name: 'English',
      comprensione: 'B2',
      parlato: 'B2',
      scritto: 'B2',
    },
  ],
};

const patente = 'B';

const en = {
  education,
  languages,
  patente,
};

export type KnowledgeMessages = typeof en;

export const messages: Record<SupportedLocale, KnowledgeMessages> = {
  en,
  it: {
    education: [
      {
        periodo: 'settembre 2013 – in corso',
        istituto: {
          href: 'https://www.unive.it',
          title: "Link alla homepage dell'Università Ca' Foscari Venezia",
          label: "Università Ca' Foscari Venezia",
        },
        corso: {
          href: 'https://unive.it/cdl/ct3',
          title:
            "Link al corso di laurea triennale in Informatica dell'Università Ca' Foscari",
          label: 'Corso di laurea triennale in Informatica',
        },
      },
      {
        periodo: 'ottobre 2009 – giugno 2013',
        istituto: {
          href: 'https://www.zuccante.it',
          title: "Link al sito dell'ITIS C. Zuccante di Mestre",
          label: 'ITIS C. Zuccante',
        },
        corso: {
          href: 'https://www.zuccante.it/corso-serale',
          title: "Link al corso serale di Informatica dell'Istituto Zuccante",
          label: 'Diploma di Perito Informatico (Corso serale)',
        },
      },
      {
        periodo: 'febbraio 2008',
        istituto: {
          href: 'https://www.facebook.com/PBSAcademy-29696457373/timeline/',
          title: 'Link alla pagina Facebook di PBS Academy',
          label: 'PBS Academy',
        },
        corso: {
          href: 'https://www.facebook.com/PBSAcademy-29696457373/timeline/',
          title: 'Link alla pagina Facebook dei corsi di PBS Academy',
          label: 'Corso base per la miscelazione di cocktail',
        },
      },
    ],
    languages: {
      motherTongue: 'Italiano',
      others: [
        {
          name: 'Inglese',
          comprensione: 'B2',
          parlato: 'B2',
          scritto: 'B2',
        },
      ],
    },
    patente,
  },
};
