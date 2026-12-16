import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@quizzes': fileURLToPath(new URL('../quizzes', import.meta.url)),
    },
  },
  server: { port: 5180, open: true },
});
