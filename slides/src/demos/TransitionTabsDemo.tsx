import { Suspense, memo, use, useEffect, useRef, useState, useTransition, type CSSProperties } from 'react';

/**
 * Profile tabs whose "Gönderiler" and "Fotoğraflar" content comes from a fake server (800 ms) and is
 * read with use() under a Suspense boundary. A plain setTab swaps the visible content for the
 * fallback until the data arrives; the same update inside startTransition keeps the old tab on screen,
 * dimmed, and switches in one step. The log counts how often the empty loading screen appeared.
 */

type TabId = 'about' | 'posts' | 'photos';
type TabState = { id: TabId; request: number; data: Promise<string[]> | null };
type Log = (text: string, tone?: 'good' | 'bad') => void;

const LATENCY_MS = 800;
const LABELS: Record<TabId, string> = { about: 'Hakkında', posts: 'Gönderiler', photos: 'Fotoğraflar' };
const DATA: Record<Exclude<TabId, 'about'>, string[]> = {
  posts: [
    'Yeni tasarım sistemini yayına aldık',
    'React 19 geçişi: ekipten notlar',
    'Kod incelemesinde nelere bakıyoruz?',
    'Performans ölçümünde ilk adımlar',
  ],
  photos: ['Ekip kahvaltısı', 'Hackathon', 'Ofis açılışı', 'Yaz pikniği', 'Konferans', 'Atölye'],
};

function fetchTab(id: Exclude<TabId, 'about'>) {
  return new Promise<string[]>((resolve) => setTimeout(() => resolve(DATA[id]), LATENCY_MS));
}

/** Logs once per mounted instance: StrictMode replays the mount effect on the same instance. */
function useLogOnMount(log: Log, text: string, tone?: 'good' | 'bad') {
  const logged = useRef(false);
  useEffect(() => {
    if (logged.current) return;
    logged.current = true;
    log(text, tone);
  }, [log, text, tone]);
}

function Fallback({ log }: { log: Log }) {
  useLogOnMount(log, 'yükleme ekranı göründü', 'bad');
  return (
    <div className="tt-fallback" role="status">
      <span className="tt-spinner" aria-hidden="true" />
      Yükleniyor…
    </div>
  );
}

function Panel({ tab, log }: { tab: TabState; log: Log }) {
  const items = tab.data ? use(tab.data) : null;
  useLogOnMount(log, `${LABELS[tab.id]} ekranda`, 'good');

  if (tab.id === 'about') {
    return (
      <div className="ac-panel">
        <p className="ac-name">Ayşe Yılmaz</p>
        <p>Kıdemli Frontend Geliştirici · İstanbul</p>
        <p>Tasarım sistemleri ve erişilebilirlik üzerine çalışıyor.</p>
      </div>
    );
  }
  if (tab.id === 'posts') {
    return (
      <ul className="tt-posts">
        {items?.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="tt-photos">
      {items?.map((caption, index) => (
        <li key={caption} style={{ '--hue': index * 55 } as CSSProperties}>
          {caption}
        </li>
      ))}
    </ul>
  );
}

function ProfileTabs({ withTransition, log }: { withTransition: boolean; log: Log }) {
  const [tab, setTab] = useState<TabState>({ id: 'about', request: 0, data: null });
  // The tab the user clicked last: it can run ahead of `tab` while a transition is pending.
  const [requested, setRequested] = useState<TabId>('about');
  const [isPending, startTransition] = useTransition();

  function selectTab(id: TabId) {
    if (id === requested) return;
    if (id !== 'about') log(`${LABELS[id]} istendi`);
    const next: TabState = { id, request: tab.request + 1, data: id === 'about' ? null : fetchTab(id) };
    setRequested(id);
    if (withTransition) {
      startTransition(() => setTab(next));
    } else {
      setTab(next);
    }
  }

  return (
    <div className="ac-tabs">
      <div className="ac-tablist" role="tablist" aria-label="Profil">
        {(Object.keys(LABELS) as TabId[]).map((id) => (
          <button key={id} type="button" role="tab" aria-selected={tab.id === id} onClick={() => selectTab(id)}>
            {LABELS[id]}
            {isPending && requested === id && <span className="tt-dots"> …</span>}
          </button>
        ))}
      </div>
      <div className={`tt-body${isPending ? ' is-pending' : ''}`} aria-busy={isPending}>
        <Suspense fallback={<Fallback log={log} />}>
          <Panel key={tab.request} tab={tab} log={log} />
        </Suspense>
      </div>
    </div>
  );
}

export const TransitionTabsDemo = memo(function TransitionTabsDemo() {
  const [withTransition, setWithTransition] = useState(false);
  const [lines, setLines] = useState<{ id: number; text: string; tone?: 'good' | 'bad' }[]>([]);
  const [flashes, setFlashes] = useState(0);
  // Stable: the panels' mount effects depend on it.
  const [log] = useState(() => {
    const write: Log = (text, tone) => {
      setLines((current) => [...current.slice(-7), { id: performance.now() + Math.random(), text, tone }]);
      if (tone === 'bad') setFlashes((count) => count + 1);
    };
    return write;
  });

  function switchMode(next: boolean) {
    setWithTransition(next);
    setLines([]);
    setFlashes(0);
  }

  return (
    <div className="op-demo">
      <div className="op-main">
        <div className="op-switches">
          <button type="button" aria-pressed={!withTransition} onClick={() => switchMode(false)}>
            <code>setTab(next)</code>
          </button>
          <button type="button" aria-pressed={withTransition} onClick={() => switchMode(true)}>
            <code>{'startTransition(() => setTab(next))'}</code>
          </button>
        </div>
        <ProfileTabs key={String(withTransition)} withTransition={withTransition} log={log} />
      </div>
      <div className="op-log">
        <p className="op-log-bar">
          Sunucu · her sekme {LATENCY_MS} ms · boş ekran: <b className="tt-flashes">{flashes}</b>
        </p>
        <ol>
          {lines.map((line) => (
            <li key={line.id} className={line.tone ? `is-${line.tone}` : undefined}>
              {line.text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
});
