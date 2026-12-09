import { useRenderFlash } from '../render-flash';

export function Header({ count }: { count: number }) {
  const flash = useRenderFlash('Header');
  return (
    <header className="header" ref={flash}>
      <h1>Ekip Dizini</h1>
      <p>{count} kişi</p>
    </header>
  );
}
