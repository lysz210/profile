import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'lysz210_profile',
  exposes: {
    './resolvePublicPath': './src/utils/resolvePublicPath.ts',
    './me/education': './src/i18n/locales/education.ts',
    './me/it_skills': './src/i18n/locales/it_skills.ts',
    './me/personal_data': './src/i18n/locales/personal_data.ts',
    './me/work_experience': './src/i18n/locales/work_experience.ts',
  },
});
