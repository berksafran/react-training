import { useCallback, useEffect, useState } from 'react';
import { navigate } from './route';
import { SlideView } from './SlideView';
import { Stage } from './Stage';
import type { DeckDefinition } from './types';
import { nextPosition, useDeckKeys } from './useDeckKeys';

const minutesOf = (hhmm: string) => {
  const [h = 0, m = 0] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

const clock = (date: Date) => date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/** The presenter view, for the laptop screen: current and next slide, notes, and the time left in the block. */
export function Presenter({ deck, slide, step }: { deck: DeckDefinition; slide: number; step: number }) {
  const index = Math.min(slide, deck.slides.length - 1);
  const current = deck.slides[index];
  const next = nextPosition(deck, index, step);
  const isLast = next.slide === index && next.step === step;
  const now = useNow();
  const [startedAt, setStartedAt] = useState(() => Date.now());

  const go = useCallback(
    (position: { slide: number; step: number }) => navigate({ view: 'presenter', deck: deck.id, ...position }),
    [deck.id],
  );
  const move = useDeckKeys({ deckId: deck.id, deck, slide: index, step, go });

  const block = deck.blocks.find((b) => b.id === current?.block);
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  // Only count down while the block could plausibly be running (e.g. not while rehearsing the evening before).
  const inSession = block ? minutesNow >= minutesOf(block.start) - 30 && minutesNow <= minutesOf(block.end) + 60 : false;
  const left = block && inSession ? minutesOf(block.end) - minutesNow : null;
  const elapsed = Math.floor((now.getTime() - startedAt) / 1000);
  const elapsedLabel = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;

  return (
    <main className="presenter">
      <section className="presenter-current">
        <Stage>
          <SlideView deck={deck} index={index} step={step} />
        </Stage>
      </section>

      <aside className="presenter-side">
        <div className="presenter-next">
          <p className="presenter-label">{isLast ? 'Son slayt' : next.slide === index ? 'Sonraki adım' : 'Sonraki slayt'}</p>
          <Stage className="presenter-next-stage">
            <SlideView deck={deck} index={next.slide} step={next.step} />
          </Stage>
        </div>

        <div className="presenter-times">
          <div>
            <p className="presenter-label">Saat</p>
            <p className="presenter-big">{clock(now)}</p>
          </div>
          <div>
            <p className="presenter-label">Geçen süre</p>
            <button type="button" className="presenter-big presenter-reset" onClick={() => setStartedAt(Date.now())} title="Sıfırla">
              {elapsedLabel}
            </button>
          </div>
          {block && (
            <div>
              <p className="presenter-label">
                {left === null ? 'Blok' : `Blok ${block.end.replace(':', '.')}’da bitiyor`}
              </p>
              {left === null ? (
                <p className="presenter-big">
                  {block.start.replace(':', '.')}–{block.end.replace(':', '.')}
                </p>
              ) : (
                <p className={`presenter-big${left < 10 ? ' is-late' : ''}`}>{left >= 0 ? `${left} dk kaldı` : `${-left} dk aşıldı`}</p>
              )}
            </div>
          )}
        </div>
      </aside>

      <section className="presenter-notes">
        <p className="presenter-label">
          {index + 1}/{deck.slides.length} · {current?.title}
          {current && current.steps > 1 && ` · adım ${step + 1}/${current.steps}`}
        </p>
        <div className="presenter-notes-text">{current?.notes ?? 'Bu slayt için not yok.'}</div>
        <nav className="presenter-nav">
          <button type="button" onClick={() => move({ slide: Math.max(0, index - 1), step: 0 })}>
            ← Önceki slayt
          </button>
          <button type="button" onClick={() => move(next)}>
            İleri →
          </button>
        </nav>
      </section>
    </main>
  );
}
