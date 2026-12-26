// Solutions live next to their exercise: day-N/exercises/<exercise>/solution/.
// Tests are written once, in the exercise folder. Before the solutions are tested, each test file is copied
// into solution/ with its relative imports rewritten: an import of a file the solution has points at the
// solution's copy, everything else (shared types, data, unchanged files) points back at the original.
// The copies are generated and gitignored. A test written by hand inside solution/ (day 5's first-test exercise,
// whose solution is itself a test) starts with HAND_WRITTEN: it is never deleted and never overwritten by a copy.
// Usage: node scripts/sync-solution-tests.mjs day-2   (defaults to day-1)
import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const day = process.argv[2] ?? 'day-1';
const root = `${day}/exercises`;
const isTest = (name) => /\.test(-d)?\.(js|ts|tsx)$/.test(name);
const extensions = ['', '.js', '.ts', '.tsx', '.jsx', '/index.ts', '/index.tsx', '/index.js'];

const exists = (path) => extensions.some((ext) => existsSync(path + ext));
const HAND_WRITTEN = '// solution: written by hand';
const isHandWritten = (path) => existsSync(path) && readFileSync(path, 'utf8').startsWith(HAND_WRITTEN);

function testsIn(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (name === 'node_modules' || name === 'solution') return [];
    if (statSync(path).isDirectory()) return testsIn(path);
    return isTest(name) ? [path] : [];
  });
}

function clearCopies(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) clearCopies(path);
    else if (isTest(name) && !isHandWritten(path)) rmSync(path);
  }
}

function relativeSpecifier(from, to) {
  const path = relative(from, to);
  return path.startsWith('.') ? path : `./${path}`;
}

let copied = 0;
for (const exercise of readdirSync(root)) {
  const exerciseDir = join(root, exercise);
  const solutionDir = join(exerciseDir, 'solution');
  if (!existsSync(solutionDir)) continue;
  clearCopies(solutionDir);

  for (const test of testsIn(exerciseDir)) {
    const target = join(solutionDir, relative(exerciseDir, test));
    if (isHandWritten(target)) continue;
    const source = readFileSync(test, 'utf8');
    const rewritten = source.replace(/(['"])(\.\.?\/[^'"]*)\1/g, (match, quote, specifier) => {
      const inSolution = resolve(dirname(target), specifier);
      if (exists(inSolution)) return match;
      return quote + relativeSpecifier(dirname(target), resolve(dirname(test), specifier)) + quote;
    });
    writeFileSync(target, rewritten);
    copied++;
  }
}

if (copied === 0) {
  console.error('Çözümler henüz paylaşılmadı. Gün sonunda `git pull` ile gelecek.');
  process.exit(1);
}
console.log(`${copied} test dosyası çözümlere kopyalandı.`);
