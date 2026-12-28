import { useState, type ReactNode } from 'react';

export function WidthLabel({ children }: { children: ReactNode }) {
  const [width, setWidth] = useState(0);

  // Döndürülen fonksiyonu React eleman kalkarken ya da ref değişirken çağırır: açılan gözlemci kapanır.
  const measure = (node: HTMLDivElement) => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry?.contentRect.width ?? 0)));
    observer.observe(node);
    return () => observer.disconnect();
  };

  return (
    <div ref={measure}>
      {children} <small>{width}px</small>
    </div>
  );
}
