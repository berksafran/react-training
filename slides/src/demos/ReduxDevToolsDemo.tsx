import { configureStore, createSlice, type PayloadAction, type UnknownAction } from '@reduxjs/toolkit';
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';

/**
 * A real Redux Toolkit store for showing the Redux DevTools browser extension live. It is the same
 * favorites slice as the Redux Toolkit slide, so the action names in the extension match the code the
 * class has already seen, plus a members slice so a typed name becomes an action too. The input's own
 * value stays in useState: only the submitted name goes to the store. configureStore connects to the
 * extension on its own; time travel in the extension replaces the store state, and the list follows it
 * through subscribe.
 */

type Member = { id: string; name: string; team: string };

const membersSlice = createSlice({
  name: 'members',
  initialState: [
    { id: 'm01', name: 'Ayşe Yılmaz', team: 'Ödeme' },
    { id: 'm02', name: 'Mehmet Demir', team: 'Mobil' },
    { id: 'm03', name: 'Zeynep Kaya', team: 'Platform' },
    { id: 'm04', name: 'Can Öztürk', team: 'Ödeme' },
  ] as Member[],
  reducers: {
    // The id comes from the state, not from a random source, so replaying or skipping actions stays deterministic.
    added: (state, action: PayloadAction<string>) => {
      state.push({ id: `m${String(state.length + 1).padStart(2, '0')}`, name: action.payload, team: 'Yeni' });
    },
  },
});

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: [] as string[],
  reducers: {
    toggle: (state, action: PayloadAction<string>) => {
      const i = state.indexOf(action.payload);
      if (i === -1) state.push(action.payload);
      else state.splice(i, 1);
    },
    clear: () => [],
  },
});

const { toggle, clear } = favoritesSlice.actions;
const { added } = membersSlice.actions;

function makeStore() {
  return configureStore({
    reducer: { members: membersSlice.reducer, favorites: favoritesSlice.reducer },
    devTools: { name: '3. gün · favoriler' },
  });
}

// Created on first render, not at import, so the extension lists the store only once this slide is shown.
let store: ReturnType<typeof makeStore> | undefined;
const getStore = () => (store ??= makeStore());

const STEPS: [string, string][] = [
  ['Eylem listesi', 'Her dispatch soldaki listeye bir satır olarak düşer: members/added, favorites/toggle.'],
  ['Action · State · Diff', 'Eylemin taşıdığı veri, sonraki state ve ikisi arasında ne değiştiği.'],
  ['Geri sarma', 'Bir satırda Jump ya da alttaki kaydırıcı: state o ana döner, ekran da onunla.'],
  ['Skip', 'Bir eylemi yok sayıp sonrakileri yeniden hesaplar: “o tık olmasaydı?”'],
];

function formatAction(action: UnknownAction) {
  const payload = 'payload' in action && action.payload !== undefined ? `, payload: '${String(action.payload)}'` : '';
  return `{ type: '${action.type}'${payload} }`;
}

export function ReduxDevToolsDemo() {
  const store = getStore();
  const members = useSyncExternalStore(store.subscribe, () => store.getState().members);
  const favorites = useSyncExternalStore(store.subscribe, () => store.getState().favorites);
  const [name, setName] = useState('');
  const [last, setLast] = useState<UnknownAction | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const shownCount = useRef(members.length);

  // Scroll a newly added member into view; jumping back in DevTools shrinks the list and needs no scroll.
  useEffect(() => {
    const list = listRef.current;
    if (list && members.length > shownCount.current) list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
    shownCount.current = members.length;
  }, [members.length]);
  const connected = '__REDUX_DEVTOOLS_EXTENSION__' in window;

  const send = (action: UnknownAction) => {
    store.dispatch(action);
    setLast(action);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    send(added(trimmed));
    setName('');
  };

  return (
    <div className="rd-demo">
      <section className="rd-app">
        <header className="rd-app-head">
          <b>Ekip dizini</b>
          <span className="rd-count">{favorites.length} favori</span>
          <button type="button" onClick={() => send(clear())} disabled={favorites.length === 0}>
            Temizle
          </button>
        </header>
        <form className="rd-add" onSubmit={onSubmit}>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ad Soyad"
            aria-label="Ad Soyad"
          />
          <button type="submit" disabled={!name.trim()}>
            Ekle
          </button>
        </form>
        <ul className="rd-members" ref={listRef}>
          {members.map((member) => {
            const isFavorite = favorites.includes(member.id);
            return (
              <li key={member.id}>
                <span>
                  <b>{member.name}</b>
                  <small>{member.team}</small>
                </span>
                <button
                  type="button"
                  className="rd-star"
                  aria-pressed={isFavorite}
                  aria-label={`${member.name} favori`}
                  onClick={() => send(toggle(member.id))}
                >
                  {isFavorite ? '★' : '☆'}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="rd-last">
          <span>son eylem</span>
          <code>{last ? formatAction(last) : '—'}</code>
        </p>
      </section>

      <section className="rd-guide">
        <p className={connected ? 'rd-status is-on' : 'rd-status'}>
          {connected ? '● Eklenti bağlı: F12 → Redux sekmesi' : '○ Eklenti yok: Chrome Web Store → “Redux DevTools”'}
        </p>
        <ol className="rd-steps">
          {STEPS.map(([name, text]) => (
            <li key={name}>
              <b>{name}</b>
              <span>{text}</span>
            </li>
          ))}
        </ol>
        <p className="rd-note">
          Ek kurulum yok: <code>configureStore</code> eklentiye kendisi bağlanır. Zustand’da aynı panel{' '}
          <code>devtools()</code> middleware’i ile açılır.
        </p>
      </section>
    </div>
  );
}
