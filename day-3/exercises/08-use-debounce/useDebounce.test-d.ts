import { expectTypeOf, test } from 'vitest';
import { useDebounce } from './useDebounce';

test('verilen değerin tipini korur', () => {
  expectTypeOf(useDebounce('ay', 300)).toEqualTypeOf<string>();
  expectTypeOf(useDebounce(42, 300)).toEqualTypeOf<number>();
  expectTypeOf(useDebounce({ department: 'Frontend' }, 300)).toEqualTypeOf<{ department: string }>();
});
