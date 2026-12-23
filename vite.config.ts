import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import pkg from './package.json';

// `npm run dev:stub` swaps Firebase for an in-memory fake so the UI can be tried without signing in.
export default defineConfig(({ mode }) => ({
  base: './',
  build: { chunkSizeWarningLimit: 1600 },
  plugins: [react()],
  define: { __APP_VERSION__: JSON.stringify(pkg.version), __BUILT_AT__: JSON.stringify(new Date().toISOString()) },
  resolve: {
    alias: mode === 'stub' ? { './cloud': fileURLToPath(new URL('./src/cloud.stub.ts', import.meta.url)) } : {},
  },
}));
