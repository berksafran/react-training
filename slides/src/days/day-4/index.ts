import type { DeckDefinition } from '../../deck/types';
import { BLOCKS } from './blocks';
import { block1, intro } from './block-1';
import { block2 } from './block-2';
import { block3 } from './block-3';
import { block4 } from './block-4';

export const day4: DeckDefinition = {
  id: 'day-4',
  dayLabel: '4. Gün',
  title: 'Next.js, App Router ve Veri',
  blocks: BLOCKS,
  slides: [...intro, ...block1, ...block2, ...block3, ...block4],
};
