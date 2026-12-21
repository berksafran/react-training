import { expectTypeOf, test } from 'vitest';
import { useToggle } from './useToggle';

test('useToggle bir boolean ve bir fonksiyondan oluşan sabit bir ikili döndürür', () => {
  expectTypeOf(useToggle).returns.toEqualTypeOf<readonly [boolean, () => void]>();
});

test('başlangıç değeri isteğe bağlı bir boolean', () => {
  expectTypeOf(useToggle).parameters.toEqualTypeOf<[initial?: boolean]>();
});
