// A render visualizer that needs no browser extension. Every component that calls useRenderFlash flashes
// its element and shows a counter when it renders, so "who re-rendered?" is visible on the page itself.
// It is the same signal as React DevTools' "Highlight updates when components render".
import { useCallback, useLayoutEffect, useRef } from 'react';

const isOn = () => document.documentElement.dataset.renderFlash === 'on';

/** Returns a ref for the component's root element. Counting never causes a render of its own. */
export function useRenderFlash(name: string) {
  const element = useRef<HTMLElement | null>(null);
  const count = useRef(0);
  const committed = useRef<object | null>(null);
  // A fresh object per render: StrictMode replays effects with the same render, which is skipped here.
  const renderId = {};

  const ref = useCallback((node: HTMLElement | null) => {
    element.current = node;
  }, []);

  useLayoutEffect(() => {
    if (committed.current === renderId) return;
    committed.current = renderId;
    count.current += 1;

    const node = element.current;
    if (!node) return;
    node.dataset.renderName = name;
    node.dataset.renders = String(count.current);
    // The first render is the mount: only later ones count as a re-render worth flashing.
    if (count.current > 1 && isOn()) {
      node.animate(
        [{ boxShadow: '0 0 0 4px #f5a000', backgroundColor: '#fff1b8' }, { boxShadow: '0 0 0 0 rgba(245, 160, 0, 0)' }],
        { duration: 900, easing: 'ease-out' },
      );
    }
  });

  return ref;
}

/**
 * The switch lives outside <App>, and flips an attribute on <html> instead of React state:
 * turning the visualizer on must not itself re-render anything.
 */
export function RenderFlashToggle() {
  return (
    <label className="render-toggle">
      <input
        type="checkbox"
        onChange={(event) => {
          document.documentElement.dataset.renderFlash = event.target.checked ? 'on' : 'off';
        }}
      />
      Render’ları göster
    </label>
  );
}
