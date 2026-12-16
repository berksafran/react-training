type Row = { actor: 'Tarayıcı' | 'Sunucu' | 'React'; text: string; heavy?: boolean };

const CLASSIC: Row[] = [
  { actor: 'Tarayıcı', text: 'GET /ekip' },
  { actor: 'Sunucu', text: 'Sayfanın tamamı: HTML, CSS, JS', heavy: true },
  { actor: 'Tarayıcı', text: 'Kişiye tıklandı → GET /uye/3' },
  { actor: 'Sunucu', text: 'Yine sayfanın tamamı', heavy: true },
  { actor: 'Tarayıcı', text: 'Ekran beyazlar, baştan çizilir. Yazılan arama metni kaybolur.' },
];

const SPA: Row[] = [
  { actor: 'Tarayıcı', text: 'GET /' },
  { actor: 'Sunucu', text: 'Boş bir index.html ve uygulamanın JS’i', heavy: true },
  { actor: 'React', text: 'Kişiye tıklandı → adres #/uye/3 oldu, sayfa yüklenmedi' },
  { actor: 'Sunucu', text: 'Gerekirse yalnızca veri: JSON' },
  { actor: 'React', text: 'Yalnızca değişen kısım yeniden çizilir. Arama metni yerinde.' },
];

function Lane({ title, rows, hidden, tone }: { title: string; rows: Row[]; hidden: boolean; tone: 'bad' | 'good' }) {
  return (
    <section className={`spa-lane spa-lane--${tone}${hidden ? ' is-hidden' : ''}`}>
      <p className="spa-title">{title}</p>
      <ol>
        {rows.map((row) => (
          <li key={row.text} className={row.heavy ? 'is-heavy' : undefined}>
            <span className="spa-actor">{row.actor}</span>
            <span>{row.text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Step 0: the classic multi-page site. Step 1: the same click in a single-page app. */
export function SpaFlow({ step }: { step: number }) {
  return (
    <div className="spa-flow">
      <Lane title="Klasik çok sayfalı site" rows={CLASSIC} hidden={false} tone="bad" />
      <Lane title="Tek sayfalı uygulama (SPA)" rows={SPA} hidden={step < 1} tone="good" />
    </div>
  );
}
