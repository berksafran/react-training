import { Code } from '../components/Code';
import { Console } from '../components/layouts';

type Mode = 'var' | 'let';
/** Which `i` a callback (or memory cell) belongs to. `shared` is the single `var` binding. */
type Tone = 'shared' | 't1' | 't2' | 't3';

type Cell = { scope?: string; value: string; tone: Tone };
type Chip = { id: string; tag: string; tone: Tone };
type StackFrame = { id: string; text: string; sub?: string; kind: 'global' | 'call' | 'callback'; tone?: Tone };

type Frame = {
  focus: string;
  memory: Cell[];
  stack: StackFrame[];
  queue: Chip[];
  printed: string[];
  /** The event loop is moving a callback from the queue to the stack. */
  looping?: boolean;
  reason: string;
};

const code = (keyword: Mode) => `
for (${keyword} i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
`;

const GLOBAL: StackFrame = { id: 'global', text: 'for döngüsü', sub: 'global kod', kind: 'global' };
const SET_TIMEOUT: StackFrame = { id: 'st', text: 'setTimeout(cb, 0)', kind: 'call' };
const sharedChip = (n: number): Chip => ({ id: `cb${n}`, tag: 'ortak i’yi okuyacak', tone: 'shared' });
const turnChip = (n: 1 | 2 | 3): Chip => ({ id: `cb${n}`, tag: `${n}. turun i’sini okuyacak`, tone: `t${n}` });

// Explanation frames; steps 0 (ask) and 1 (answer) come before them.
const FRAMES: Record<Mode, Frame[]> = {
  var: [
    {
      focus: '1-2',
      memory: [{ value: '0', tone: 'shared' }],
      stack: [GLOBAL, SET_TIMEOUT],
      queue: [sharedChip(1)],
      printed: [],
      reason:
        '1. tur (i = 0): setTimeout call stack’e girer, callback’i zamanlayıcıya verir ve hemen çıkar. Süre (0 ms) dolunca callback görev kuyruğuna geçer: çalışmaz, sırasını bekler.',
    },
    {
      focus: '1-2',
      memory: [{ value: '2', tone: 'shared' }],
      stack: [GLOBAL, SET_TIMEOUT],
      queue: [sharedChip(1), sharedChip(2), sharedChip(3)],
      printed: [],
      reason: '2. ve 3. tur da aynı: kuyrukta üç callback birikti. var bellekte tek bir i oluşturur, üç callback da o aynı i’yi okuyacak.',
    },
    {
      focus: '1',
      memory: [{ value: '3', tone: 'shared' }],
      stack: [],
      queue: [sharedChip(1), sharedChip(2), sharedChip(3)],
      printed: [],
      reason: 'Son i++ ile i 3 oldu. 3 < 3 sağlanmadığı için döngü bitti. Global kod tamamlandı, call stack boşaldı.',
    },
    {
      focus: '2',
      memory: [{ value: '3', tone: 'shared' }],
      stack: [{ id: 'run1', text: '() => console.log(i)', sub: 'i okunuyor: 3', kind: 'callback', tone: 'shared' }],
      queue: [sharedChip(2), sharedChip(3)],
      printed: ['3'],
      looping: true,
      reason: 'Event loop kuyruktan ancak call stack boşken iş alır. İlk callback stack’e çıkar ve i’yi şimdi okur. i’nin şu anki değeri: 3.',
    },
    {
      focus: '2',
      memory: [{ value: '3', tone: 'shared' }],
      stack: [{ id: 'run3', text: '() => console.log(i)', sub: 'i okunuyor: 3', kind: 'callback', tone: 'shared' }],
      queue: [],
      printed: ['3', '3', '3'],
      looping: true,
      reason: 'Kalan iki callback da sırayla çalışır ve aynı i’yi okur. Callback’ler çalışmaya başladığında döngü çoktan bitmişti: 3, 3, 3.',
    },
  ],
  let: [
    {
      focus: '1-2',
      memory: [
        { scope: '1. tur', value: '0', tone: 't1' },
        { scope: '2. tur', value: '1', tone: 't2' },
        { scope: '3. tur', value: '2', tone: 't3' },
      ],
      stack: [GLOBAL],
      queue: [turnChip(1), turnChip(2), turnChip(3)],
      printed: [],
      reason:
        'Döngü yine önce sonuna kadar çalışır, callback’ler yine kuyrukta bekler. Fark bellekte: let her tur için yeni bir i oluşturur, her callback kendi turunun i’sini okuyacak.',
    },
    {
      focus: '1',
      memory: [
        { scope: '1. tur', value: '0', tone: 't1' },
        { scope: '2. tur', value: '1', tone: 't2' },
        { scope: '3. tur', value: '2', tone: 't3' },
      ],
      stack: [],
      queue: [turnChip(1), turnChip(2), turnChip(3)],
      printed: [],
      reason: 'Döngü bitti, call stack boşaldı. Event loop artık kuyruktan iş alabilir.',
    },
    {
      focus: '2',
      memory: [
        { scope: '1. tur', value: '0', tone: 't1' },
        { scope: '2. tur', value: '1', tone: 't2' },
        { scope: '3. tur', value: '2', tone: 't3' },
      ],
      stack: [{ id: 'run3', text: '() => console.log(i)', sub: '3. turun i’si: 2', kind: 'callback', tone: 't3' }],
      queue: [],
      printed: ['0', '1', '2'],
      looping: true,
      reason: 'Callback’ler sırayla stack’e çıkar ve her biri kendi turunun i’sini okur: 0, 1, 2.',
    },
  ],
};

