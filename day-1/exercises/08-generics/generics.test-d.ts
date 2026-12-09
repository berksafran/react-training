import { describe, expectTypeOf, it } from 'vitest';
import { findById, first, getProperty, identity, makeResponse, pair } from './generics';
import type { ApiResponse } from './generics';

const member = { id: 'm01', name: 'Ayşe', age: 31 };

describe('generics', () => {
  it('1. identity girdi tipini korur', () => {
    expectTypeOf(identity(42)).toEqualTypeOf<number>();
    expectTypeOf(identity(member)).toEqualTypeOf<typeof member>();
  });

  it('2. first sayı ve üye dizilerinin eleman tipini korur', () => {
    expectTypeOf(first([1, 2])).toEqualTypeOf<number | undefined>();
    expectTypeOf(first([member])).toEqualTypeOf<typeof member | undefined>();
  });

  it('3. pair iki değerin tipini ayrı ayrı korur', () => {
    expectTypeOf(pair('Ayşe', 31)).toEqualTypeOf<[string, number]>();
    expectTypeOf(pair(member, [1, 2])).toEqualTypeOf<[typeof member, number[]]>();
  });

  it('4. ApiResponse farklı veri tiplerini taşır', () => {
    expectTypeOf<ApiResponse<number>>().toEqualTypeOf<{ data: number; fetchedAt: string }>();
    expectTypeOf<ApiResponse<(typeof member)[]>>().toEqualTypeOf<{
      data: (typeof member)[];
      fetchedAt: string;
    }>();
  });

  it('5. makeResponse data tipini çağrıdan çıkarır', () => {
    expectTypeOf(makeResponse([member], '2026-12-09')).toEqualTypeOf<{
      data: (typeof member)[];
      fetchedAt: string;
    }>();
  });

  it('6. findById kaydın kendi tipini döndürür, id alanı olmayanı reddeder', () => {
    expectTypeOf(findById([member], 'm01')).toEqualTypeOf<typeof member | undefined>();
    // @ts-expect-error: id alanı olmayan kayıtlar kabul edilmez
    findById([{ name: 'Ayşe' }], 'm01');
  });

  it('7. getProperty anahtarın gerçek tipini döndürür, olmayan anahtarı reddeder', () => {
    expectTypeOf(getProperty(member, 'name')).toEqualTypeOf<string>();
    expectTypeOf(getProperty(member, 'age')).toEqualTypeOf<number>();
    // @ts-expect-error: nesnede olmayan anahtar verilemez
    getProperty(member, 'email');
  });
});
