import { expectTypeOf, test } from 'vitest';
import type { SearchErrorBody } from './app/api/search/route';

test('SearchErrorBody: hangi alanın neden reddedildiğini söyleyen tipli gövde', () => {
  expectTypeOf<SearchErrorBody>().toEqualTypeOf<{ error: { field: 'q' | 'department'; message: string } }>();
});