const OUTPUT: Record<Mode, string[]> = { var: ['3', '3', '3'], let: ['0', '1', '2'] };

/** Step count for the slide: ask, answer, then one step per explanation frame. */
export const eventLoopSteps = (mode: Mode) => 2 + FRAMES[mode].length;

/**
 * setTimeout in a loop, answered with the runtime itself: memory, call stack, task queue, event loop.
 * Step 0 asks, step 1 shows the output, every later step explains it. Nothing before step 2 hints at the answer.
 */
export function EventLoopDemo({ mode, step }: { mode: Mode; step: number }) {
  const frame = step >= 2 ? FRAMES[mode][Math.min(step - 2, FRAMES[mode].length - 1)] : undefined;
  const isVar = mode === 'var';
  const tag = frame
    ? isVar
      ? 'var: tüm döngü için tek bir i'
      : 'let: her tur için yeni bir i'
    : isVar
      ? 'var ile bir döngü'
      : 'Aynı döngü, bu kez let ile';

  return (
    <div className="loop-demo">
      <div className="loop-code">
        <p className={`loop-tag${frame ? (isVar ? ' is-bad' : ' is-good') : ''}`}>{tag}</p>
        <Code code={code(mode)} lang="js" size="sm" focus={[frame?.focus ?? 'all']} />
        {frame ? (
          <Console lines={frame.printed} label="Konsol · adım adım" />
        ) : (
          <Console lines={OUTPUT[mode]} revealed={step >= 1} />
        )}
        {frame && (
          <p key={step} className="loop-reason">
            {frame.reason}
          </p>
        )}
      </div>

      <div className={`runtime${frame ? '' : ' is-idle'}`} aria-label="JavaScript çalışma zamanı">
        <section className="runtime-memory">
          <p className="runtime-label">Bellek</p>
          <div className="runtime-cells">
            {frame?.memory.map((cell) => (
              <div key={cell.scope ?? 'shared'} className={`runtime-cell tone-${cell.tone}`}>
                {cell.scope && <span className="runtime-cell-scope">{cell.scope}</span>}
                <span className="runtime-cell-name">i</span>
                <span key={cell.value} className="runtime-cell-value">
                  {cell.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="runtime-stack">
          <p className="runtime-label">Call stack</p>
          <ol className="runtime-stack-frames">
            {frame?.stack.map((f) => (
              <li key={f.id} className={`runtime-frame is-${f.kind}${f.tone ? ` tone-${f.tone}` : ''}`}>
                <span className="runtime-frame-text">{f.text}</span>
                {f.sub && <span className="runtime-frame-sub">{f.sub}</span>}
              </li>
            ))}
          </ol>
          {frame && frame.stack.length === 0 && <p className="runtime-empty">boş</p>}
        </section>

        <section className={`runtime-loop${frame?.looping ? ' is-active' : ''}`}>
          <p className="runtime-label">Event loop</p>
          <span className="runtime-loop-icon" aria-hidden="true">
            ↻
          </span>
          <p className="runtime-loop-text">Call stack boşsa kuyruktaki ilk callback’i stack’e taşır.</p>
          {frame?.looping && (
            <span className="runtime-loop-arrow" aria-hidden="true">
              kuyruktan stack’e ↑
            </span>
          )}
        </section>

        <section className="runtime-queue">
          <p className="runtime-label">
            Görev kuyruğu <span>(task queue)</span>
          </p>
          <ol className="runtime-chips">
            {frame?.queue.map((chip) => (
              <li key={chip.id} className={`runtime-chip tone-${chip.tone}`}>
                <span className="runtime-chip-code">{'() => console.log(i)'}</span>
                <span className="runtime-chip-tag">{chip.tag}</span>
              </li>
            ))}
          </ol>
          {frame && frame.queue.length === 0 && <p className="runtime-empty">boş</p>}
        </section>
      </div>
    </div>
  );
}
