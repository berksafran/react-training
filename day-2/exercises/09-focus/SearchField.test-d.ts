import type { RefObject } from 'react';
import { describe, expectTypeOf, it } from 'vitest';
import type { SearchFieldProps } from './SearchField';

describe('SearchFieldProps', () => {
  it('ref’i sıradan bir prop olarak kabul eder (React 19)', () => {
    expectTypeOf<SearchFieldProps>().toHaveProperty('ref');
    // useRef<HTMLInputElement>(null)'ın döndürdüğü değer kabul edilmeli.
    expectTypeOf<RefObject<HTMLInputElement | null>>().toExtend<SearchFieldProps['ref']>();
  });

  it('label zorunludur, input’un kendi prop’ları da geçerlidir', () => {
    expectTypeOf<SearchFieldProps['label']>().toEqualTypeOf<string>();
    expectTypeOf<SearchFieldProps>().toHaveProperty('placeholder');
  });
});
