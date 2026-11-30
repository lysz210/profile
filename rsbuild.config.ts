import { defineConfig, loadEnv } from '@rsbuild/core';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import moduleFederationConfig from './module-federation.config';

loadEnv();

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  server: {
    port: 10_000,
  },
  source: {
    entry: {
      main: './src/empty.ts',
    },
  },
  tools: {
    htmlPlugin: false,
  },
  output: {
    sourceMap: false,
    assetPrefix: 'auto',
  },
  plugins: [pluginModuleFederation(moduleFederationConfig)],
});
