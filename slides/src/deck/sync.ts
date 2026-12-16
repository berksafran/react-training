import { useEffect } from 'react';

// Keeps the audience window (projector) and the presenter window (laptop) on the same slide.
export type Position = { deck: string; slide: number; step: number };

const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('react-training-deck');

export function broadcast(position: Position) {
  channel?.postMessage(position);
}

export function useRemotePosition(deck: string, onChange: (position: Position) => void) {
  useEffect(() => {
    if (!channel) return;
    const listener = (event: MessageEvent<Position>) => {
      if (event.data.deck === deck) onChange(event.data);
    };
    channel.addEventListener('message', listener);
    return () => channel.removeEventListener('message', listener);
  }, [deck, onChange]);
}
