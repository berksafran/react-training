import type { ReactNode } from 'react';

/** One time block of the day's schedule, e.g. 09.00–10.30. */
export type Block = {
  id: string;
  title: string;
  /** "HH:MM" */
  start: string;
  /** "HH:MM" */
  end: string;
};

export type SlideKind = 'title' | 'section' | 'content' | 'predict' | 'demo' | 'exercise';

export type Slide = {
  id: string;
  block: string;
  /** Shown in the presenter view and the slide overview. */
  title: string;
  kind: SlideKind;
  /** Number of steps inside the slide (code focus, reveals). Defaults to 1. */
  steps: number;
  /** Speaker notes, shown only in the presenter view. */
  notes?: string;
  render: (step: number) => ReactNode;
};

export type DeckDefinition = {
  id: string;
  dayLabel: string;
  title: string;
  blocks: Block[];
  slides: Slide[];
};
