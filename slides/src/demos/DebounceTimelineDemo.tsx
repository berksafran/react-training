import { useEffect, useRef, useState } from 'react';

/**
 * Three lanes on one time axis: keystrokes, the requests a search box would send without
 * debounce (one per keystroke) and with debounce (one after the typing pauses).
 */

type Mark = { id: number; at: number; label: string };

const WINDOW_MS = 8000;

function Lane({ title, marks, start, span, tone }: { title: string; marks: Mark[]; start: number; span: number; tone: string }) {
  return (
    <div className={`dt-lane dt-lane--${tone}`}>
      <p className="dt-lane-title">
        {title} <b>{marks.length}</b>
      </p>
      <div className="dt-track">
        {marks.map((mark) => (
          <span key={mark.id} className="dt-mark" style={{ left: `${((mark.at - start) / span) * 100}%` }} title={mark.label}>
            <i>{mark.label}</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export function DebounceTimelineDemo() {
  const [value, setValue] = useState('');
  const [delay, setDelay] = useState(300);
  const [keys, setKeys] = useState<Mark[]>([]);
  const [debounced, setDebounced] = useState<Mark[]>([]);
  const [start, setStart] = useState<number | null>(null);
  const counter = useRef(0);
  const nextId = () => (counter.current += 1);

  useEffect(() => {
    if (start === null || !value) return;
    const id = setTimeout(() => {
      setDebounced((current) => [...current, { id: nextId(), at: performance.now(), label: value }]);
    }, delay);
    return () => clearTimeout(id);
  }, [value, delay, start]);

  const onChange = (next: string) => {
    const now = performance.now();
    if (start === null) setStart(now);
    setValue(next);
    setKeys((current) => [...current, { id: nextId(), at: now, label: next }]);
  };

  const reset = () => {
    setValue('');
    setKeys([]);
    setDebounced([]);
    setStart(null);
  };

  const origin = start ?? 0;
  const last = Math.max(origin, ...keys.map((mark) => mark.at), ...debounced.map((mark) => mark.at));
  const span = Math.max(WINDOW_MS, last - origin + 800);

  return (
    <div className="dt-demo">
      <div className="dt-controls">
        <label className="dt-field">
          <span>İsimle ara</span>
          <input value={value} onChange={(event) => onChange(event.target.value)} placeholder="ayşe yılmaz" />
        </label>
        <label className="dt-field dt-delay">
          <span>Gecikme: {delay} ms</span>
          <input type="range" min={100} max={1000} step={100} value={delay} onChange={(event) => setDelay(Number(event.target.value))} />
        </label>
        <button type="button" onClick={reset}>
          Baştan başla
        </button>
      </div>
      <Lane title="Tuş vuruşu" marks={keys} start={origin} span={span} tone="key" />
      <Lane title="Debounce olmadan: istek" marks={keys} start={origin} span={span} tone="raw" />
      <Lane title={`Debounce ile (${delay} ms): istek`} marks={debounced} start={origin} span={span} tone="debounced" />
    </div>
  );
}
