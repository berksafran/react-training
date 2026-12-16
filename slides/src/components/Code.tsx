import { use, useLayoutEffect, useMemo, useRef } from 'react';
import { CODE_THEME, highlighterPromise, langId, type CodeLang } from './highlighter';

/** "1-3,5" -> Set{1,2,3,5}. "all" or "" -> null (no focus, everything normal). */
export function parseLines(spec: string | undefined): Set<number> | null {
  if (!spec || spec === 'all') return null;
  const lines = new Set<number>();
  for (const part of spec.split(',')) {
    const [from, to] = part.split('-').map((n) => Number(n.trim()));
    if (from === undefined || Number.isNaN(from)) continue;
    for (let line = from; line <= (to ?? from); line++) lines.add(line);
  }
  return lines;
}

export type Annotation = {
  line: number;
  text: string;
  /** First step the annotation is visible on (default 0). */
  from?: number;
  /** Last step it is visible on (default: forever). */
  to?: number;
  tone?: 'type' | 'bad' | 'good' | 'info';
};

export type CodeProps = {
  code: string;
  lang?: CodeLang;
  /** Line focus per step, e.g. ['all', '1-2', '4']. */
  focus?: string[];
  step?: number;
  annotations?: Annotation[];
  filename?: string;
  size?: 'lg' | 'md' | 'sm' | 'xs';
  className?: string;
};

/**
 * Syntax-highlighted code for the projector. Lines outside the current focus fade out,
 * annotations appear at the end of a line (used for inferred types and short remarks).
 */
export function Code({ code, lang = 'ts', focus, step = 0, annotations = [], filename, size = 'md', className }: CodeProps) {
  const highlighter = use(highlighterPromise);
  const source = useMemo(() => code.replace(/^\n/, '').replace(/\s+$/, ''), [code]);
  const tokens = useMemo(
    () => highlighter.codeToTokens(source, { lang: langId(lang), theme: CODE_THEME }).tokens,
    [highlighter, source, lang],
  );
  const focused = parseLines(focus?.[Math.min(step, (focus?.length ?? 1) - 1)]);
  const pre = useRef<HTMLPreElement>(null);

  // Shrink the font until the widest line (annotations included) fits. Every annotation is
  // always laid out (hidden when inactive), so the size never jumps between steps.
  useLayoutEffect(() => {
    const element = pre.current;
    if (!element) return;
    const fit = () => {
      element.style.fontSize = '';
      for (let i = 0; i < 4 && element.scrollWidth > element.clientWidth + 1; i++) {
        const current = parseFloat(getComputedStyle(element).fontSize);
        const next = Math.max(16, Math.floor(current * (element.clientWidth / element.scrollWidth) * 0.98 * 2) / 2);
        if (next >= current) break;
        element.style.fontSize = `${next}px`;
      }
    };
    fit();
    void document.fonts.ready.then(fit);
  }, [tokens, annotations, size]);

  return (
    <figure className={`code code--${size} ${className ?? ''}`}>
      {filename && <figcaption className="code-file">{filename}</figcaption>}
      <pre ref={pre} className={focused ? 'has-focus' : undefined}>
        {tokens.map((line, i) => {
          const number = i + 1;
          const notes = annotations.filter((a) => a.line === number);
          const isActive = (a: Annotation) => step >= (a.from ?? 0) && step <= (a.to ?? Number.POSITIVE_INFINITY);
          const state = focused ? (focused.has(number) ? ' is-focus' : ' is-dim') : '';
          return (
            <div className={`code-line${state}`} key={number}>
              <span className="code-content">
                {line.length === 0 ? ' ' : line.map((token, j) => (
                  <span key={j} style={{ color: token.color, fontStyle: token.fontStyle === 1 ? 'italic' : undefined }}>
                    {token.content}
                  </span>
                ))}
              </span>
              {notes.map((note) => (
                <span key={note.text} className={`code-note code-note--${note.tone ?? 'type'}${isActive(note) ? '' : ' is-off'}`}>
                  {note.text}
                </span>
              ))}
            </div>
          );
        })}
      </pre>
    </figure>
  );
}
