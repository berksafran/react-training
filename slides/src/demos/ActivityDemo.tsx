import { Activity, memo, useEffect, useState } from 'react';

/**
 * Two tabs, rendered either conditionally or inside <Activity>. The notes tab has a text box and an
 * effect that writes to the log. Conditional rendering loses the text; Activity keeps it, while the
 * effect is still cleaned up when the tab hides.
 */

type Tab = 'profile' | 'notes';
type Log = (line: string) => void;

function ProfilePanel() {
  return (
    <div className="ac-panel">
      <p className="ac-name">Ayşe Yılmaz</p>
      <p>Kıdemli Frontend Geliştirici · Frontend</p>
    </div>
  );
}

function NotesPanel({ log }: { log: Log }) {
  const [draft, setDraft] = useState('');
  useEffect(() => {
    log('Notlar: effect kuruldu');
    return () => log('Notlar: effect temizlendi');
  }, [log]);
  return (
    <div className="ac-panel">
      <textarea
        value={draft}
        placeholder="Bir not yazın, sonra Profil sekmesine geçip geri gelin."
        onChange={(event) => setDraft(event.target.value)}
      />
    </div>
  );
}

function Tabs({ withActivity, log, onMounted }: { withActivity: boolean; log: Log; onMounted: () => void }) {
  const [tab, setTab] = useState<Tab>('notes');
  // Runs after the panel's own effect: clears the lines of the first mount (and StrictMode's replay of it).
  useEffect(() => onMounted(), [onMounted]);
  const mode = (value: Tab) => (tab === value ? 'visible' : 'hidden');

  return (
    <div className="ac-tabs">
      <div className="ac-tablist" role="tablist" aria-label="Profil">
        {(['profile', 'notes'] as const).map((value) => (
          <button key={value} type="button" role="tab" aria-selected={tab === value} onClick={() => setTab(value)}>
            {value === 'profile' ? 'Profil' : 'Notlar'}
          </button>
        ))}
      </div>
      {withActivity ? (
        <>
          <Activity mode={mode('profile')}>
            <ProfilePanel />
          </Activity>
          <Activity mode={mode('notes')}>
            <NotesPanel log={log} />
          </Activity>
        </>
      ) : (
        <>
          {tab === 'profile' && <ProfilePanel />}
          {tab === 'notes' && <NotesPanel log={log} />}
        </>
      )}
    </div>
  );
}

export const ActivityDemo = memo(function ActivityDemo() {
  const [withActivity, setWithActivity] = useState(false);
  const [lines, setLines] = useState<{ id: number; text: string }[]>([]);
  // Stable functions: the panel's effect depends on log and must not re-run on every log line.
  // Lines of one tick are collected first: StrictMode replays a fresh mount as set up, clean up, set up
  // in the same tick, and the room should see that as the single set up it really is.
  const [{ log, clear }] = useState(() => {
    let pending: string[] = [];
    const flush = () => {
      const batch = pending.join('\n').replace(/(kuruldu)\nNotlar: effect temizlendi\nNotlar: effect kuruldu/g, '$1');
      pending = [];
      if (!batch) return;
      const added = batch.split('\n').map((text) => ({ id: performance.now() + Math.random(), text }));
      setLines((current) => [...current, ...added].slice(-6));
    };
    return {
      log: (text: string) => {
        if (pending.push(text) === 1) setTimeout(flush);
      },
      // Drops everything logged so far, including the old tabs' clean up when the mode switches.
      clear: () => {
        pending = [];
        setLines([]);
      },
    };
  });

  return (
    <div className="ac-demo">
      <div className="ac-main">
        <div className="ac-switches">
          <button type="button" aria-pressed={!withActivity} onClick={() => setWithActivity(false)}>
            <code>{"{tab === 'notes' && <NotesPanel />}"}</code>
          </button>
          <button type="button" aria-pressed={withActivity} onClick={() => setWithActivity(true)}>
            <code>{'<Activity mode={…}>'}</code>
          </button>
        </div>
        <Tabs key={String(withActivity)} withActivity={withActivity} log={log} onMounted={clear} />
      </div>
      <div className="op-log">
        <p className="op-log-bar">Effect günlüğü</p>
        <ol>
          {lines.map((line) => (
            <li key={line.id} className={line.text.includes('temizlendi') ? 'is-bad' : 'is-good'}>
              {line.text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
});
