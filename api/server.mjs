// Local mock API for the training. No external services: everything is served from ../data.
//
// Every endpoint accepts two query parameters for simulating real-world conditions:
//   ?delay=1500  -> wait 1500 ms before answering
//   ?fail=500    -> answer with the given HTTP status instead of the data
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dataDir = new URL('../data/', import.meta.url);
const readJson = (name) => JSON.parse(readFileSync(new URL(name, dataDir), 'utf8'));

const team = readJson('team.json');
const teamRaw = readJson('team-raw.json');
const projects = readJson('projects.json');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(body));
}

function route(pathname, searchParams) {
  if (pathname === '/api/members') {
    const department = searchParams.get('department');
    const query = searchParams.get('q')?.trim().toLocaleLowerCase('tr');
    const byDepartment = department ? team.filter((m) => m.department === department) : team;
    const list = query ? byDepartment.filter((m) => m.name.toLocaleLowerCase('tr').includes(query)) : byDepartment;
    return [200, list];
  }
  if (pathname === '/api/departments') {
    return [200, [...new Set(team.map((m) => m.department))]];
  }
  if (pathname === '/api/raw/members') {
    return [200, teamRaw];
  }
  const projectsMatch = pathname.match(/^\/api\/members\/([^/]+)\/projects$/);
  if (projectsMatch) {
    const id = decodeURIComponent(projectsMatch[1]);
    if (!team.some((m) => m.id === id)) return [404, { error: `Üye bulunamadı: ${id}` }];
    return [200, projects[id] ?? []];
  }
  const memberMatch = pathname.match(/^\/api\/members\/([^/]+)$/);
  if (memberMatch) {
    const id = decodeURIComponent(memberMatch[1]);
    const member = team.find((m) => m.id === id);
    return member ? [200, member] : [404, { error: `Üye bulunamadı: ${id}` }];
  }
  return null;
}

/**
 * Creates a Node/Connect style handler. `latency` adds a fixed delay to every response,
 * which the tests use to tell sequential requests from parallel ones.
 */
export function createApiHandler({ latency = 0 } = {}) {
  return async function apiHandler(req, res, next) {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (!url.pathname.startsWith('/api/')) {
      if (next) return next();
      return send(res, 404, { error: 'Bilinmeyen adres' });
    }
    if (req.method === 'OPTIONS') return send(res, 204, null);
    if (req.method !== 'GET') return send(res, 405, { error: 'Yalnızca GET desteklenir' });

    const delay = Number(url.searchParams.get('delay') ?? 0) + latency;
    if (delay > 0) await sleep(Math.min(delay, 30_000));

    const fail = Number(url.searchParams.get('fail') ?? 0);
    if (fail >= 400 && fail <= 599) return send(res, fail, { error: `Simüle edilen hata: ${fail}` });

    const result = route(url.pathname, url.searchParams);
    if (!result) return send(res, 404, { error: `Bilinmeyen adres: ${url.pathname}` });
    const [status, body] = result;
    return send(res, status, body);
  };
}

/** Starts the API on the given port (0 = any free port). Resolves with its base URL. */
export function startApiServer({ port = 4000, latency = 0 } = {}) {
  const server = createServer(createApiHandler({ latency }));
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => {
      const address = server.address();
      const url = `http://127.0.0.1:${address.port}`;
      resolve({ url, close: () => new Promise((done) => server.close(() => done())) });
    });
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 4000);
  const { url } = await startApiServer({ port });
  console.log(`Mock API çalışıyor: ${url}`);
  console.log('  GET /api/members              (?department=Frontend, ?q=ayşe)');
  console.log('  GET /api/members/:id');
  console.log('  GET /api/members/:id/projects');
  console.log('  GET /api/departments');
  console.log('  GET /api/raw/members          (bozuk kayıtlar içerir)');
  console.log('Her adreste ?delay=1500 ve ?fail=500 kullanılabilir.');
}
