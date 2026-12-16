import type { DeckDefinition, SlideKind } from './types';

const KIND_TAGS: Partial<Record<SlideKind, string>> = {
  predict: 'Tahmin',
  demo: 'Demo',
  exercise: 'Alıştırma',
};

/** One slide with its chrome: schedule block on top, progress through the day's blocks at the bottom. */
export function SlideView({ deck, index, step }: { deck: DeckDefinition; index: number; step: number }) {
  const slide = deck.slides[index];
  if (!slide) return null;
  const block = deck.blocks.find((b) => b.id === slide.block);
  const tag = KIND_TAGS[slide.kind];
  const bare = slide.kind === 'title' || slide.kind === 'section';

  return (
    <div className={`slide slide--${slide.kind}`} data-slide={slide.id}>
      {!bare && (
        <header className="chrome">
          <span className="chrome-block">
            {block && (
              <>
                <span className="chrome-time">
                  {block.start.replace(':', '.')}–{block.end.replace(':', '.')}
                </span>
                {block.title}
              </>
            )}
          </span>
          {tag && <span className={`chrome-tag chrome-tag--${slide.kind}`}>{tag}</span>}
        </header>
      )}
      <div className="slide-body">{slide.render(step)}</div>
      <Progress deck={deck} index={index} />
    </div>
  );
}

function Progress({ deck, index }: { deck: DeckDefinition; index: number }) {
  let offset = 0;
  return (
    <footer className="progress" aria-label={`Slayt ${index + 1} / ${deck.slides.length}`}>
      <div className="progress-track">
        {deck.blocks.map((block) => {
          const count = deck.slides.filter((s) => s.block === block.id).length;
          const start = offset;
          offset += count;
          const done = Math.min(Math.max(index + 1 - start, 0), count);
          const current = index >= start && index < start + count;
          return (
            <div
              key={block.id}
              className={`progress-seg${current ? ' is-current' : ''}`}
              style={{ flexGrow: count }}
              title={block.title}
            >
              <div className="progress-fill" style={{ width: `${count === 0 ? 0 : (done / count) * 100}%` }} />
            </div>
          );
        })}
      </div>
      <span className="progress-count">
        {index + 1} / {deck.slides.length}
      </span>
    </footer>
  );
}
