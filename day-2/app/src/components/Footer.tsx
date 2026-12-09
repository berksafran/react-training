import { useRenderFlash } from '../render-flash';

export function Footer() {
  const flash = useRenderFlash('Footer');
  return (
    <footer className="footer" ref={flash}>
      Kurumsal React Eğitimi · 2. gün örnek uygulaması
    </footer>
  );
}
