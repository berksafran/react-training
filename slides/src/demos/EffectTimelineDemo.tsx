import { useCallback, useEffect, useState } from 'react';

/**
 * A chat room component whose effect connects to a room and whose cleanup leaves it.
 * The log shows when the effect and the cleanup really run: on mount, when roomId changes,
 * on unmount, and not when an unrelated state changes. In development, StrictMode mounts the
 * component twice on purpose (connect, leave, connect) to surface a missing cleanup.
 */

type Entry = { id: number; kind: 'effect' | 'cleanup' | 'render'; text: string };

const ROOMS = ['genel', 'frontend', 'backend'];

function ChatRoom({ roomId, unrelated, log }: { roomId: string; unrelated: number; log: (entry: Omit<Entry, 'id'>) => void }) {
  useEffect(() => {
    log({ kind: 'effect', text: `bağlan → #${roomId}` });
    return () => log({ kind: 'cleanup', text: `ayrıl ← #${roomId}` });
  }, [roomId, log]);

  return (
    <div className="et-room">
      <p>
        Sohbet odası <b>#{roomId}</b>
      </p>
      <p className="et-unrelated">İlgisiz değer: {unrelated}</p>
    </div>
  );
}

export function EffectTimelineDemo() {
  const [roomId, setRoomId] = useState('genel');
  const [isShown, setIsShown] = useState(true);
  const [unrelated, setUnrelated] = useState(0);
  const [entries, setEntries] = useState<Entry[]>([]);

  const log = useCallback(
    (entry: Omit<Entry, 'id'>) => setEntries((current) => [...current, { ...entry, id: current.length + 1 }]),
    [],
  );

  return (
    <div className="et-demo">
      <div className="et-controls">
        <div className="et-group">
          <span>Oda</span>
          {ROOMS.map((room) => (
            <button key={room} type="button" aria-pressed={room === roomId} onClick={() => setRoomId(room)}>
              #{room}
            </button>
          ))}
        </div>
        <div className="et-group">
          <button type="button" onClick={() => setUnrelated((value) => value + 1)}>
            İlgisiz state +1
          </button>
          <button type="button" onClick={() => setIsShown((value) => !value)}>
            {isShown ? 'Bileşeni kaldır' : 'Bileşeni göster'}
          </button>
        </div>
        {isShown ? (
          <ChatRoom roomId={roomId} unrelated={unrelated} log={log} />
        ) : (
          <div className="et-room is-empty">Bileşen ekranda değil</div>
        )}
        <code className="et-code">{`useEffect(() => { bağlan(roomId); return () => ayrıl(roomId); }, [roomId]);`}</code>
      </div>
      <div className="et-log">
        <div className="et-log-bar">
          <span>Effect günlüğü</span>
          <button type="button" onClick={() => setEntries([])}>
            Temizle
          </button>
        </div>
        <ol>
          {entries.map((entry) => (
            <li key={entry.id} className={`et-entry et-entry--${entry.kind}`}>
              <span className="et-kind">{entry.kind === 'effect' ? 'effect' : 'cleanup'}</span>
              {entry.text}
            </li>
          ))}
          {entries.length === 0 && <li className="et-empty">Henüz bir şey olmadı.</li>}
        </ol>
      </div>
    </div>
  );
}
