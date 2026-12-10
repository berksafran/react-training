import type { Department } from '../../../shared/team';

export const DEPARTMENT_COLORS = {
  Frontend: '#0b4f8a',
  Backend: '#1f7a4d',
  Mobil: '#7a3e9d',
  Tasarım: '#c1121f',
  Ürün: '#b86e00',
} as const satisfies Record<Department, string>;
