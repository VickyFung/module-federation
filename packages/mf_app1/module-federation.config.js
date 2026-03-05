import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'mf_app1',
  filename: 'remoteEntry.js',
  exposes: {
    './sum': './src/sum.ts',
  },
});