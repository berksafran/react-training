import { defineConfig } from 'vite';
import { createApiHandler } from '../../../../api/server.mjs';

// Mock API'yi aynı geliştirme sunucusundan sunar, böylece uygulama /api/... adresini doğrudan çağırabilir.
export default defineConfig({
  server: { port: 5173, open: true },
  plugins: [
    {
      name: 'mock-api',
      configureServer(server) {
        server.middlewares.use(createApiHandler());
      },
    },
  ],
});
