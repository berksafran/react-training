import type { Department } from '../../shared/team';

/**
 * TODO: `as const` ve `satisfies Record<Department, string>` ile her departmana bir renk.
 * Tip testi hem eksik bir departmanın hata verdiğini HEM de değerlerin literal kaldığını kontrol eder.
 */
export const DEPARTMENT_COLORS = {
  Frontend: '#0b4f8a',
  Backend: '#1f7a4d',
};
