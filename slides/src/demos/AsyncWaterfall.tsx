import { Code } from '../components/Code';

const SEQUENTIAL = `
const member = await getMember(id);
const projects = await getProjects(id);
`;

const PARALLEL = `
const [member, projects] = await Promise.all([
  getMember(id),
  getProjects(id),
]);
`;

const SCALE = 0.55; // stage px per ms
const DURATION = 600;

type Bar = { label: string; start: number };

function Lane({ title, bars, total, play, tone }: { title: string; bars: Bar[]; total: number; play: boolean; tone: 'bad' | 'good' }) {
  return (
    <div className={`lane lane--${tone}${play ? ' is-playing' : ''}`}>
      <p className="lane-title">{title}</p>
      <div className="lane-track">
        {bars.map((bar) => (
          <div key={bar.label} className="lane-row">
            <div
              className="lane-bar"
              style={{
                left: bar.start * SCALE,
                width: DURATION * SCALE,
                animationDelay: `${bar.start}ms`,
                animationDuration: `${DURATION}ms`,
              }}
            >
              {bar.label}
            </div>
          </div>
        ))}
      </div>
      <p className="lane-total" style={{ animationDelay: `${total}ms` }}>
        Toplam ≈ {total} ms
      </p>
    </div>
  );
}

/**
 * Sequential awaits vs Promise.all, animated in real time (600 ms per request).
 * Steps: 0 code · 1 sequential runs · 2 parallel runs next to it
 */
export function AsyncWaterfall({ step }: { step: number }) {
  return (
    <div className="waterfall">
      <div className="waterfall-code">
        <p className="compare-label compare-label--bad">Sıralı: biri bitmeden diğeri başlamaz</p>
        <Code code={SEQUENTIAL} lang="ts" size="sm" />
        <p className={`compare-label compare-label--good${step >= 2 ? '' : ' is-hidden'}`}>Paralel: ikisi aynı anda</p>
        <div className={step >= 2 ? undefined : 'is-hidden'}>
          <Code code={PARALLEL} lang="ts" size="sm" />
        </div>
      </div>
      <div className="waterfall-chart">
        <div className="waterfall-axis">
          {[0, 300, 600, 900, 1200].map((ms) => (
            <span key={ms} style={{ left: ms * SCALE }}>
              {ms} ms
            </span>
          ))}
        </div>
        {step >= 1 && (
          <Lane
            key="seq"
            title="Sıralı"
            tone="bad"
            play
            total={1200}
            bars={[
              { label: 'getMember', start: 0 },
              { label: 'getProjects', start: 600 },
            ]}
          />
        )}
        {step >= 2 && (
          <Lane
            key="par"
            title="Promise.all"
            tone="good"
            play
            total={600}
            bars={[
              { label: 'getMember', start: 0 },
              { label: 'getProjects', start: 0 },
            ]}
          />
        )}
      </div>
    </div>
  );
}
