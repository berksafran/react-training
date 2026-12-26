import { useState, type ReactNode } from 'react';

/**
 * Kutunun genişliğini ResizeObserver ile ölçüp yanında gösteriyor.
 *
 * Hata bildirimi: "Sayfada gezindikçe tarayıcı yavaşlıyor." Profiler'daki görüntü: her render'da yeni bir
 * gözlemci açılıyor, hiçbiri kapanmıyor.
 *
 * TODO: React 19'da callback ref bir temizlik fonksiyonu döndürebilir: React onu eleman kalkarken (ya da ref
 * değişirken) çağırır. Gözlemciyi orada disconnect edin. null kontrolüne de gerek kalmıyor.
 */
export function WidthLabel({ children }: { children: ReactNode }) {
  const [width, setWidth] = useState(0);

  const measure = (node: HTMLDivElement | null) => {
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry?.contentRect.width ?? 0)));
    observer.observe(node);
  };

  return (
    <div ref={measure}>
      {children} <small>{width}px</small>
    </div>
  );
}
