import type { DeckDefinition } from '../../deck/types';
import { BLOCKS } from './blocks';
import { block1, intro } from './block-1';
import { block2 } from './block-2';
import { block3 } from './block-3';
import { block4 } from './block-4';

export const day5: DeckDefinition = {
  id: 'day-5',
  dayLabel: '5. Gün',
  title: 'Performans ve React 19',
  blocks: BLOCKS,
  slides: [...intro, ...block1, ...block2, ...block3, ...block4],
};
