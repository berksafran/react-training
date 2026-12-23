// Starts the day 4 Next.js app together with the mock API, so one command is enough in class.
// Usage: node scripts/day4-lab.mjs <app folder> [--delay=1500] [--fail=500]
//   --delay  every API request waits this many milliseconds (to see loading.tsx)
//   --fail   every API request answers with this HTTP status (to see error.tsx)
// If the mock API is already running on port 4000 (npm run api), that one is used.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { startApiServer } from '../api/server.mjs';

const API_PORT = 4000;
const APP_PORT = 3000;
const [dir, ...flags] = process.argv.slice(2);
if (!dir) {
  console.error('Kullanım: node scripts/day4-lab.mjs <uygulama klasörü> [--delay=1500] [--fail=500]');
  process.exit(1);
}
const option = (name) => flags.find((flag) => flag.startsWith(`--${name}=`))?.split('=')[1];

async function apiIsRunning() {
  try {
    return (await fetch(`http://127.0.0.1:${API_PORT}/api/departments`)).ok;
  } catch {
    return false;
  }
}

const api = (await apiIsRunning()) ? null : await startApiServer({ port: API_PORT });
console.log(api ? `Mock API başlatıldı: ${api.url}` : `Mock API zaten çalışıyor: http://127.0.0.1:${API_PORT}`);

const apiUrl = `http://127.0.0.1:${API_PORT}`;
const env = { ...process.env, API_URL: apiUrl, NEXT_PUBLIC_API_URL: apiUrl, NEXT_TELEMETRY_DISABLED: '1' };
if (option('delay')) env.API_DELAY = option('delay');
if (option('fail')) env.API_FAIL = option('fail');
if (env.API_DELAY || env.API_FAIL) {
  console.log(
    `Simülasyon açık: ${[env.API_DELAY && `${env.API_DELAY} ms gecikme`, env.API_FAIL && `${env.API_FAIL} hatası`].filter(Boolean).join(', ')}`,
  );
}

// Run Next's own CLI with this Node binary: works the same on macOS, Linux and Windows.
const nextBin = createRequire(import.meta.url).resolve('next/dist/bin/next');
const next = spawn(process.execPath, [nextBin, 'dev', dir, '--port', String(APP_PORT)], { stdio: 'inherit', env });

const stop = () => next.kill('SIGINT');
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
next.on('exit', async (code) => {
  await api?.close();
  process.exit(code ?? 0);
});
