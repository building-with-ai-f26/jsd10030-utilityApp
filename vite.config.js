import { defineConfig, loadEnv, mergeConfig } from 'vite';
import { catalogConfig } from './catalog/vite.js';
import { validateAccountConfig } from './account-config.js';

export default defineConfig(({ mode }) => {
  validateAccountConfig(loadEnv(mode, process.cwd(), 'VITE_'));
  return mergeConfig(catalogConfig(), { server: { proxy: { '/api': 'http://127.0.0.1:3001' } } });
});
