import { useCallback, useEffect } from 'react';
import { broadcast, useRemotePosition, type Position } from './sync';

type Countable = { slides: { steps: number }[] };

export function nextPosition(deck: Countable, slide: number, step: number) {
  const steps = deck.slides[slide]?.steps ?? 1;
  if (step < steps - 1) return { slide, step: step + 1 };
  if (slide < deck.slides.length - 1) return { slide: slide + 1, step: 0 };
  return { slide, step };
}

export function previousPosition(deck: Countable, slide: number, step: number) {
  if (step > 0) return { slide, step: step - 1 };
  if (slide > 0) {
    const previous = slide - 1;
    return { slide: previous, step: Math.max(0, (deck.slides[previous]?.steps ?? 1) - 1) };
  }
  return { slide, step };
}

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

/**
 * Keyboard and clicker navigation, plus syncing between windows.
 * →, Space, PageDown: next step · ←, PageUp: previous · Home/End · F: fullscreen · B: blank screen
 */
export function useDeckKeys(options: {
  deckId: string;
  deck: Countable;
  slide: number;
  step: number;
  go: (position: { slide: number; step: number }) => void;
  onKey?: (event: KeyboardEvent) => boolean;
}) {
  const { deckId, deck, slide, step, go, onKey } = options;

  const move = useCallback(
    (position: { slide: number; step: number }) => {
      go(position);
      broadcast({ deck: deckId, ...position });
    },
    [deckId, go],
  );

  const onRemote = useCallback((position: Position) => go(position), [go]);
  useRemotePosition(deckId, onRemote);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || isTyping(event.target)) return;
      if (onKey?.(event)) return;
      const onButton = event.target instanceof HTMLButtonElement;
      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
          event.preventDefault();
          move(nextPosition(deck, slide, step));
          break;
        case ' ':
        case 'Enter':
          if (onButton) return;
          event.preventDefault();
          move(nextPosition(deck, slide, step));
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          event.preventDefault();
          move(previousPosition(deck, slide, step));
          break;
        case 'Home':
          move({ slide: 0, step: 0 });
          break;
        case 'End':
          move({ slide: deck.slides.length - 1, step: 0 });
          break;
        case 'f':
        case 'F':
          if (document.fullscreenElement) void document.exitFullscreen();
          else void document.documentElement.requestFullscreen();
          break;
        case 'b':
        case 'B':
        case '.':
          document.body.classList.toggle('is-blank');
          break;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [deck, slide, step, move, onKey]);

  return move;
}
