import { describe, expectTypeOf, it } from 'vitest';
import type { Member } from '../../shared/team';
import { DEPARTMENT_COLORS } from './departmentColors';
import type { MemberFromSchema } from './parseMembers';

describe('bonus tipleri', () => {
  it('DEPARTMENT_COLORS her departmanı içerir ve değerleri literal kalır', () => {
    expectTypeOf(DEPARTMENT_COLORS).toHaveProperty('Ürün');
    expectTypeOf(DEPARTMENT_COLORS.Frontend).toEqualTypeOf<'#0b4f8a'>();
  });

  it('şemadan türeyen tip Member ile aynıdır', () => {
    expectTypeOf<MemberFromSchema>().toEqualTypeOf<Member>();
  });
});
