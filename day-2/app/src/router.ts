// A tiny client-side router: the URL changes, the page never reloads. That is what makes this an SPA.
// Day 4 replaces it with the Next.js App Router.
import { useSyncExternalStore } from 'react';

export type Route = { name: 'list' } | { name: 'member'; id: string };

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function parse(hash: string): Route {
  const match = /^#\/uye\/([\w-]+)$/.exec(hash);
  return match?.[1] ? { name: 'member', id: match[1] } : { name: 'list' };
}

/** The current route, re-read whenever the address bar changes (links, back and forward buttons). */
export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  return parse(hash);
}

export const memberHref = (id: string) => `#/uye/${id}`;
export const listHref = '#/';
