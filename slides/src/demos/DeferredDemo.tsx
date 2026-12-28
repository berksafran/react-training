import { memo, useDeferredValue, useLayoutEffect, useRef, useState, useTransition, type ReactNode } from 'react';

/**
 * A search box above a deliberately slow list (every row burns a millisecond). In the plain version
 * every key waits for the whole list; with useDeferredValue or useTransition the input is painted
 * first and the list follows. The meter shows how long the last key took to appear on screen.
 */

const FIRST = [
  'Ayşe',
  'Mehmet',
  'Zeynep',
  'Can',
  'Elif',
  'İlker',
  'Ilgaz',
  'Şule',
  'Özge',
  'Ümit',
  'Irmak',
  'Burak',
  'Deniz',
  'Ece',
  'Kaan',
];
const LAST = [
  'Yılmaz',
  'Demir',
  'Kaya',
  'Şahin',
  'Öztürk',
  'Arslan',
  'Aydın',
  'Çelik',
  'Koç',
  'Yıldız',
  'Polat',
  'Güneş',
  'Kurt',
  'Aksoy',
];
const PEOPLE = FIRST.flatMap((first) => LAST.map((last) => `${first} ${last}`));

const ROW_COST_MS = 1;

function SlowRow({ name }: { name: string }) {
  const end = performance.now() + ROW_COST_MS;
  while (performance.now() < end) {
    // A row that is expensive to render.
  }
  return <li>{name}</li>;
}

const SlowList = memo(function SlowList({ query }: { query: string }) {
  const needle = query.trim().toLocaleLowerCase('tr');
  const visible = PEOPLE.filter((name) => name.toLocaleLowerCase('tr').includes(needle));
  return (
    <>
      <p className="dv-count">{visible.length} kişi</p>
      <ul className="dv-list">
        {visible.map((name) => (
          <SlowRow key={name} name={name} />
        ))}
      </ul>
    </>
  );
});

type Mode = 'plain' | 'deferred' | 'transition';

function Search({ mode }: { mode: Mode }) {
  const [query, setQuery] = useState('');
  // Only the transition version keeps a second state for the list; the others read query.
  const [filter, setFilter] = useState('');
  const [isPending, startTransition] = useTransition();
  const deferredQuery = useDeferredValue(query);
  const listQuery = mode === 'deferred' ? deferredQuery : mode === 'transition' ? filter : query;
  const isStale = mode === 'transition' ? isPending : query !== listQuery;
  const typedAt = useRef<number | null>(null);
  const meter = useRef<HTMLElement>(null);

  // After the commit that shows the new letter, wait for the paint and write the delay straight into
  // the DOM: a state update here would render the slow list again.
  useLayoutEffect(() => {
    const started = typedAt.current;
    if (started === null) return;
    typedAt.current = null;
    requestAnimationFrame(() => {
      const ms = Math.round(performance.now() - started);
      if (!meter.current) return;
      meter.current.textContent = `${ms} ms`;
      meter.current.dataset.slow = String(ms > 50);
    });
  }, [query]);

  return (
    <div className="dv-search">
      <div className="dv-top">
        <label className="dv-field">
          <span>İsimle ara</span>
          <input
            value={query}
            placeholder="Hızlıca yazın: “ilker”"
            onChange={(event) => {
              const { value } = event.target;
              typedAt.current = performance.now();
              setQuery(value);
              if (mode === 'transition') startTransition(() => setFilter(value));
            }}
          />
        </label>
        <p className="dv-meter">
          <span>Son harfin ekrana gelmesi</span>
          <b ref={meter}>–</b>
        </p>
      </div>
      <div className={`dv-results${isStale ? ' is-stale' : ''}`} aria-busy={isStale}>
        <SlowList query={listQuery} />
      </div>
    </div>
  );
}

function SearchDemo({ modes }: { modes: [[Mode, ReactNode], [Mode, ReactNode]] }) {
  const [mode, setMode] = useState<Mode>(modes[0][0]);
  return (
    <div className="dv-demo">
      <div className="dv-switches">
        {modes.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={mode === value} onClick={() => setMode(value)}>
            <code>{label}</code>
          </button>
        ))}
      </div>
      <Search key={mode} mode={mode} />
    </div>
  );
}

export const DeferredDemo = memo(function DeferredDemo() {
  return (
    <SearchDemo
      modes={[
        ['plain', '<SlowList query={query} />'],
        ['deferred', '<SlowList query={deferredQuery} />'],
      ]}
    />
  );
});

/** The same search, this time with the list's own state set inside startTransition. */
export const TransitionSearchDemo = memo(function TransitionSearchDemo() {
  return (
    <SearchDemo
      modes={[
        ['plain', 'setFilter(value)'],
        ['transition', 'startTransition(() => setFilter(value))'],
      ]}
    />
  );
});
