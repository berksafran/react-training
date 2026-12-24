import { Code } from '../components/Code';

/**
 * Why hooks must not be called conditionally. React does not know hooks by name, only by call order:
 * render 1 fills three numbered slots; in render 2 the condition is false, one call disappears and
 * every later hook reads its neighbour's slot.
 */

const CODE = `
function MemberCard({ showCity }: Props) {
  const [name] = useState('Ayşe');
  if (showCity) {
    const [city] = useState('İstanbul');
  }
  const [isFavorite] = useState(false);
  // …
}
`;

type Slot = { hook: string; value: string; tone?: 'bad' | 'empty' };

const FIRST: Slot[] = [
  { hook: 'name', value: "'Ayşe'" },
  { hook: 'city', value: "'İstanbul'" },
  { hook: 'isFavorite', value: 'false' },
];

const SECOND: Slot[] = [
  { hook: 'name', value: "'Ayşe'" },
  { hook: 'isFavorite', value: "'İstanbul'", tone: 'bad' },
  { hook: '—', value: 'kimse okumadı', tone: 'empty' },
];

function Slots({ title, slots, marked }: { title: string; slots: Slot[]; marked: boolean }) {
  return (
    <section className="hs-render">
      <p className="hs-title">{title}</p>
      <ol className="hs-slots">
        {slots.map((slot, i) => (
          <li key={i} className={marked && slot.tone ? `is-${slot.tone}` : undefined}>
            <span className="hs-index">{i + 1}. yuva</span>
            <span className="hs-hook">{slot.hook}</span>
            <span className="hs-value">{slot.value}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Step 0: the code and render 1. Step 1: render 2 with showCity false. Step 2: the mismatch is marked. */
export function HookSlotsDemo({ step }: { step: number }) {
  return (
    <div className="hs-demo">
      <Code code={CODE} lang="tsx" size="sm" focus={['all', '3-5', '6']} step={step} />
      <div className="hs-renders">
        <Slots title="1. render · showCity: true" slots={FIRST} marked={false} />
        <div className={step >= 1 ? undefined : 'is-hidden'}>
          <Slots title="2. render · showCity: false" slots={SECOND} marked={step >= 2} />
        </div>
        <p className={`hs-caption${step >= 2 ? '' : ' is-hidden'}`}>
          React hook’ları adlarıyla değil, <b>çağrılma sıralarıyla</b> tanır. Sıra her render’da aynı olmalı.
        </p>
      </div>
    </div>
  );
}
