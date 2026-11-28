import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'lysz210_profile',
  exposes: {
    './me/knowledge': './src/i18n/locales/knowledge.ts',
    './me/personal_data': './src/i18n/locales/personal_data.ts',
    './me/work_experience': './src/i18n/locales/work_experience.ts',
  },
});
