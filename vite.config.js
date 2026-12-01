import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    cssCodeSplit: false,
    assetsInlineLimit: 4096,
  },
  ssr: {
    // Les polices sont importées en CSS : on les laisse traiter par Vite côté serveur.
    noExternal: ['@fontsource-variable/manrope'],
  },
});
