import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    port: 3000,
  },
  preview: {
    port: 1027,
  },
  build: {
    outDir: 'dist',
  },
});
