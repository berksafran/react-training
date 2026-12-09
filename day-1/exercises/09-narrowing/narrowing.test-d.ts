import { describe, expectTypeOf, it } from 'vitest';
import type { Member } from '../../shared/team';
import { isMember } from './narrowing';

describe('type guard', () => {
  it('isMember bir type predicate’tir', () => {
    expectTypeOf(isMember).guards.toEqualTypeOf<Member>();
  });

  it('if içinde unknown değer Member olur', () => {
    const value: unknown = JSON.parse('{}');
    if (isMember(value)) {
      expectTypeOf(value).toEqualTypeOf<Member>();
    }
  });
});
