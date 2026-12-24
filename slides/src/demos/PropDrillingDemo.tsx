import { createContext, memo, useContext, useState, type ReactNode } from 'react';
import { useCommitFlash } from './useCommitFlash';

/**
 * The same small tree three ways. Every box is a real component that flashes when it renders.
 * - props: favourites live in App and travel down through components that never use them.
 * - context: a provider holds them; only the components that read them render on a change.
 * - context + query: the search text is put into the same context, so every keystroke renders
 *   every consumer, even those that never look at the text. The limit of context.
 */

export type DrillingMode = 'props' | 'context' | 'context-query';

const MEMBERS = [
  { id: 'm01', name: 'Ayşe' },
  { id: 'm02', name: 'Mehmet' },
  { id: 'm03', name: 'Zeynep' },
];

type Role = 'owner' | 'carrier' | 'consumer' | 'plain';

const ROLE_LABELS: Record<Role, string> = {
  owner: 'state burada',
  carrier: 'yalnızca taşıyor',
  consumer: 'kullanıyor',
  plain: '',
};

function Box({ name, role, props, children }: { name: string; role: Role; props?: string; children?: ReactNode }) {
  const ref = useCommitFlash<HTMLDivElement>();
  return (
    <div ref={ref} className={`pd-box pd-box--${role}`}>
      <div className="pd-head">
        <span className="pd-name">{name}</span>
        {role !== 'plain' && <span className="pd-role">{ROLE_LABELS[role]}</span>}
        <span className="pd-count" data-commits />
      </div>
      {props && <p className="pd-props">{props}</p>}
      {children}
    </div>
  );
}

function Star({ name, active, onClick }: { name: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" className="pd-star" aria-pressed={active} aria-label={`${name} favori`} onClick={onClick}>
      {active ? '★' : '☆'}
    </button>
  );
}

const toggled = (ids: string[], id: string) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]);

/* ---------- props ---------- */

type Drilled = { ids: string[]; toggle: (id: string) => void };

function PropsApp() {
  const [ids, setIds] = useState<string[]>([]);
  const toggle = (id: string) => setIds((current) => toggled(current, id));
  return (
    <Box name="App" role="owner">
      <PropsLayout ids={ids} toggle={toggle} />
    </Box>
  );
}

function PropsLayout({ ids, toggle }: Drilled) {
  return (
    <Box name="Layout" role="carrier" props="ids, toggle">
      <div className="pd-row">
        <PropsHeader count={ids.length} />
        <PropsList ids={ids} toggle={toggle} />
      </div>
    </Box>
  );
}

function PropsHeader({ count }: { count: number }) {
  return (
    <Box name="Header" role="carrier" props="count">
      <PropsCount count={count} />
    </Box>
  );
}

function PropsCount({ count }: { count: number }) {
  return (
    <Box name="FavoriteCount" role="consumer" props="count">
      <p className="pd-value">{count} favori</p>
    </Box>
  );
}

function PropsList({ ids, toggle }: Drilled) {
  return (
    <Box name="MemberList" role="carrier" props="ids, toggle">
      <div className="pd-cards">
        {MEMBERS.map((member) => (
          <Box key={member.id} name="MemberCard" role="consumer" props="isFavorite, toggle">
            <p className="pd-value">
              {member.name} <Star name={member.name} active={ids.includes(member.id)} onClick={() => toggle(member.id)} />
            </p>
          </Box>
        ))}
      </div>
    </Box>
  );
}

/* ---------- context ---------- */

type Favorites = Drilled & { query: string; setQuery: (query: string) => void };
const FavoritesContext = createContext<Favorites | null>(null);

function useFavorites() {
  const favorites = useContext(FavoritesContext);
  if (!favorites) throw new Error('useFavorites must be used inside the provider');
  return favorites;
}

function FavoritesProvider({ withQuery, children }: { withQuery: boolean; children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const value: Favorites = { ids, toggle: (id) => setIds((current) => toggled(current, id)), query, setQuery };
  return (
    <FavoritesContext value={value}>
      <Box name="FavoritesProvider" role="owner" props={withQuery ? 'favoriler + arama metni' : 'favoriler'}>
        {children}
      </Box>
    </FavoritesContext>
  );
}

function ContextLayout({ withQuery }: { withQuery: boolean }) {
  return (
    <Box name="Layout" role="plain">
      <div className="pd-row">
        <Box name="Header" role="plain">
          {withQuery && <ContextSearch />}
          <ContextCount />
        </Box>
        <Box name="MemberList" role="plain">
          <div className="pd-cards">
            {MEMBERS.map((member) => (
              <ContextCard key={member.id} id={member.id} name={member.name} />
            ))}
          </div>
        </Box>
      </div>
    </Box>
  );
}

function ContextSearch() {
  const { query, setQuery } = useFavorites();
  return (
    <Box name="SearchBox" role="consumer" props="useFavorites()">
      <input
        className="pd-input"
        value={query}
        placeholder="Ara"
        aria-label="Ara"
        onChange={(event) => setQuery(event.target.value)}
      />
    </Box>
  );
}

function ContextCount() {
  const { ids } = useFavorites();
  return (
    <Box name="FavoriteCount" role="consumer" props="useFavorites()">
      <p className="pd-value">{ids.length} favori</p>
    </Box>
  );
}

function ContextCard({ id, name }: { id: string; name: string }) {
  const { ids, toggle } = useFavorites();
  return (
    <Box name="MemberCard" role="consumer" props="useFavorites()">
      <p className="pd-value">
        {name} <Star name={name} active={ids.includes(id)} onClick={() => toggle(id)} />
      </p>
    </Box>
  );
}

/** The layout element is created once here, so a provider render does not render it again. */
function ContextApp({ withQuery }: { withQuery: boolean }) {
  return (
    <FavoritesProvider withQuery={withQuery}>
      <ContextLayout withQuery={withQuery} />
    </FavoritesProvider>
  );
}

const MODES: { mode: DrillingMode; label: string }[] = [
  { mode: 'props', label: 'Props ile' },
  { mode: 'context', label: 'Context ile' },
  { mode: 'context-query', label: 'Arama da Context’te' },
];

/** memo: moving to the next step must not render the tree, or every box would flash. */
const Tree = memo(function Tree({ mode }: { mode: DrillingMode }) {
  return mode === 'props' ? <PropsApp /> : <ContextApp withQuery={mode === 'context-query'} />;
});

export function PropDrillingDemo({ initial = 'props' }: { initial?: DrillingMode }) {
  const [mode, setMode] = useState<DrillingMode>(initial);
  const [run, setRun] = useState(0);
  return (
    <div className="pd-demo">
      <div className="pd-actions">
        {MODES.map((item) => (
          <button key={item.mode} type="button" aria-pressed={mode === item.mode} onClick={() => setMode(item.mode)}>
            {item.label}
          </button>
        ))}
        <button type="button" className="pd-reset" onClick={() => setRun((value) => value + 1)}>
          Sayaçları sıfırla
        </button>
      </div>
      <div className="pd-tree" key={`${mode}-${run}`}>
        <Tree mode={mode} />
      </div>
    </div>
  );
}
