import { defineConfig } from '@rsbuild/core';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import moduleFederationConfig from './module-federation.config';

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
  },
  plugins: [pluginModuleFederation(moduleFederationConfig)],
});
