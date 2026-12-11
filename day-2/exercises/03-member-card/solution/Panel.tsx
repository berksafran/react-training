import type { ReactElement, ReactNode } from 'react';

export type PanelProps = {
  title: string;
  /** <svg> ya da <span> gibi bir eleman olmalı: düz bir metin derleme sırasında reddedilir. */
  icon: ReactElement;
  children: ReactNode;
};

/** Kompozisyon: panel çerçeveyi çizer, içine ne konacağına çağıran karar verir. */
export function Panel({ title, icon, children }: PanelProps) {
  return (
    <section className="panel" aria-label={title}>
      <header className="panel-header">
        {icon}
        <h2>{title}</h2>
      </header>
      {children}
    </section>
  );
}
