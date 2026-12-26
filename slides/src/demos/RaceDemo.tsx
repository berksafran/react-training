import { useEffect, useRef, useState } from 'react';

/**
 * A search box whose requests take different times on the network. Each request is a bar on a time axis,
 * from the moment it is sent to the moment its answer arrives. Without AbortController the last answer to arrive
 * wins, even when it belongs to an older query. With it, older requests are cut off when a new one starts.
 */

const NAMES = [
  'Ayşe Yılmaz',
  'Mehmet Demir',
  'Zeynep Kaya',
  'Çağla Şahin',
  'İlker Öztürk',
  'Ilgaz Arslan',
  'Şule Aydın',
  'Özge Çelik',
  'Ümit Koç',
  'Irmak Yıldız',
  'Burak Polat',
  'Elif Güneş',
  'Can Erdoğan',
  'Deniz Aksoy',
  'Gizem Kurt',
  'Emre Doğan',
  'Selin Özkan',
  'Oğuz Kılıç',
  'Cem Aslan',
  'Ece Tunç',
];

// Earlier keystrokes get slower answers, so the network reliably answers out of order.
const LATENCIES = [2600, 1900, 1200, 600, 400, 300];
const WINDOW_MS = 3200;

type Request = { id: number; query: string; sentAt: number; doneAt: number; status: 'pending' | 'done' | 'aborted' };

const search = (query: string) => {
  const needle = query.trim().toLocaleLowerCase('tr');
  return NAMES.filter((name) => name.toLocaleLowerCase('tr').includes(needle));
};

export function RaceDemo() {
  const [abort, setAbort] = useState(false);
  const [query, setQuery] = useState('');
  const [requests, setRequests] = useState<Request[]>([]);
  const [shown, setShown] = useState<string | null>(null);
  const [now, setNow] = useState(0);
  const origin = useRef<number | null>(null);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  // Moves the time axis while requests are in flight.
  const pending = requests.some((request) => request.status === 'pending');
  useEffect(() => {
    if (!pending) return;
    const id = setInterval(() => setNow(performance.now()), 50);
    return () => clearInterval(id);
  }, [pending]);

  useEffect(() => {
    const active = timers.current;
    return () => active.forEach((timer) => clearTimeout(timer));
  }, []);

  // The list lives in a ref as well, so the event handler can read it without a state updater with side effects.
  const list = useRef<Request[]>([]);
  const commit = (next: Request[]) => {
    list.current = next;
    setRequests(next);
  };

  const send = (next: string) => {
    const sentAt = performance.now();
    if (origin.current === null) origin.current = sentAt;
    setQuery(next);
    setNow(sentAt);

    const current = list.current;
    const latency = LATENCIES[Math.min(current.length, LATENCIES.length - 1)]!;
    const request: Request = {
      id: current.length + 1,
      query: next,
      sentAt,
      doneAt: sentAt + latency,
      status: 'pending',
    };
    // With AbortController the previous request is cut off the moment a new one starts.
    const updated = current.map((old) => {
      if (!abort || old.status !== 'pending') return old;
      clearTimeout(timers.current.get(old.id));
      return { ...old, status: 'aborted' as const, doneAt: sentAt };
    });
    timers.current.set(
      request.id,
      setTimeout(() => {
        commit(list.current.map((one) => (one.id === request.id ? { ...one, status: 'done' as const } : one)));
        setShown(next);
      }, latency),
    );
    commit([...updated, request]);
  };

  const typeAyse = () => {
    reset();
    ['a', 'ay', 'ayş', 'ayşe'].forEach((text, i) => setTimeout(() => send(text), 120 + i * 220));
  };

  const reset = () => {
    timers.current.forEach((timer) => clearTimeout(timer));
    timers.current.clear();
    origin.current = null;
    commit([]);
    setQuery('');
    setShown(null);
  };

  const start = origin.current ?? 0;
  const position = (at: number) => `${Math.min(100, ((at - start) / WINDOW_MS) * 100)}%`;
  const results = shown === null ? [] : search(shown);
  const stale = shown !== null && shown !== query;

  return (
    <div className="rc-demo">
      <div className="rc-controls">
        <label className="rc-field">
          <span>Ekipte ara</span>
          <input value={query} onChange={(event) => send(event.target.value)} placeholder="ayşe" />
        </label>
        <button type="button" onClick={typeAyse}>
          “ayşe” yaz
        </button>
        <label className="rc-toggle">
          <input type="checkbox" checked={abort} onChange={(event) => setAbort(event.target.checked)} />
          AbortController
        </label>
        <button type="button" onClick={reset}>
          Baştan
        </button>
      </div>
      <div className="rc-body">
        <ol className="rc-lanes">
          {requests.map((request) => {
            const end = request.status === 'pending' ? now : request.doneAt;
            return (
              <li key={request.id} className={`rc-lane is-${request.status}`}>
                <span className="rc-query">“{request.query}”</span>
                <span className="rc-track">
                  <span
                    className="rc-bar"
                    style={{
                      left: position(request.sentAt),
                      width: `calc(${position(end)} - ${position(request.sentAt)})`,
                    }}
                  />
                  {request.status !== 'pending' && (
                    <i className="rc-end" style={{ left: position(request.doneAt) }}>
                      {request.status === 'aborted' ? '✕ iptal' : 'cevap'}
                    </i>
                  )}
                </span>
              </li>
            );
          })}
          {requests.length === 0 && <li className="rc-empty">Kutuya yazın ya da “ayşe yaz”a basın.</li>}
        </ol>
        <div className={`rc-result${stale ? ' is-stale' : ''}`}>
          <p className="rc-result-title">Ekrandaki liste {shown === null ? '' : <b>“{shown}” için</b>}</p>
          <ul>
            {results.slice(0, 6).map((name) => (
              <li key={name}>{name}</li>
            ))}
            {results.length > 6 && <li className="rc-more">ve {results.length - 6} kişi daha</li>}
          </ul>
          {stale && (
            <p className="rc-warning">
              Kutuda “{query}” yazıyor, liste “{shown}” için.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
