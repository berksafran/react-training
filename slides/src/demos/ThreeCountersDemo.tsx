import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { useCommitFlash } from './useCommitFlash';

/**
 * Three counters side by side: a plain variable, a ref and state. Each column shows the value the
 * variable really holds (written straight into the DOM, outside React) and the value on screen
 * (what the last render drew). "Render the parent" shows what survives a render.
 */

function Column({
  title,
  verdict,
  shown,
  inside,
  onClick,
}: {
  title: ReactNode;
  verdict: string;
  shown: number;
  inside: RefObject<HTMLSpanElement | null>;
  onClick: () => void;
}) {
  const frame = useCommitFlash<HTMLDivElement>();
  return (
    <div ref={frame} className="tc-column">
      <p className="tc-title">{title}</p>
      <button type="button" className="tc-button" onClick={onClick}>
        +1
      </button>
      <dl className="tc-values">
        <div>
          <dt>Değişkende</dt>
          <dd>
            <span ref={inside}>0</span>
          </dd>
        </div>
        <div>
          <dt>Ekranda</dt>
          <dd>{shown}</dd>
        </div>
        <div>
          <dt>Render</dt>
          <dd data-commits>1×</dd>
        </div>
      </dl>
      <p className="tc-verdict">{verdict}</p>
    </div>
  );
}

function LetCounter() {
  let count = 0;
  const inside = useRef<HTMLSpanElement>(null);
  // After every render the variable starts again from 0: show that.
  useLayoutEffect(() => {
    if (inside.current) inside.current.textContent = String(count);
  });
  return (
    <Column
      title={<code>let count = 0</code>}
      verdict="Değişir, ama render tetiklemez. Her render’da 0’dan başlar."
      shown={count}
      inside={inside}
      onClick={() => {
        count += 1;
        if (inside.current) inside.current.textContent = String(count);
      }}
    />
  );
}

function RefCounter() {
  const count = useRef(0);
  const inside = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (inside.current) inside.current.textContent = String(count.current);
  });
  return (
    <Column
      title={<code>useRef(0)</code>}
      verdict="Render’lar arasında korunur, ama değişince render tetiklemez."
      shown={count.current}
      inside={inside}
      onClick={() => {
        count.current += 1;
        if (inside.current) inside.current.textContent = String(count.current);
      }}
    />
  );
}

function StateCounter() {
  const [count, setCount] = useState(0);
  const inside = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (inside.current) inside.current.textContent = String(count);
  });
  return (
    <Column
      title={<code>useState(0)</code>}
      verdict="Korunur ve değişince React yeniden çizer."
      shown={count}
      inside={inside}
      onClick={() => setCount((value) => value + 1)}
    />
  );
}

export function ThreeCountersDemo() {
  const [, setTick] = useState(0);
  const [run, setRun] = useState(0);
  return (
    <div className="tc-demo">
      <div className="tc-actions">
        <button type="button" onClick={() => setTick((value) => value + 1)}>
          Üst bileşeni render et
        </button>
        <button type="button" className="tc-reset" onClick={() => setRun((value) => value + 1)}>
          Baştan başla
        </button>
      </div>
      <div className="tc-columns" key={run}>
        <LetCounter />
        <RefCounter />
        <StateCounter />
      </div>
    </div>
  );
}
