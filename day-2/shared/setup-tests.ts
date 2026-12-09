// Runs before every day 2 test file: jest-dom matchers (toBeInTheDocument, toHaveFocus …)
// and a clean DOM between tests.
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import type { EventEmitter } from 'node:events';
import { afterEach } from 'vitest';

afterEach(() => cleanup());

// MotifUI injects its styles at runtime. jsdom cannot parse modern CSS such as @layer and reports
// every stylesheet it skips on its own console channel. The tests never depend on computed styles,
// so drop only that report and keep every other jsdom error visible.
type JsdomGlobal = { jsdom?: { window: { _virtualConsole?: EventEmitter } } };
const virtualConsole = (globalThis as JsdomGlobal).jsdom?.window._virtualConsole;
if (virtualConsole) {
  const listeners = virtualConsole.listeners('jsdomError') as ((error: Error) => void)[];
  virtualConsole.removeAllListeners('jsdomError');
  virtualConsole.on('jsdomError', (error: Error) => {
    if (error.message.includes('Could not parse CSS stylesheet')) return;
    for (const listener of listeners) listener(error);
  });
}
