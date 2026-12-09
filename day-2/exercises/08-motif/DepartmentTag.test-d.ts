import { describe, expectTypeOf, it } from 'vitest';
import type { Department } from '../../shared/team';
import { DEPARTMENT_VARIANTS, type ChipVariant } from './DepartmentTag';

describe('DEPARTMENT_VARIANTS', () => {
  it('her departman için bir Chip varyantı içerir', () => {
    expectTypeOf(DEPARTMENT_VARIANTS).toExtend<Record<Department, ChipVariant>>();
  });

  it('değerler string’e genişlemez, literal kalır', () => {
    expectTypeOf(DEPARTMENT_VARIANTS.Frontend).not.toEqualTypeOf<string>();
  });
});
