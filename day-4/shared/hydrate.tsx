// Test helper for the hydration exercises: does what Next does with a Client Component.
// 1. On the "server" (no window), the component is rendered to an HTML string.
// 2. In the "browser", that HTML is put on the page and React hydrates it with the same component.
// Every hydration problem React reports (errors and console warnings) is collected and returned.
import { act } from '@testing-library/react';
import type { ReactNode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { vi } from 'vitest';

type HydrateOptions = {
  /** Runs after the server render, before the browser hydrates: change the clock, the screen width … */
  beforeHydrate?: () => void;
};

export async function serverThenHydrate(ui: () => ReactNode, { beforeHydrate }: HydrateOptions = {}) {
  vi.stubGlobal('window', undefined);
  const html = renderToString(ui());
  vi.unstubAllGlobals();

  beforeHydrate?.();
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);

  const problems: string[] = [];
  const consoleError = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
    problems.push(args.map(String).join(' '));
  });
  try {
    await act(async () => {
      hydrateRoot(container, ui(), { onRecoverableError: (error) => problems.push(String(error)) });
    });
  } finally {
    consoleError.mockRestore();
  }
  return { container, html, problems };
}
