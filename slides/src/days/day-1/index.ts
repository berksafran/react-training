import type { DeckDefinition } from '../../deck/types';
import { BLOCKS } from './blocks';
import { block1, intro } from './block-1';
import { block2 } from './block-2';
import { block3 } from './block-3';
import { block4 } from './block-4';

export const day1: DeckDefinition = {
  id: 'day-1',
  dayLabel: '1. Gün',
  title: 'Modern JavaScript, Fonksiyonel Programlama ve Strict TypeScript',
  blocks: BLOCKS,
  slides: [...intro, ...block1, ...block2, ...block3, ...block4],
};
