import { useLayoutEffect, useRef } from 'react';

/**
 * Counts the committed renders of the calling component, writes the count into the element's
 * `[data-commits]` child and flashes the element from the second commit on.
 * StrictMode replays layout effects with the same render on mount; those replays are skipped.
 */
export function useCommitFlash<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const count = useRef(0);
  const committed = useRef<object | null>(null);
  const renderId = {};

  useLayoutEffect(() => {
    if (committed.current === renderId) return;
    committed.current = renderId;
    count.current += 1;
    const element = ref.current;
    if (!element) return;
    const badge = element.querySelector(':scope [data-commits]');
    if (badge) badge.textContent = `${count.current}×`;
    if (count.current > 1) {
      element.animate(
        [{ boxShadow: '0 0 0 5px #f5a000', backgroundColor: '#fff1b8' }, { boxShadow: '0 0 0 0 rgba(245, 160, 0, 0)' }],
        { duration: 900, easing: 'ease-out' },
      );
    }
  });

  return ref;
}
