import type { SupportedLocale, LocalizedLink } from '../types';

export interface SkillNode {
  title: string;
  content?: Array<string | SkillNode>;
}

export const itSkills: Array<SkillNode> = [
  {
    title: 'Java 8+',
    content: [
      'Intermediate/advanced user',
      'Spring Boot, JPA - Hibernate, Spring Batch, PrimeFaces',
      'SonarLint',
      {
        title: 'Testing',
        content: [
          'JUnit 5',
          'AssertJ',
          'Contract test with Pact',
          'Performance test with Gatling',
        ],
      },
    ],
  },
  {
    title: 'JavaScript programming',
    content: [
      'Intermediate programmer',
      'Good user of RxJS',
      'Basic knowledge of main Front-End frameworks',
    ],
  },
  {
    title: 'Python programming',
    content: [
      'Intermediate programmer',
      {
        title: 'Frameworks',
        content: ['LangChain', 'Django', 'FastAPI'],
      },
    ],
  },
  {
    title: 'Database',
    content: [
      {
        title: 'NoSQL',
        content: ['CouchDB', 'AWS DynamoDB'],
      },
      {
        title: 'SQL',
        content: ['MySQL', 'OracleDB', 'PostgreSQL'],
      },
    ],
  },
  {
    title: 'Tools',
    content: [
      {
        title: 'CI/CD, Infrastructure & Quality',
        content: [
          'Git',
          'GitHub Actions',
          'GitLab CI/CD',
          'Jenkins',
          'Travis CI',
          'Docker',
          'Terraform',
          'SonarQube',
          'n8n',
        ],
      },
      {
        title: 'Monitoring & Observability',
        content: ['Instana', 'Splunk'],
      },
    ],
  },
  {
    title: 'PHP Programming',
    content: [
      'Advanced user including OOP',
      'Composer',
      {
        title: 'Frameworks',
        content: [
          'Laravel',
          'Yii2',
          'Zend Framework (only Mail and DB modules)',
        ],
      },
    ],
  },
  {
    title: 'Miscellaneous',
    content: [
      {
        title: 'HTML/CSS',
        content: ['HTML5', 'SASS/SCSS', 'Stylus', 'Bootstrap'],
      },
      'Markdown',
      'Microsoft Office',
    ],
  },
];

const education: Array<{
  periodo: string;
  istituto: string | LocalizedLink;
  corso: string | LocalizedLink;
}> = [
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

const languages: {
  motherTongue: string;
  others: Array<{
    name: string;
    comprensione: string;
    parlato: string;
    scritto: string;
  }>;
} = {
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

const en = {
  itSkills,
  education,
  languages,
};

export type KnowledgeMessages = typeof en;

export const messages: Record<SupportedLocale, KnowledgeMessages> = {
  en,
  it: {
    itSkills: [
      {
        title: 'Java 8+',
        content: [
          'Utente intermedio/avanzato',
          'Spring Boot, JPA - Hibernate, Spring Batch, PrimeFaces',
          'SonarLint',
          {
            title: 'Testing',
            content: [
              'JUnit 5',
              'AssertJ',
              'Contract test con Pact',
              'Performance test con Gatling',
            ],
          },
        ],
      },
      {
        title: 'Programmazione JavaScript',
        content: [
          'Programmatore intermedio',
          'Buona padronanza di RxJS',
          'Conoscenza di base dei principali framework Front-End',
        ],
      },
      {
        title: 'Programmazione Python',
        content: [
          'Programmatore intermedio',
          {
            title: 'Framework',
            content: ['LangChain', 'Django', 'FastAPI'],
          },
        ],
      },
      {
        title: 'Database',
        content: [
          {
            title: 'NoSQL',
            content: ['CouchDB', 'AWS DynamoDB'],
          },
          {
            title: 'SQL',
            content: ['MySQL', 'OracleDB', 'PostgreSQL'],
          },
        ],
      },
      {
        title: 'Strumenti e DevOps',
        content: [
          {
            title: 'CI/CD, Infrastruttura e Qualità',
            content: [
              'Git',
              'GitHub Actions',
              'GitLab CI/CD',
              'Jenkins',
              'Travis CI',
              'Docker',
              'Terraform',
              'SonarQube',
              'n8n',
            ],
          },
          {
            title: 'Monitoraggio e Osservabilità',
            content: ['Instana', 'Splunk'],
          },
        ],
      },
      {
        title: 'Programmazione PHP',
        content: [
          'Utente avanzato, inclusa programmazione ad oggetti (OOP)',
          'Composer',
          {
            title: 'Framework',
            content: [
              'Laravel',
              'Yii2',
              'Zend Framework (solo moduli Mail e DB)',
            ],
          },
        ],
      },
      {
        title: 'Altro',
        content: [
          {
            title: 'HTML/CSS',
            content: ['HTML5', 'SASS/SCSS', 'Stylus', 'Bootstrap'],
          },
          'Markdown',
          'Microsoft Office',
        ],
      },
    ],
    education: [
      {
        periodo: 'Settembre 2013 – in corso',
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
        periodo: 'Ottobre 2009 – Giugno 2013',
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
        periodo: 'Febbraio 2008',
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
  },
};
