import type { ReactNode } from 'react';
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

export function demoSlide(
  base: Base & { heading?: ReactNode; lead?: ReactNode; steps: number; render: (step: number) => ReactNode },
): Slide {
  return {
    ...base,
    kind: 'demo',
    render: (step) => (
      <div className="demo-slide">
        <Heading lead={base.lead}>{base.heading ?? base.title}</Heading>
        <div className="demo-body">{base.render(step)}</div>
      </div>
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
  },
): Slide {
  const script = base.day.replace('-', '');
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
            <ol>
              <li>
                <b>Testleri başlatalım</b>
                <span>Görevin yanındaki komut. İzleme modunda açık kalır.</span>
              </li>
              <li>
                <b>İşi okuyalım</b>
                <span>Dosyadaki TODO yorumu ne yapılacağını, test adları beklenen davranışı anlatır.</span>
              </li>
              <li>
                <b>Kırmızıdan yeşile</b>
                <span>Her kayıtta testler yeniden çalışır.</span>
              </li>
              <li>
                <b>Sonraki görev</b>
                <span>Hepsi yeşilse sıradaki göreve geçelim.</span>
              </li>
            </ol>
            {base.tip && <p className="exercise-tip">{base.tip}</p>}
          </div>
        </div>
      </div>
    ),
  };
}
