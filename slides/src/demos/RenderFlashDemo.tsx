import { createContext, memo, use, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

/**
 * A live component tree on the slide. Every box is a real component; when it renders, its frame
 * flashes and its counter goes up. The boxes are nested exactly like the tree, so the room can see
 * that a render flows down from the component whose state changed.
 */

type Density = { compact: boolean; toggle: () => void };
const DensityContext = createContext<Density | null>(null);

const MEMBERS = [
  { id: 'm01', name: 'Ayşe Yılmaz', title: 'Frontend' },
  { id: 'm02', name: 'Mehmet Demir', title: 'Backend' },
  { id: 'm03', name: 'Zeynep Kaya', title: 'Tasarım' },
  { id: 'm05', name: 'İlker Öztürk', title: 'Frontend' },
];

/** Counts committed renders of the calling component and flashes its frame from the second one on. */
function useRenderFlash() {
  const ref = useRef<HTMLDivElement>(null);
  const count = useRef(0);
  const committed = useRef<object | null>(null);
  // A fresh object per render: StrictMode replays effects with the same render, which we skip.
  const renderId = {};

  useLayoutEffect(() => {
    if (committed.current === renderId) return;
    committed.current = renderId;
    count.current += 1;
    const element = ref.current;
    if (!element) return;
    const badge = element.querySelector(':scope > .rf-head > .rf-count');
    if (badge) badge.textContent = `${count.current}×`;
    if (count.current > 1) {
      element.animate(
        [
          { boxShadow: '0 0 0 5px #f5a000', backgroundColor: '#fff1b8' },
          { boxShadow: '0 0 0 0 rgba(245, 160, 0, 0)' },
        ],
        { duration: 900, easing: 'ease-out' },
      );
    }
  });

  return ref;
}

function Box({
  name,
  note,
  className,
  children,
}: {
  name: string;
  note?: string;
  className?: string;
  children?: ReactNode;
}) {
  const ref = useRenderFlash();
  return (
    <div ref={ref} className={`rf-box ${className ?? ''}`}>
      <div className="rf-head">
        <span className="rf-name">{name}</span>
        {note && <span className="rf-note">{note}</span>}
        <span className="rf-count" />
      </div>
      {children}
    </div>
  );
}

function DensityProvider({ children }: { children: ReactNode }) {
  const [compact, setCompact] = useState(false);
  return (
    <DensityContext value={{ compact, toggle: () => setCompact((value) => !value) }}>
      <Box name="DensityProvider" note="state: compact" className="rf-root">
        {children}
      </Box>
    </DensityContext>
  );
}

function useDensity() {
  const density = use(DensityContext);
  if (!density) throw new Error('useDensity must be used inside DensityProvider');
  return density;
}

function App() {
  const [query, setQuery] = useState('');
  const needle = query.toLocaleLowerCase('tr');
  const visible = MEMBERS.filter((member) => member.name.toLocaleLowerCase('tr').includes(needle));

  return (
    <Box name="App" note="state: query">
      <div className="rf-row">
        <Header />
        <SearchBox value={query} onChange={setQuery} />
        <DensityToggle />
      </div>
      <MemberList members={visible} />
      <Footer />
    </Box>
  );
}

function Header() {
  return <Box name="Header" className="rf-leaf" />;
}

function Footer() {
  return <Box name="Footer" className="rf-leaf" />;
}

function SearchBox({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <Box name="SearchBox" className="rf-leaf">
      <input
        className="rf-input"
        value={value}
        placeholder="İsimle ara"
        aria-label="İsimle ara"
        onChange={(event) => onChange(event.target.value)}
      />
    </Box>
  );
}

function DensityToggle() {
  const { compact, toggle } = useDensity();
  return (
    <Box name="DensityToggle" note="Context" className="rf-leaf">
      <button type="button" className="rf-button" aria-pressed={compact} onClick={toggle}>
        {compact ? 'Normal görünüm' : 'Kompakt görünüm'}
      </button>
    </Box>
  );
}

function MemberList({ members }: { members: typeof MEMBERS }) {
  return (
    <Box name="MemberList">
      <div className="rf-cards">
        {members.map((member) => (
          <MemberCard key={member.id} name={member.name} title={member.title} />
        ))}
        {members.length === 0 && <p className="rf-empty">Kimse yok</p>}
      </div>
    </Box>
  );
}

function MemberCard({ name, title }: { name: string; title: string }) {
  const [favorite, setFavorite] = useState(false);
  const { compact } = useDensity();
  return (
    <Box name="MemberCard" note="state: favorite · Context" className={`rf-card${compact ? ' is-compact' : ''}`}>
      <div className="rf-card-body">
        <span>
          <b>{name}</b>
          {!compact && <em>{title}</em>}
        </span>
        <button
          type="button"
          className="rf-star"
          aria-pressed={favorite}
          aria-label={`${name} favori`}
          onClick={() => setFavorite((value) => !value)}
        >
          {favorite ? '★' : '☆'}
        </button>
      </div>
    </Box>
  );
}

const RULES = [
  {
    title: 'State değişti',
    text: 'O bileşen ve altındaki bütün bileşenler render olur. Yıldız: yalnızca o kart. Arama: App ve altındakiler.',
  },
  {
    title: 'Üst bileşen render oldu',
    text: 'Çocuklar da render olur, props’ları değişmemiş olsa bile. Header ve Footer’a bakalım.',
  },
  {
    title: 'Okunan Context değişti',
    text: 'Context’i okuyan her bileşen render olur, aradaki bileşenler olmaz. MemberList yanıp sönmedi.',
  },
  {
    title: 'Render ≠ DOM güncellemesi',
    text: 'Render, React’in yeni hâli hesaplamasıdır. DOM’a yalnızca gerçekten değişen yazılır.',
  },
];

/**
 * The tree must not re-render when the presenter moves to the next step, or every box would flash.
 * memo skips it as long as `run` (the reset counter) is unchanged.
 */
const LiveTree = memo(function LiveTree({ run }: { run: number }) {
  return (
    <DensityProvider key={run}>
      <App />
    </DensityProvider>
  );
});

/** Step 0: try it. Steps 1–4: the rules appear one by one next to the live tree. */
export function RenderFlashDemo({ step }: { step: number }) {
  const [run, setRun] = useState(0);
  return (
    <div className="rf-demo">
      <LiveTree run={run} />
      <div className="rf-side">
        <ol className="rf-rules">
          {RULES.map((rule, index) => (
            <li key={rule.title} className={index < step ? undefined : 'is-hidden'}>
              <b>{rule.title}</b>
              <span>{rule.text}</span>
            </li>
          ))}
        </ol>
        <button type="button" className="rf-reset" onClick={() => setRun((value) => value + 1)}>
          Sayaçları sıfırla
        </button>
      </div>
    </div>
  );
}
