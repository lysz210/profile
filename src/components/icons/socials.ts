import { defineComponent, h, type Component, type PropType } from 'vue';
import { cn } from 'cn';
import {
  faLinkedinIn,
  faGithubAlt,
  faTwitter,
  faBitbucket,
  faFacebookF,
  type IconDefinition,
} from '@fortawesome/free-brands-svg-icons';

export const SOCIALS_ICON_KEY = [
  'fab fa-linkedin-in',
  'fab fa-github-alt',
  'fab fa-twitter',
  'fab fa-bitbucket',
  'fab fa-facebook-f',
] as const;

export type SocialIconKey = (typeof SOCIALS_ICON_KEY)[number];

const createSocialIcon = (name: string, iconDef: IconDefinition) => {
  const [width, height, , , svgPathData] = iconDef.icon;
  const d = Array.isArray(svgPathData) ? svgPathData[0] : svgPathData;

  return defineComponent({
    name,
    props: {
      size: { type: [Number, String], default: 24 },
      color: { type: String, default: 'currentColor' },
      class: { type: [String, Array, Object], default: '' },
    },
    setup(props) {
      return () =>
        h(
          'svg',
          {
            xmlns: 'http://www.w3.org/2000/svg',
            width: props.size,
            height: props.size,
            viewBox: `0 0 ${width} ${height}`,
            fill: props.color,
            'aria-hidden': 'true',
            class: cn('inline-block shrink-0', props.class),
          },
          [h('path', { d })],
        );
    },
  });
};

export const LinkedInIn = createSocialIcon('LinkedInIn', faLinkedinIn);
export const GitHubAlt = createSocialIcon('GitHubAlt', faGithubAlt);
export const Twitter = createSocialIcon('Twitter', faTwitter);
export const Bitbucket = createSocialIcon('Bitbucket', faBitbucket);
export const FacebookF = createSocialIcon('FacebookF', faFacebookF);

const socialRegistry: Record<SocialIconKey, Component> = {
  'fab fa-linkedin-in': LinkedInIn,
  'fab fa-github-alt': GitHubAlt,
  'fab fa-twitter': Twitter,
  'fab fa-bitbucket': Bitbucket,
  'fab fa-facebook-f': FacebookF,
};

export const SocialIcon = defineComponent({
  name: 'SocialIcon',
  props: {
    name: {
      type: String as PropType<SocialIconKey | (string & {})>,
      required: true,
    },
    size: { type: [Number, String], default: 20 },
    class: { type: [String, Array, Object], default: '' },
  },
  setup(props, { attrs }) {
    return () => {
      const Icon =
        socialRegistry[props.name.trim().toLowerCase() as SocialIconKey];
      if (!Icon) return null;

      return h(Icon, {
        ...attrs,
        size: props.size,
        class: props.class,
      });
    };
  },
});
