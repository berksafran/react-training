import { useLayoutEffect, useRef, useState } from 'react';
import { Code } from '../components/Code';
import type { CodeLang } from '../components/highlighter';

export type HeapValue = string | { ref: string };

export type HeapObject = {
  id: string;
  kind?: 'object' | 'array';
  entries: [key: string, value: HeapValue][];
  /** Position inside the memory area, in stage pixels. */
  x: number;
  y: number;
  /** Keys whose value just changed in this frame. */
  changed?: string[];
  /** Highlight the whole object as newly created. */
  fresh?: boolean;
};

export type MemoryFrame = {
  /** Line focus for the code, e.g. "3". */
  focus: string;
  vars: { name: string; value: HeapValue; fresh?: boolean }[];
  objects: HeapObject[];
  /** A short caption under the diagram. */
  caption?: string;
};

type Arrow = { key: string; d: string; fresh: boolean };

const isRef = (value: HeapValue): value is { ref: string } => typeof value !== 'string';

/**
 * Variables on the left, objects in memory on the right, arrows for references.
 * Each step of the slide is one frame, so the clicker drives the whole explanation.
 */
export function MemoryDiagram({
  code,
  lang = 'js',
  frames,
  step,
}: {
  code: string;
  lang?: CodeLang;
  frames: MemoryFrame[];
  step: number;
}) {
  const frame = frames[Math.min(step, frames.length - 1)] ?? frames[0];
  const area = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState<Arrow[]>([]);

  useLayoutEffect(() => {
    const root = area.current;
    if (!root || !frame) return;
    const draw = () => {
      const box = root.getBoundingClientRect();
      const scale = box.width / root.offsetWidth || 1;
      const rect = (selector: string) => {
        const el = root.querySelector(selector);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          left: (r.left - box.left) / scale,
          right: (r.right - box.left) / scale,
          top: (r.top - box.top) / scale,
          mid: (r.top + r.height / 2 - box.top) / scale,
        };
      };
      const next: Arrow[] = [];
      const link = (key: string, fromSel: string, target: string, fresh: boolean) => {
        const from = rect(fromSel);
        const to = rect(`[data-obj="${target}"]`);
        if (!from || !to) return;
        const x1 = from.right - 18;
        const y1 = from.mid;
        const x2 = to.left - 4;
        const y2 = to.top + 30;
        const bend = Math.max(60, (x2 - x1) / 2);
        next.push({ key, d: `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`, fresh });
      };
      for (const v of frame.vars) {
        if (isRef(v.value)) link(`v-${v.name}`, `[data-var="${v.name}"]`, v.value.ref, Boolean(v.fresh));
      }
      for (const o of frame.objects) {
        for (const [key, value] of o.entries) {
          if (isRef(value)) link(`o-${o.id}-${key}`, `[data-field="${o.id}.${key}"]`, value.ref, Boolean(o.changed?.includes(key)));
        }
      }
      setArrows(next);
    };
    draw();
    void document.fonts.ready.then(draw);
  }, [frame]);

  if (!frame) return null;

  return (
    <div className="memory">
      <Code code={code} lang={lang} focus={frames.map((f) => f.focus)} step={step} size="sm" />
      <div className="memory-area" ref={area}>
        <p className="memory-label memory-label--vars">Değişkenler</p>
        <p className="memory-label memory-label--heap">Bellekteki nesneler</p>
        <ul className="memory-vars">
          {frame.vars.map((v) => (
            <li key={v.name} className={v.fresh ? 'is-fresh' : undefined}>
              <span className="memory-var-name">{v.name}</span>
              <span className="memory-var-value" data-var={v.name}>
                {isRef(v.value) ? <span className="memory-dot" /> : v.value}
              </span>
            </li>
          ))}
        </ul>
        {frame.objects.map((o) => (
          <div
            key={o.id}
            data-obj={o.id}
            className={`memory-obj${o.fresh ? ' is-fresh' : ''}`}
            style={{ left: o.x, top: o.y }}
          >
            <span className="memory-obj-kind">{o.kind === 'array' ? '[ ]' : '{ }'}</span>
            {o.entries.map(([key, value]) => (
              <div
                key={key}
                className={`memory-field${o.changed?.includes(key) ? ' is-changed' : ''}`}
                data-field={`${o.id}.${key}`}
              >
                <span className="memory-key">{key}</span>
                <span className="memory-val">{isRef(value) ? <span className="memory-dot" /> : value}</span>
              </div>
            ))}
          </div>
        ))}
        <svg className="memory-arrows" aria-hidden="true">
          <defs>
            <marker id="memory-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="memory-head" />
            </marker>
          </defs>
          {arrows.map((a) => (
            <path key={a.key} d={a.d} className={`memory-arrow${a.fresh ? ' is-fresh' : ''}`} markerEnd="url(#memory-head)" />
          ))}
        </svg>
        {frame.caption && <p className="memory-caption">{frame.caption}</p>}
      </div>
    </div>
  );
}
