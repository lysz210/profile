import type { SocialIconKey } from '../../components/icons/socials';
import type { SupportedLocale } from '../types';

export type SocialItem = {
  name: string;
  username: string;
  icon: SocialIconKey;
  color: `#${string}`;
  url: string;
};
const socials: Array<SocialItem> = [
  {
    name: 'LinkedIn',
    username: 'Lysz210',
    icon: 'fab fa-linkedin-in',
    color: '#0077B5',
    url: 'https://www.linkedin.com/in/lysz210',
  },
  {
    name: 'GitHub',
    username: 'Lysz210',
    icon: 'fab fa-github-alt',
    color: '#24292e',
    url: 'https://github.com/lysz210',
  },
  {
    name: 'Twitter',
    username: 'Lysz210',
    icon: 'fab fa-twitter',
    color: '#1da1f2',
    url: 'https://twitter.com/lysz210',
  },
  {
    name: 'Bitbucket',
    username: 'Lysz210',
    icon: 'fab fa-bitbucket',
    color: '#205081',
    url: 'https://bitbucket.org/lysz210/',
  },
  {
    name: 'Facebook',
    username: 'Lysz210',
    icon: 'fab fa-facebook-f',
    color: '#4267b2',
    url: 'https://facebook.com/lysz210',
  },
];

const en = {
  name: 'Lingyong',
  surname: 'Sun',
  drivingLicence: 'B',
  socials,
  cvFilename: 'CV_lingyong_sun_EN.pdf',
};

export type PersonalDataMessages = typeof en;

export const messages: Record<SupportedLocale, PersonalDataMessages> = {
  en,
  it: {
    ...en,
    cvFilename: 'CV_lingyong_sun_IT.pdf',
  },
};
