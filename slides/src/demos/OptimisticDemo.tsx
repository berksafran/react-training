import { memo, startTransition, useOptimistic, useState } from 'react';

/**
 * Three favorite stars backed by a fake server that takes 1.5 seconds. "Wait for the server" fills the
 * star only after the answer; useOptimistic fills it at once. "Let the server fail" shows the
 * difference on error: the optimistic star returns on its own, the waiting one never moved.
 */

const MEMBERS = ['Ayşe Yılmaz', 'Mehmet Demir', 'Zeynep Kaya'];
const LATENCY_MS = 1500;

type Log = (line: string, tone?: 'good' | 'bad') => void;

function fakeSave(fail: boolean) {
  return new Promise<void>((resolve, reject) =>
    setTimeout(() => (fail ? reject(new Error('500')) : resolve()), LATENCY_MS),
  );
}

function Star({ name, optimistic, fail, log }: { name: string; optimistic: boolean; fail: boolean; log: Log }) {
  const [saved, setSaved] = useState(false);
  const [shown, setShown] = useOptimistic(saved);
  const [waiting, setWaiting] = useState(false);
  const first = name.split(' ')[0];

  const toggle = () => {
    const next = !shown;
    log(`${first}: istek gitti`);
    if (optimistic) {
      startTransition(async () => {
        setShown(next);
        try {
          await fakeSave(fail);
          startTransition(() => setSaved(next));
          log(`${first}: kaydedildi`, 'good');
        } catch {
          log(`${first}: hata, yıldız geri döndü`, 'bad');
        }
      });
      return;
    }
    setWaiting(true);
    fakeSave(fail)
      .then(
        () => {
          setSaved(next);
          log(`${first}: kaydedildi`, 'good');
        },
        () => log(`${first}: hata, hiçbir şey olmadı`, 'bad'),
      )
      .finally(() => setWaiting(false));
  };

  return (
    <li className="op-row">
      <span>{name}</span>
      {waiting && <span className="op-wait">bekleniyor…</span>}
      <button type="button" className="op-star" aria-pressed={shown} aria-label={`${name} favori`} onClick={toggle}>
        {shown ? '★' : '☆'}
      </button>
    </li>
  );
}

export const OptimisticDemo = memo(function OptimisticDemo() {
  const [optimistic, setOptimistic] = useState(false);
  const [fail, setFail] = useState(false);
  const [lines, setLines] = useState<{ id: number; text: string; tone?: 'good' | 'bad' }[]>([]);

  const log: Log = (text, tone) => setLines((current) => [...current.slice(-6), { id: performance.now(), text, tone }]);

  return (
    <div className="op-demo">
      <div className="op-main">
        <div className="op-switches">
          <button type="button" aria-pressed={!optimistic} onClick={() => setOptimistic(false)}>
            Sunucuyu bekle
          </button>
          <button type="button" aria-pressed={optimistic} onClick={() => setOptimistic(true)}>
            <code>useOptimistic</code>
          </button>
          <button type="button" className="op-fail" aria-pressed={fail} onClick={() => setFail((value) => !value)}>
            Sunucu hata versin
          </button>
        </div>
        <ul className="op-list" key={String(optimistic)}>
          {MEMBERS.map((name) => (
            <Star key={name} name={name} optimistic={optimistic} fail={fail} log={log} />
          ))}
        </ul>
      </div>
      <div className="op-log">
        <p className="op-log-bar">Sunucu · her istek {(LATENCY_MS / 1000).toLocaleString('tr')} sn</p>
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
