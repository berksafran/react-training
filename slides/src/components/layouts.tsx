import { Suspense, useEffect, useState, type ReactNode } from 'react';
import type { Slide } from '../deck/types';
import { Code, type Annotation } from './Code';
import type { CodeLang } from './highlighter';

type Base = {
  id: string;
  block: string;
  title: string;
  notes?: string;
};

/* ---------- Building blocks ---------- */

export function Heading({ children, lead }: { children: ReactNode; lead?: ReactNode }) {
  return (
    <div className="heading">
      <h2>{children}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

/** The console panel. Before `revealed`, it asks the room to predict. */
export function Console({
  lines,
  revealed = true,
  label = 'Konsol',
  waiting = 'Sizce ne yazdırır?',
}: {
  lines: string[];
  revealed?: boolean;
  label?: string;
  waiting?: string;
}) {
  return (
    <div className={`console${revealed ? ' is-revealed' : ''}`}>
      <div className="console-bar">{label}</div>
      {revealed && lines.length === 0 ? (
        <p className="console-empty">Henüz bir şey yazılmadı.</p>
      ) : revealed ? (
        <ol className="console-lines">
          {lines.map((line, i) => (
            <li key={i} style={{ animationDelay: `${i * 220}ms` }}>
              {line}
            </li>
          ))}
        </ol>
      ) : (
        <div className="console-wait">
          <span className="console-q">?</span>
          <span>{waiting}</span>
        </div>
      )}
    </div>
  );
}

export function Pill({ tone, children }: { tone: 'bad' | 'good' | 'info'; children: ReactNode }) {
  return <span className={`pill pill--${tone}`}>{children}</span>;
}

/* ---------- Slide factories ---------- */

export function titleSlide(base: Base & { day: string; heading: string; sub: string; meta: string[] }): Slide {
  return {
    ...base,
    kind: 'title',
    steps: 1,
    render: () => (
      <div className="title-slide">
        <p className="title-day">{base.day}</p>
        <h1>{base.heading}</h1>
        <p className="title-sub">{base.sub}</p>
        <ul className="title-meta">
          {base.meta.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
    ),
  };
}

export function sectionSlide(base: Base & { time: string; heading: string; points: string[] }): Slide {
  return {
    ...base,
    kind: 'section',
    steps: 1,
    render: () => (
      <div className="section-slide">
        <p className="section-time">{base.time}</p>
        <h1>{base.heading}</h1>
        <ul className="section-points">
          {base.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    ),
  };
}

export function statementSlide(base: Base & { statement: ReactNode; sub?: ReactNode; aside?: ReactNode }): Slide {
  return {
    ...base,
    kind: 'content',
    steps: 1,
    render: () => (
      <div className="statement-slide">
        <p className="statement">{base.statement}</p>
        {base.sub && <p className="statement-sub">{base.sub}</p>}
        {base.aside}
      </div>
    ),
  };
}

export function listSlide(
  base: Base & { heading?: ReactNode; lead?: ReactNode; items: ReactNode[]; reveal?: boolean; aside?: ReactNode },
): Slide {
  const steps = base.reveal ? base.items.length : 1;
  return {
    ...base,
    kind: 'content',
    steps,
    render: (step) => (
      <div className={`list-slide${base.aside ? ' has-aside' : ''}`}>
        <Heading lead={base.lead}>{base.heading ?? base.title}</Heading>
        <div className="list-cols">
          <ul className="points">
            {base.items.map((item, i) => (
              <li key={i} className={base.reveal && i > step ? 'is-hidden' : undefined}>
                {item}
              </li>
            ))}
          </ul>
          {base.aside && <div className="list-aside">{base.aside}</div>}
        </div>
      </div>
    ),
  };
}

type CodeSpec = {
  code: string;
  lang?: CodeLang;
  focus?: string[];
  annotations?: Annotation[];
  filename?: string;
  size?: 'lg' | 'md' | 'sm' | 'xs';
};

/** Code with step-by-step focus. `side` renders next to the code and receives the step. */
export function codeSlide(
  base: Base &
    CodeSpec & {
      heading?: ReactNode;
      lead?: ReactNode;
      steps?: number;
      side?: (step: number) => ReactNode;
      sideWidth?: 'narrow' | 'wide';
    },
): Slide {
  const steps = base.steps ?? base.focus?.length ?? 1;
  return {
    ...base,
    kind: 'content',
    steps,
    render: (step) => (
      <div className={`code-slide${base.side ? ` has-side side-${base.sideWidth ?? 'narrow'}` : ''}`}>
        <Heading lead={base.lead}>{base.heading ?? base.title}</Heading>
        <div className="code-slide-body">
          <Code
            code={base.code}
            lang={base.lang}
            focus={base.focus}
            step={step}
            annotations={base.annotations}
            filename={base.filename}
            size={base.size}
          />
          {base.side && <div className="code-side">{base.side(step)}</div>}
        </div>
      </div>
    ),
  };
}

type ComparePane = CodeSpec & { label: string; tone: 'bad' | 'good' | 'neutral' };

/** Two code panes side by side. With revealRight, the right pane appears on the second step. */
export function compareSlide(
  base: Base & { heading?: ReactNode; lead?: ReactNode; left: ComparePane; right: ComparePane; revealRight?: boolean; footer?: ReactNode },
): Slide {
  const pane = (spec: ComparePane, hidden: boolean, step: number) => (
    <div className={`compare-pane compare-pane--${spec.tone}${hidden ? ' is-hidden' : ''}`}>
      <p className="compare-label">{spec.label}</p>
      <Code code={spec.code} lang={spec.lang} focus={spec.focus} step={step} annotations={spec.annotations} size={spec.size ?? 'sm'} />
    </div>
  );
  return {
    ...base,
    kind: 'content',
    steps: base.revealRight ? 2 : 1,
    render: (step) => (
      <div className="compare-slide">
        <Heading lead={base.lead}>{base.heading ?? base.title}</Heading>
        <div className="compare-body">
          {pane(base.left, false, step)}
          {pane(base.right, Boolean(base.revealRight) && step < 1, step)}
        </div>
        {base.footer && <div className="compare-footer">{base.footer}</div>}
      </div>
    ),
  };
}

/**
 * The signature slide of the course: show code, let the room predict the output, then reveal it.
 * Step 0 = question, step 1 = answer (+ optional explanation).
 */
export function predictSlide(
  base: Base &
    CodeSpec & {
      heading?: ReactNode;
      lead?: ReactNode;
      output: string[];
      explain?: ReactNode;
      outputLabel?: string;
    },
): Slide {
  return {
    ...base,
    kind: 'predict',
    steps: 2,
    render: (step) => (
      <div className="predict-slide">
        <Heading lead={base.lead}>{base.heading ?? base.title}</Heading>
        <div className="predict-body">
          <Code
            code={base.code}
            lang={base.lang}
            focus={base.focus}
            step={step}
            annotations={base.annotations}
            filename={base.filename}
            size={base.size}
          />
          <div className="predict-side">
            <Console lines={base.output} revealed={step >= 1} label={base.outputLabel} />
            {base.explain && <div className={`predict-explain${step >= 1 ? '' : ' is-hidden'}`}>{base.explain}</div>}
          </div>
        </div>
      </div>
    ),
  };
}

/** One version of a demo's code. Two versions become tabs, labelled like the demo's two switches. */
export type DemoCodePane = CodeSpec & { label: string; tone?: 'bad' | 'good' | 'neutral' };

/** The biggest size at which the pane still fits the demo area without scrolling. */
function paneSize(pane: DemoCodePane): NonNullable<CodeSpec['size']> {
  if (pane.size) return pane.size;
  const lines = pane.code.trim().split('\n').length;
  if (lines <= 12) return 'md';
  if (lines <= 15) return 'sm';
  return 'xs';
}

/**
 * The frame of a demo slide. With `code`, a button swaps the live demo for its code; the demo stays
 * mounted underneath, so its state is still there when we come back. Escape closes the code view.
 */
function DemoFrame({
  heading,
  lead,
  code,
  children,
}: {
  heading: ReactNode;
  lead?: ReactNode;
  code?: DemoCodePane[];
  children: ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);
  const [active, setActive] = useState(0);
  const pane = code?.[active];

  useEffect(() => {
    if (!showCode) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowCode(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showCode]);

  return (
    <div className={`demo-slide${code ? ' has-code' : ''}${showCode ? ' is-code' : ''}`}>
      {/* The lead tells the room what to do with the live demo; the code view needs the room instead. */}
      <Heading lead={showCode ? undefined : lead}>{heading}</Heading>
      {code && (
        <button
          type="button"
          className="demo-code-toggle"
          aria-pressed={showCode}
          onClick={() => setShowCode((value) => !value)}
        >
          {showCode ? 'Demoya dön' : 'Kodu göster'}
        </button>
      )}
      <div className="demo-body">
        <div className={`demo-live${showCode ? ' is-hidden' : ''}`} inert={showCode}>
          {children}
        </div>
        {code && pane && showCode && (
          <div className="demo-code">
            {code.length > 1 ? (
              <div className="demo-code-tabs" role="tablist" aria-label="Kod">
                {code.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    role="tab"
                    aria-selected={index === active}
                    className={`demo-code-tab demo-code-tab--${item.tone ?? 'neutral'}`}
                    onClick={() => setActive(index)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            ) : (
              <p className={`compare-label compare-label--${pane.tone ?? 'neutral'}`}>{pane.label}</p>
            )}
            <div className={`compare-pane compare-pane--${pane.tone ?? 'neutral'}`}>
              {/* Local boundary: the highlighter may still be loading, and the deck's own boundary would blank the slide. */}
              <Suspense fallback={null}>
                <Code
                  key={active}
                  code={pane.code}
                  lang={pane.lang ?? 'tsx'}
                  focus={pane.focus}
                  annotations={pane.annotations}
                  filename={pane.filename}
                  size={paneSize(pane)}
                />
              </Suspense>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function demoSlide(
  base: Base & {
    heading?: ReactNode;
    lead?: ReactNode;
    steps: number;
    render: (step: number) => ReactNode;
    /** The demo's code, shown behind a button. One version, or two (before/after) as tabs. */
    code?: DemoCodePane[];
  },
): Slide {
  return {
    ...base,
    kind: 'demo',
    render: (step) => (
      // Keyed by slide: two demo slides in a row must not share the open/closed state.
      <DemoFrame key={base.id} heading={base.heading ?? base.title} lead={base.lead} code={base.code}>
        {base.render(step)}
      </DemoFrame>
    ),
  };
}

export type ExerciseTask = {
  /** Folder inside day-N/exercises, e.g. "03-member-card". */
  folder: string;
  /** Files to open and edit. */
  open: string[];
  /** Files to read only (legacy code, a ready-made file…). */
  read?: string[];
  /** Terminal commands for this task. Default: the day's test command filtered by the folder number. */
  run?: string[];
  /** What participants should do, one item per step. */
  todo: string[];
};

export type ExerciseMode = 'solo' | 'together';

const FLOWS: Record<ExerciseMode, { title?: string; steps: [string, string][] }> = {
  solo: {
    steps: [
      ['Testleri başlatalım', 'Görevin yanındaki komut. İzleme modunda açık kalır.'],
      ['İşi okuyalım', 'Dosyadaki TODO yorumu ne yapılacağını, test adları beklenen davranışı anlatır.'],
      ['Kırmızıdan yeşile', 'Her kayıtta testler yeniden çalışır.'],
      ['Sonraki görev', 'Hepsi yeşilse sıradaki göreve geçelim.'],
    ],
  },
  together: {
    title: 'Birlikte çözüyoruz',
    steps: [
      ['Testi birlikte okuyalım', 'Hangi davranış bekleniyor? Test adları Türkçe.'],
      ['Neden kırmızı?', 'Önce tahmin: hata nerede, düzeltme ne olmalı?'],
      ['Klavyede bir gönüllü', 'Oda yönlendiriyor, gönüllü yazıyor.'],
      ['Yeşil', 'Biri kendi cümleleriyle neyi neden değiştirdiğimizi anlatıyor.'],
    ],
  },

};

/**
 * The exercise slide. Left: every task with its folder, the exact files to open, its command and
 * what to do. Right: the same short workflow on every exercise slide.
 */
export function exerciseSlide(
  base: Base & {
    heading?: ReactNode;
    minutes: number;
    /** "day-1", "day-2"…: used for the folder path and the default test command. */
    day: string;
    tasks: ExerciseTask[];
    tip?: ReactNode;
    /** solo: everyone works on their own machine. together: the room solves it on the projector. */
    mode?: ExerciseMode;
  },
): Slide {
  const script = base.day.replace('-', '');
  const flow = FLOWS[base.mode ?? 'solo'];
  const compact = base.tasks.length > 3;
  return {
    ...base,
    kind: 'exercise',
    steps: 1,
    render: () => (
      <div className={`exercise-slide${compact ? ' is-compact' : ''}`}>
        <div className="exercise-head">
          <Heading>{base.heading ?? base.title}</Heading>
          <p className="exercise-time">
            <span>{base.minutes}</span> dk
          </p>
        </div>
        <div className="exercise-body">
          <ul className="exercise-tasks">
            {base.tasks.map((task) => (
              <li key={task.folder + task.open.join()}>
                <div className="exercise-task-head">
                  <p className="exercise-folder">
                    <span>{base.day}/exercises/</span>
                    {task.folder}
                  </p>
                  <p className="exercise-run">
                    {(task.run ?? [`npm run ${script} -- ${task.folder.slice(0, 2)}`]).map((command) => (
                      <code key={command}>{command}</code>
                    ))}
                  </p>
                </div>
                <p className="exercise-files">
                  <b>Dosyalar</b>
                  {task.open.map((file) => (
                    <code key={file}>{file}</code>
                  ))}
                  {task.read?.map((file) => (
                    <code key={file} className="is-read">
                      {file} <i>yalnızca okumak için</i>
                    </code>
                  ))}
                </p>
                <ul className="exercise-todo">
                  {task.todo.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="exercise-flow">
            {flow.title && <p className="exercise-flow-title">{flow.title}</p>}
            <ol>
              {flow.steps.map(([title, text]) => (
                <li key={title}>
                  <b>{title}</b>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
            {base.tip && <p className="exercise-tip">{base.tip}</p>}
          </div>
        </div>
      </div>
    ),
  };
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

/**
 * A multiple-choice prediction: the room answers at once, then the answer is revealed.
 * Step 0 = question and options, step 1 = the answer is marked and explained.
 */
export function choiceSlide(
  base: Base &
    Partial<CodeSpec> & {
      heading?: ReactNode;
      lead?: ReactNode;
      options: ReactNode[];
      answer: number;
      explain?: ReactNode;
    },
): Slide {
  return {
    ...base,
    kind: 'predict',
    steps: 2,
    render: (step) => {
      const revealed = step >= 1;
      const options = (
        <div className="choice-side">
          <ol className="choice-options">
            {base.options.map((option, i) => (
              <li
                key={i}
                className={revealed ? (i === base.answer ? 'is-answer' : 'is-wrong') : undefined}
              >
                <span className="choice-letter">{LETTERS[i]}</span>
                <span className="choice-text">{option}</span>
              </li>
            ))}
          </ol>
          {base.explain && <div className={`predict-explain${revealed ? '' : ' is-hidden'}`}>{base.explain}</div>}
        </div>
      );
      return (
        <div className={`choice-slide${base.code ? ' has-code' : ''}`}>
          <Heading lead={base.lead}>{base.heading ?? base.title}</Heading>
          {base.code ? (
            <div className="choice-body">
              <Code
                code={base.code}
                lang={base.lang}
                focus={base.focus}
                step={step}
                annotations={base.annotations}
                filename={base.filename}
                size={base.size}
              />
              {options}
            </div>
          ) : (
            options
          )}
        </div>
      );
    },
  };
}

export type RoundItem = {
  /** Short label for the summary list. */
  label: string;
  prompt: ReactNode;
  code?: string;
  lang?: CodeLang;
  /** Index into the round's choices. */
  answer: number;
  why: ReactNode;
};

/**
 * A sorting game: one scenario at a time, the room picks one of the choices, then it is revealed.
 * Two steps per scenario (question, answer). Earlier scenarios stay listed with their answers.
 */
export function roundSlide(
  base: Base & { heading?: ReactNode; lead?: ReactNode; choices: string[]; items: RoundItem[] },
): Slide {
  return {
    ...base,
    kind: 'predict',
    steps: base.items.length * 2,
    render: (step) => {
      const index = Math.floor(step / 2);
      const revealed = step % 2 === 1;
      const item = base.items[index];
      if (!item) return null;
      return (
        <div className="round-slide">
          <Heading lead={base.lead}>{base.heading ?? base.title}</Heading>
          <div className="round-body">
            <div className="round-card">
              <p className="round-count">
                {index + 1} / {base.items.length}
              </p>
              <div className="round-prompt">{item.prompt}</div>
              {item.code && <Code code={item.code} lang={item.lang ?? 'tsx'} size="sm" />}
              <ol className="round-choices">
                {base.choices.map((choice, i) => (
                  <li key={choice} className={revealed ? (i === item.answer ? 'is-answer' : 'is-wrong') : undefined}>
                    <span className="choice-letter">{LETTERS[i] ?? i + 1}</span>
                    {choice}
                  </li>
                ))}
              </ol>
              <p className={`round-why${revealed ? '' : ' is-hidden'}`}>{item.why}</p>
            </div>
            <ol className="round-history">
              {base.items.map((past, i) => {
                const done = i < index || (i === index && revealed);
                return (
                  <li key={past.label} className={i === index ? 'is-current' : done ? 'is-done' : undefined}>
                    <span>{past.label}</span>
                    <b>{done ? base.choices[past.answer] : ''}</b>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      );
    },
  };
}
