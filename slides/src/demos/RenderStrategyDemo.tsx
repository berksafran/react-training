/**
 * Where and when the HTML of a page is produced, for CSR, SSR, SSG and ISR. One strategy per step:
 * three lanes (build time, request time on the server, the browser) and what the user sees first.
 */

type Strategy = {
  key: string;
  name: string;
  build: string[];
  request: string[];
  browser: string[];
  firstPaint: 'empty' | 'full';
  freshness: string;
  example: string;
};

const STRATEGIES: Strategy[] = [
  {
    key: 'CSR',
    name: 'Client-Side Rendering',
    build: ['Boş bir HTML kabuğu', 'JavaScript paketi'],
    request: ['Herkese aynı boş kabuk'],
    browser: ['JavaScript indirilir, çalışır', 'Veri istenir', 'Liste çizilir'],
    firstPaint: 'empty',
    freshness: 'Her açılışta taze, ama en geç görünen',
    example: '3. günün SPA’sı',
  },
  {
    key: 'SSR',
    name: 'Server-Side Rendering',
    build: ['Yalnızca kod derlenir'],
    request: ['Veri çekilir', 'HTML listeyle birlikte üretilir'],
    browser: ['Dolu HTML hemen görünür', 'Hydration: butonlar canlanır'],
    firstPaint: 'full',
    freshness: 'Her istekte taze',
    example: '/members?department=Frontend',
  },
  {
    key: 'SSG',
    name: 'Static Site Generation',
    build: ['Veri çekilir', 'HTML bir kez üretilir'],
    request: ['Hazır HTML gönderilir'],
    browser: ['Dolu HTML hemen görünür', 'Hydration'],
    firstPaint: 'full',
    freshness: 'Derleme anındaki veri',
    example: 'Şirketin “Hakkımızda” sayfası',
  },
  {
    key: 'ISR',
    name: 'Incremental Static Regeneration',
    build: ['HTML bir kez üretilir'],
    request: ['Hazır HTML gönderilir', 'Süresi dolmuşsa arka planda yeniden üretilir'],
    browser: ['Dolu HTML hemen görünür', 'Hydration'],
    firstPaint: 'full',
    freshness: 'En fazla belirlenen süre kadar eski',
    example: 'Fiyatları saatte bir değişen katalog',
  },
];

const NAMES = ['Ayşe Yılmaz', 'Mehmet Demir', 'Zeynep Kaya', 'Çağla Şahin'];

function Lane({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rs-lane">
      <p className="rs-lane-title">{title}</p>
      <ol>
        {items.map((item, i) => (
          <li key={item} style={{ animationDelay: `${i * 160}ms` }}>
            {item}
          </li>
        ))}
      </ol>
    </div>
  );
}

function FirstPaint({ kind }: { kind: Strategy['firstPaint'] }) {
  return (
    <div className="rs-browser">
      <p className="rs-browser-bar">localhost:3000/members</p>
      {kind === 'empty' ? (
        <div className="rs-browser-empty">
          <code>{'<div id="root"></div>'}</code>
        </div>
      ) : (
        <ul className="rs-browser-list">
          {NAMES.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function RenderStrategyDemo({ step }: { step: number }) {
  const active = STRATEGIES[Math.min(step, STRATEGIES.length - 1)]!;

  return (
    <div className="rs-demo">
      <ol className="rs-tabs">
        {STRATEGIES.map((strategy) => (
          <li key={strategy.key} className={strategy === active ? 'is-active' : undefined}>
            <b>{strategy.key}</b>
            <span>{strategy.name}</span>
          </li>
        ))}
      </ol>
      <div className="rs-body" key={active.key}>
        <div className="rs-lanes">
          <Lane title="Derleme anında" items={active.build} />
          <Lane title="İstek gelince, sunucuda" items={active.request} />
          <Lane title="Tarayıcıda" items={active.browser} />
        </div>
        <div className="rs-side">
          <p className="rs-side-title">Kullanıcının ilk gördüğü</p>
          <FirstPaint kind={active.firstPaint} />
          <dl className="rs-facts">
            <dt>Veri</dt>
            <dd>{active.freshness}</dd>
            <dt>Örnek</dt>
            <dd>{active.example}</dd>
          </dl>
        </div>
      </div>
    </div>
  );
}
