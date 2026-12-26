import react from '@vitejs/plugin-react';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { configDefaults, defineConfig } from 'vitest/config';
import type { TestProjectInlineConfiguration } from 'vitest/config';
import { reactCompiler } from './scripts/react-compiler.mjs';

// Every day has two projects with the same tests:
//   dayN           -> what participants work on      (npm run dayN)
//   dayN-solutions -> reference solutions, all green  (npm run dayN:solutions)
// A solution sits in its exercise's solution/ folder; scripts/sync-solution-tests.mjs copies the exercise's tests
// there. Solutions are shared at the end of each day, so a solutions project is only registered once one exists.

type Kind = 'exercises' | 'solutions';

// Solutions are type-checked on their own, so unfinished exercises do not count against them.
const tsconfig = (kind: Kind) => (kind === 'exercises' ? './tsconfig.json' : './tsconfig.solutions.json');

// Exercises run every test outside solution/; solutions run only the copies inside it.
function files(kind: Kind, pattern: string) {
  return kind === 'exercises'
    ? { include: [`**/${pattern}`], exclude: [...configDefaults.exclude, '**/solution/**'] }
    : { include: [`*/solution/**/${pattern}`], exclude: configDefaults.exclude };
}

function day1(kind: Kind): TestProjectInlineConfiguration {
  return {
    test: {
      name: kind === 'exercises' ? 'day1' : 'day1-solutions',
      root: 'day-1/exercises',
      ...files(kind, '*.test.{js,ts}'),
      globalSetup: ['../../vitest.global-setup.js'],
      typecheck: { enabled: true, ...files(kind, '*.test-d.ts'), tsconfig: tsconfig(kind) },
    },
  };
}

// Days 2–5 render React components in jsdom with Testing Library.
function reactDay(day: 2 | 3 | 4 | 5, kind: Kind): TestProjectInlineConfiguration {
  return {
    // Day 5's 03-compiler exercise is compiled by React Compiler, like an app that turned it on.
    plugins: [...(day === 5 ? [reactCompiler({ include: /\/03-compiler\// })] : []), react()],
    test: {
      name: kind === 'exercises' ? `day${day}` : `day${day}-solutions`,
      // Only CSS Modules are compiled, so tests see the class names a stylesheet really defines.
      // Plain stylesheets (MotifUI themes) are skipped: jsdom cannot parse modern CSS such as @layer.
      css: { include: [/\.module\.scss$/] },
      root: `day-${day}/exercises`,
      ...files(kind, '*.test.{ts,tsx}'),
      environment: 'jsdom',
      setupFiles: ['../shared/setup-tests.ts'],
      // Day 4 talks to the mock API: the same private copy day 1 uses.
      ...(day === 4 ? { globalSetup: ['../../vitest.global-setup.js'] } : {}),
      typecheck: { enabled: true, ...files(kind, '*.test-d.ts'), tsconfig: tsconfig(kind) },
    },
  };
}

const solutions = (day: string) =>
  readdirSync(`${day}/exercises`).some((exercise) => existsSync(join(day, 'exercises', exercise, 'solution')));

export default defineConfig({
  test: {
    projects: [
      day1('exercises'),
      ...(solutions('day-1') ? [day1('solutions')] : []),
      reactDay(2, 'exercises'),
      ...(solutions('day-2') ? [reactDay(2, 'solutions')] : []),
      reactDay(3, 'exercises'),
      ...(solutions('day-3') ? [reactDay(3, 'solutions')] : []),
      reactDay(4, 'exercises'),
      ...(solutions('day-4') ? [reactDay(4, 'solutions')] : []),
      reactDay(5, 'exercises'),
      ...(solutions('day-5') ? [reactDay(5, 'solutions')] : []),
    ],
  },
});
