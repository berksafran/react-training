// Environment check. Participants run `npm run doctor` before the training and send us the result.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';

const results = [];

function check(label, ok, hint) {
  results.push({ label, ok, hint });
}

// 1. Node.js version
const [major, minor] = process.versions.node.split('.').map(Number);
const nodeOk = major > 22 || (major === 22 && minor >= 13);
check(`Node.js ${process.versions.node}`, nodeOk, 'Node.js 22.13 veya üzeri gerekli. `nvm install 22` ile kurabilirsiniz.');

// 2. git
try {
  const version = execFileSync('git', ['--version'], { encoding: 'utf8' }).trim();
  check(version, true);
} catch {
  check('git', false, 'git bulunamadı. https://git-scm.com adresinden kurun.');
}

// 3. Dependencies
const packages = [
  ['vitest', 'test çalıştırıcı'],
  ['typescript', 'TypeScript derleyicisi'],
  ['vite', 'mini uygulama sunucusu'],
  ['eslint', 'linter'],
  ['zod', 'şema doğrulama'],
  ['react', 'React'],
  ['@motif-ui/react', 'MotifUI tasarım sistemi'],
  ['@testing-library/react', 'bileşen testleri'],
  ['next', 'Next.js'],
];
// Look for the installed folder: some packages (e.g. @motif-ui/react) do not export their package.json.
for (const [name, purpose] of packages) {
  const ok = existsSync(new URL(`../node_modules/${name}/package.json`, import.meta.url));
  check(`${name} (${purpose})`, ok, 'Bağımlılıklar eksik. Repo klasöründe `npm install` çalıştırın.');
}

// 4. Training data
for (const file of ['data/team.json', 'data/team-raw.json', 'data/projects.json']) {
  let ok = true;
  try {
    JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    ok = false;
  }
  check(`Eğitim verisi: ${file}`, ok, 'Dosya eksik veya bozuk. `git pull` ile repoyu güncelleyin.');
}

// 5. Ports
const portFree = (port) =>
  new Promise((resolve) => {
    const server = createServer();
    server.once('error', () => resolve(false));
    server.listen(port, '127.0.0.1', () => server.close(() => resolve(true)));
  });
for (const [port, purpose] of [
  [4000, 'mock API'],
  [5173, 'mini uygulama, React örneği ve lab'],
  [3000, '4. günün Next.js uygulaması'],
]) {
  check(`Port ${port} boş (${purpose})`, await portFree(port), `Port ${port} başka bir uygulama tarafından kullanılıyor. O uygulamayı kapatın.`);
}

// 6. Mock API answers
try {
  const { startApiServer } = await import('../api/server.mjs');
  const api = await startApiServer({ port: 0 });
  const response = await fetch(`${api.url}/api/members`);
  const members = await response.json();
  await api.close();
  check(`Mock API yanıt veriyor (${members.length} kişi)`, response.ok && members.length > 0, 'Mock API başlatılamadı.');
} catch (error) {
  check('Mock API yanıt veriyor', false, `Mock API başlatılamadı: ${error.message}`);
}

// Report
console.log('\nEğitim ortamı kontrolü\n');
for (const { label, ok, hint } of results) {
  console.log(`  ${ok ? '✓' : '✗'} ${label}`);
  if (!ok && hint) console.log(`      → ${hint}`);
}
const failed = results.filter((r) => !r.ok).length;
console.log(
  failed === 0
    ? '\nHer şey hazır. Eğitimde görüşmek üzere!\n'
    : `\n${failed} sorun bulundu. Yukarıdaki önerileri uygulayıp tekrar çalıştırın; çözemezseniz bu çıktıyı bize gönderin.\n`,
);
process.exit(failed === 0 ? 0 : 1);
