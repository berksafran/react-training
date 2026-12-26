/**
 * A member page whose data comes in two speeds: the member in 300 ms, the projects in 2 s.
 * Three snapshots of the browser (0 ms, 300 ms, 2 s) for three set-ups, one per step:
 * no boundary at all, a loading.tsx for the whole page, and a Suspense boundary around the slow part.
 */

type Frame = 'blank' | 'skeleton' | 'member' | 'full';

type Mode = { title: string; code: string; frames: [Frame, Frame, Frame]; verdict: string };

const MODES: Mode[] = [
  {
    title: 'Sınır yok',
    code: 'const [member, projects] = await Promise.all([…])',
    frames: ['blank', 'blank', 'full'],
    verdict: 'Sayfa en yavaş veriyi bekliyor: kullanıcı 2 saniye boyunca bir önceki sayfaya bakıyor.',
  },
  {
    title: 'loading.tsx',
    code: 'app/members/[id]/loading.tsx',
    frames: ['skeleton', 'skeleton', 'full'],
    verdict: 'Tıklamanın karşılığı hemen geliyor, ama hazır olan üye bilgisi de projeleri bekliyor.',
  },
  {
    title: '<Suspense>',
    code: '<Suspense fallback={<Skeleton />}><Projects /></Suspense>',
    frames: ['skeleton', 'member', 'full'],
    verdict: 'Hazır olan hemen görünüyor, yavaş kısım hazır olunca yerine akıyor (streaming).',
  },
];

const TIMES = ['0 ms', '300 ms', '2 sn'];

function Browser({ frame }: { frame: Frame }) {
  return (
    <div className={`sm-browser is-${frame}`}>
      <p className="sm-bar">/members/m01</p>
      {frame === 'blank' ? (
        <p className="sm-blank">Önceki sayfa ekranda, yeni sayfa bekleniyor…</p>
      ) : (
        <div className="sm-page">
          {frame === 'skeleton' ? (
            <>
              <span className="sm-bone sm-bone--title" />
              <span className="sm-bone" />
            </>
          ) : (
            <>
              <b>Ayşe Yılmaz</b>
              <span>Kıdemli Frontend Geliştirici · Frontend</span>
            </>
          )}
          <p className="sm-section">Projeler</p>
          {frame === 'full' ? (
            <ul>
              <li>Ekip Dizini · Teknik Sorumlu</li>
              <li>Tasarım Sistemi · Katkıda Bulunan</li>
            </ul>
          ) : (
            <>
              <span className="sm-bone" />
              <span className="sm-bone" />
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function StreamingDemo({ step }: { step: number }) {
  const mode = MODES[Math.min(step, MODES.length - 1)]!;

  return (
    <div className="sm-demo">
      <div className="sm-head">
        <ol className="sm-modes">
          {MODES.map((candidate) => (
            <li key={candidate.title} className={candidate === mode ? 'is-active' : undefined}>
              {candidate.title}
            </li>
          ))}
        </ol>
        <code className="sm-code">{mode.code}</code>
      </div>
      <ol className="sm-frames" key={mode.title}>
        {mode.frames.map((frame, i) => (
          <li key={TIMES[i]}>
            <p className="sm-time">{TIMES[i]}</p>
            <Browser frame={frame} />
          </li>
        ))}
      </ol>
      <p className="sm-verdict">{mode.verdict}</p>
    </div>
  );
}
