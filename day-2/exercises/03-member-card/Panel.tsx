/**
 * TODO: props'un tipleri.
 * - icon, <svg> ya da <span> gibi bir JSX elemanı olmalı. Düz bir metin derlenmemeli.
 * - children: React'in çizebildiği her şey.
 * Simge başlığın yanında, children başlık alanının altında çizilir.
 */
export type PanelProps = {
  title: string;
};

export function Panel({ title }: PanelProps) {
  return (
    <section className="panel" aria-label={title}>
      <header className="panel-header">
        <h2>{title}</h2>
      </header>
    </section>
  );
}
