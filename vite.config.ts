import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor-react';
          if (id.includes('/src/data/bright')) return 'exam-bank-bright';
          if (id.includes('/src/data/delf') || id.includes('/src/data/dalf')) {
            return 'exam-bank-delf-dalf';
          }
          if (id.includes('/src/data/tcfTef')) return 'exam-bank-tcf-tef';
        },
      },
    },
  },
});
