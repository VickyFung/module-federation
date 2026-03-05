import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'mf_app2',
  remotes: {
    'mf_app1': 'mf_app1@http://localhost:3000/remoteEntry.js',
  },
});