import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // eslint-disable-next-line no-dupe-keys
      '@': '/src',
    },
  },
});
