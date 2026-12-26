// Team standards, enforced. Introduced on day 1; the React rules join on day 2.
import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['**/node_modules/**', '**/dist/**', '**/.next/**', '**/next-env.d.ts', 'slides/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
    rules: {
      // const by default, let only when reassigned, never var
      'no-var': 'error',
      'prefer-const': 'error',
      // `type` everywhere, not `interface`
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      // unknown + narrowing instead of any
      '@typescript-eslint/no-explicit-any': 'error',
      // starter files keep their parameters before they are implemented
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'no-unused-vars': 'off',
    },
  },
  // Day 2 onwards: the Rules of Hooks and the React Compiler checks, on every React file.
  {
    files: ['day-2/**/*.{ts,tsx}', 'day-3/**/*.{ts,tsx}', 'day-4/**/*.{ts,tsx}', 'day-5/**/*.{ts,tsx}'],
    ...reactHooks.configs.flat['recommended-latest'],
  },
);
