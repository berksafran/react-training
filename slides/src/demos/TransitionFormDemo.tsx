import { memo, useRef, useState, useTransition } from 'react';

/**
 * An invite form backed by a fake server (1.5 s). Without a pending state nothing stops a second
 * click, so the same person gets two invites; with an async transition (an Action) isPending stays
 * true until the request settles, which locks the button with no isLoading state of our own.
 */

type Log = (text: string, tone?: 'good' | 'bad') => void;

const LATENCY_MS = 1500;

function fakeSend(fail: boolean) {
  return new Promise<void>((resolve, reject) =>
    setTimeout(() => (fail ? reject(new Error('500')) : resolve()), LATENCY_MS),
  );
}

function InviteForm({ withTransition, fail, log }: { withTransition: boolean; fail: boolean; log: Log }) {
  const [email, setEmail] = useState('ayse@ornek.com');
  const [sent, setSent] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const nextRequest = useRef(1);

  function request(to: string) {
    const id = nextRequest.current++;
    log(`#${id} istek gitti: ${to}`);
    return fakeSend(fail).then(
      () => log(`#${id} davet gönderildi`, 'good'),
      (reason: unknown) => {
        log(`#${id} hata`, 'bad');
        throw reason;
      },
    );
  }

  function handleSubmit() {
    const to = email;
    if (withTransition) {
      startTransition(async () => {
        try {
          await request(to);
          // After an await React no longer knows which transition this is: wrap the update again.
          startTransition(() => {
            setSent((current) => [...current, to]);
            setError(null);
          });
        } catch {
          startTransition(() => setError('Davet gönderilemedi.'));
        }
      });
      return;
    }
    request(to).then(
      () => {
        setSent((current) => [...current, to]);
        setError(null);
      },
      () => setError('Davet gönderilemedi.'),
    );
  }

  return (
    <div className="tf-form">
      <label className="tf-field">
        <span>E-posta</span>
        <input value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <button type="button" className="tf-submit" disabled={isPending} onClick={handleSubmit}>
        {isPending ? 'Gönderiliyor…' : 'Davet gönder'}
      </button>
      {error && (
        <p className="tf-error" role="alert">
          {error}
        </p>
      )}
      <div className="tf-sent">
        <p>Gönderilen davetler: {sent.length}</p>
        <ul>
          {sent.map((to, index) => {
            const repeat = sent.slice(0, index).includes(to);
            return (
              <li key={index} className={repeat ? 'is-repeat' : undefined}>
                {to}
                {repeat && <span> · aynı kişiye tekrar</span>}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export const TransitionFormDemo = memo(function TransitionFormDemo() {
  const [withTransition, setWithTransition] = useState(false);
  const [fail, setFail] = useState(false);
  const [lines, setLines] = useState<{ id: number; text: string; tone?: 'good' | 'bad' }[]>([]);

  const log: Log = (text, tone) =>
    setLines((current) => [...current.slice(-7), { id: performance.now() + Math.random(), text, tone }]);

  function switchMode(next: boolean) {
    setWithTransition(next);
    setLines([]);
  }

  return (
    <div className="op-demo">
      <div className="op-main">
        <div className="op-switches">
          <button type="button" aria-pressed={!withTransition} onClick={() => switchMode(false)}>
            Bekleme durumu yok
          </button>
          <button type="button" aria-pressed={withTransition} onClick={() => switchMode(true)}>
            <code>{'startTransition(async () => …)'}</code>
          </button>
          <button type="button" className="op-fail" aria-pressed={fail} onClick={() => setFail((value) => !value)}>
            Sunucu hata versin
          </button>
        </div>
        <InviteForm key={String(withTransition)} withTransition={withTransition} fail={fail} log={log} />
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
