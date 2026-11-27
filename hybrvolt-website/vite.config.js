import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Ports dédiés (5174 / 4174) : HYBRVOLT peut tourner en même temps que l'autre site sans conflit.
export default defineConfig({
  plugins: [react()],
  server: { port: 5174, strictPort: true },
  preview: { port: 4174, strictPort: true },
  build: { cssCodeSplit: false },
  ssr: { noExternal: [/^@fontsource/] },
});
