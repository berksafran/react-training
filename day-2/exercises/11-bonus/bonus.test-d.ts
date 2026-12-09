import { describe, expectTypeOf, it } from 'vitest';
import type { Department } from '../../shared/team';
import { DEPARTMENT_COLORS } from './InitialsAvatar';

describe('DEPARTMENT_COLORS', () => {
  it('her departman için bir MotifUI tema token’ı içerir', () => {
    expectTypeOf(DEPARTMENT_COLORS).toExtend<Record<Department, `var(--theme-${string})`>>();
  });
});
