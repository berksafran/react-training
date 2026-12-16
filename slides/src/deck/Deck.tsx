import { useCallback } from 'react';
import { navigate } from './route';
import { SlideView } from './SlideView';
import { Stage } from './Stage';
import type { DeckDefinition } from './types';
import { useDeckKeys } from './useDeckKeys';

/** The audience view: what goes on the projector. Press P to open the presenter window. */
export function Deck({ deck, slide, step }: { deck: DeckDefinition; slide: number; step: number }) {
  const index = Math.min(slide, deck.slides.length - 1);
  const go = useCallback(
    (position: { slide: number; step: number }) => navigate({ view: 'deck', deck: deck.id, ...position }),
    [deck.id],
  );

  const onKey = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'p' || event.key === 'P') {
        window.open(`#/presenter/${deck.id}/${index + 1}/${step}`, `presenter-${deck.id}`, 'width=1400,height=860');
        return true;
      }
      return false;
    },
    [deck.id, index, step],
  );

  useDeckKeys({ deckId: deck.id, deck, slide: index, step, go, onKey });

  return (
    <main className="audience">
      <Stage>
        <SlideView deck={deck} index={index} step={step} />
      </Stage>
    </main>
  );
}
