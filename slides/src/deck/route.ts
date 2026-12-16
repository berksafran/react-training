import { useSyncExternalStore } from 'react';

export type Route =
  | { view: 'home' }
  | { view: 'deck'; deck: string; slide: number; step: number }
  | { view: 'presenter'; deck: string; slide: number; step: number }
  | { view: 'quiz'; deck: string; slide: number; step: number };

// URLs use 1-based slide numbers so they can be read aloud: #/day-1/12/2
export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [first, ...rest] = parts;
  if (!first) return { view: 'home' };
  const toPosition = (values: string[]) => ({
    slide: Math.max(0, Number(values[0] ?? 1) - 1 || 0),
    step: Math.max(0, Number(values[1] ?? 0) || 0),
  });
  if (first === 'presenter' && rest[0]) return { view: 'presenter', deck: rest[0], ...toPosition(rest.slice(1)) };
  if (first === 'quiz' && rest[0]) return { view: 'quiz', deck: rest[0], ...toPosition(rest.slice(1)) };
  return { view: 'deck', deck: first, ...toPosition(rest) };
}

export function toHash(route: Route): string {
  if (route.view === 'home') return '#/';
  const position = `${route.slide + 1}/${route.step}`;
  if (route.view === 'deck') return `#/${route.deck}/${position}`;
  return `#/${route.view}/${route.deck}/${position}`;
}

const subscribe = (callback: () => void) => {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
};

export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash);
}

export function navigate(route: Route) {
  const hash = toHash(route);
  if (window.location.hash !== hash) window.location.replace(hash);
}
