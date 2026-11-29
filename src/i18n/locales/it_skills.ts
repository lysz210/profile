import type { SupportedLocale } from '../types';

export const IT_SKILL_KEYS = [
  'java',
  'js',
  'python',
  'db',
  'tools',
  'php',
  'misc',
] as const;

export type SkillKey = (typeof IT_SKILL_KEYS)[number];

export interface SkillNode {
  title: string;
  content?: Array<string | SkillNode>;
}

export type ItSkillsMessages = Record<SkillKey, SkillNode>;

const en: ItSkillsMessages = {
  java: {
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
          'Contract testing with Pact',
          'Performance testing with Gatling',
        ],
      },
    ],
  },
  js: {
    title: 'JavaScript Programming',
    content: [
      'Intermediate programmer',
      'Good user of RxJS',
      'Basic knowledge of main Front-End frameworks',
    ],
  },
  python: {
    title: 'Python Programming',
    content: [
      'Intermediate programmer',
      {
        title: 'Frameworks',
        content: ['LangChain', 'Django', 'FastAPI'],
      },
    ],
  },
  db: {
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
  tools: {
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
  php: {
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
  misc: {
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
};

export const messages: Record<SupportedLocale, ItSkillsMessages> = {
  en,
  it: {
    java: {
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
    js: {
      title: 'Programmazione JavaScript',
      content: [
        'Programmatore intermedio',
        'Buona padronanza di RxJS',
        'Conoscenza di base dei principali framework Front-End',
      ],
    },
    python: {
      title: 'Programmazione Python',
      content: [
        'Programmatore intermedio',
        {
          title: 'Framework',
          content: ['LangChain', 'Django', 'FastAPI'],
        },
      ],
    },
    db: {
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
    tools: {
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
    php: {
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
    misc: {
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
  },
};
