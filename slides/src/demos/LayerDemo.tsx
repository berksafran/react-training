import { useLayoutEffect, useRef, useState } from 'react';
import { Code, type Annotation } from '../components/Code';

/**
 * The cascade, live. Each step loads real CSS into the page (scoped to the demo) and the browser
 * decides which rule wins; the demo then reads the chip's computed colour and names the winner.
 */

type Step = {
  title: string;
  /** What the room sees. */
  shown: string;
  /** What is actually loaded: the same rules, scoped under .ld-stage. */
  loaded: string;
  verdict: string;
  tone: 'bad' | 'good' | 'info';
};

const MOTIF = 'border-radius: 999px; background: #0b4f8a;';
const OURS = 'border-radius: 6px; background: #17703f;';
const OURS_FORCED = 'border-radius: 6px !important; background: #17703f !important;';

const STEPS: Step[] = [
  {
    title: 'Katman yok: güçlü seçici kazanır',
    shown: `
/* MotifUI */
.mtf-Chip.mtf-Chip--pill {
  border-radius: 999px;
  background: #0b4f8a;
}

/* Bizim stilimiz */
.department-tag {
  border-radius: 6px;
  background: #17703f;
}`,
    loaded: `.ld-stage .mtf-Chip.mtf-Chip--pill { ${MOTIF} } .ld-stage .department-tag { ${OURS} }`,
    verdict: 'İki sınıflı seçici tek sınıflıdan güçlü. Bizim kuralımız sonra gelse de kaybeder.',
    tone: 'bad',
  },
  {
    title: '!important ile zorlamak',
    shown: `
/* MotifUI */
.mtf-Chip.mtf-Chip--pill {
  border-radius: 999px;
  background: #0b4f8a;
}

/* Bizim stilimiz */
.department-tag {
  border-radius: 6px !important;
  background: #17703f !important;
}`,
    loaded: `.ld-stage .mtf-Chip.mtf-Chip--pill { ${MOTIF} } .ld-stage .department-tag { ${OURS_FORCED} }`,
    verdict: 'Kazandı, ama artık bu etiketi kimse değiştiremez. Ancak bir !important daha yazarak.',
    tone: 'bad',
  },
  {
    title: '@layer: katman sırası kazanır',
    shown: `
@layer motif-ui, app;

@layer motif-ui {
  .mtf-Chip.mtf-Chip--pill {
    border-radius: 999px;
    background: #0b4f8a;
  }
}

@layer app {
  .department-tag {
    border-radius: 6px;
    background: #17703f;
  }
}`,
    loaded: `@layer motif-ui, app; @layer motif-ui { .ld-stage .mtf-Chip.mtf-Chip--pill { ${MOTIF} } } @layer app { .ld-stage .department-tag { ${OURS} } }`,
    verdict:
      'Seçicimiz daha zayıf, yine de kazanır: app katmanı sırada sonra geliyor. Seçici gücü yalnızca aynı katmanın içinde önemli.',
    tone: 'good',
  },
  {
    title: 'Katman dışındaki kural hepsini yener',
    shown: `
@layer motif-ui, app;

@layer motif-ui { /* … */ }
@layer app { /* … */ }

/* eski global.css, katmansız */
span {
  background: #b4141e;
}`,
    loaded: `@layer motif-ui, app; @layer motif-ui { .ld-stage .mtf-Chip.mtf-Chip--pill { ${MOTIF} } } @layer app { .ld-stage .department-tag { ${OURS} } } .ld-stage span { background: #b4141e; }`,
    verdict: 'En zayıf seçiciyle bile kazandı. Katmana konmamış her stil, bütün katmanlardan sonra gelir.',
    tone: 'info',
  },
];

const WINNERS: Record<string, string> = {
  'rgb(11, 79, 138)': 'MotifUI’nin kuralı',
  'rgb(23, 112, 63)': 'bizim kuralımız',
  'rgb(180, 20, 30)': 'global.css',
};

/** Who wins and who loses, written next to the rule itself (line numbers refer to each step's `shown`). */
const MARKS: Annotation[] = [
  { line: 2, text: 'kazandı: iki sınıf', tone: 'good', from: 0, to: 0 },
  { line: 8, text: 'kaybetti: tek sınıf', tone: 'bad', from: 0, to: 0 },
  { line: 2, text: 'kaybetti', tone: 'bad', from: 1, to: 1 },
  { line: 8, text: 'kazandı: !important', tone: 'good', from: 1, to: 1 },
  { line: 4, text: 'kaybetti: katman önce', tone: 'bad', from: 2, to: 2 },
  { line: 11, text: 'kazandı: katman sonra', tone: 'good', from: 2, to: 2 },
  { line: 3, text: 'kaybetti', tone: 'bad', from: 3, to: 3 },
  { line: 4, text: 'rengi kaybetti', tone: 'bad', from: 3, to: 3 },
  { line: 7, text: 'kazandı: katmansız', tone: 'good', from: 3, to: 3 },
];

const SWATCHES: Record<string, string> = {
  'rgb(11, 79, 138)': '#0b4f8a',
  'rgb(23, 112, 63)': '#17703f',
  'rgb(180, 20, 30)': '#b4141e',
};

export const layerDemoSteps = STEPS.length;

export function LayerDemo({ step }: { step: number }) {
  const current = STEPS[Math.min(step, STEPS.length - 1)]!;
  const chip = useRef<HTMLSpanElement>(null);
  const [computed, setComputed] = useState({ background: '', radius: '' });

  // Read what the browser actually applied. The chip animates between steps, so read again
  // when the transition ends: mid-transition the computed value is still the old one.
  useLayoutEffect(() => {
    const element = chip.current;
    if (!element) return;
    const read = () => {
      const style = getComputedStyle(element);
      setComputed({ background: style.backgroundColor, radius: style.borderTopLeftRadius });
    };
    read();
    element.addEventListener('transitionend', read);
    return () => element.removeEventListener('transitionend', read);
  }, [current]);

  return (
    <div className="ld-demo">
      <style>{current.loaded}</style>
      <div className="ld-code">
        <p className="ld-title">{current.title}</p>
        <Code code={current.shown} lang="css" size="xs" step={Math.min(step, STEPS.length - 1)} annotations={MARKS} />
      </div>
      <div className="ld-stage">
        <p className="ld-caption">Tarayıcıda, şu anda</p>
        <span ref={chip} className="mtf-Chip mtf-Chip--pill department-tag">
          Frontend
        </span>
        <dl className="ld-readout">
          <dt>Kazanan</dt>
          <dd>
            <span className="ld-swatch" style={{ background: SWATCHES[computed.background] ?? computed.background }} />
            {WINNERS[computed.background] ?? computed.background}
          </dd>
          <dt>border-radius</dt>
          <dd>{computed.radius}</dd>
        </dl>
        <p className={`ld-verdict ld-verdict--${current.tone}`}>{current.verdict}</p>
      </div>
    </div>
  );
}
