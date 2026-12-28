import type { Department } from '../../../shared/team';

export const DEPARTMENTS: Department[] = ['Frontend', 'Backend', 'Mobil', 'Tasarım', 'Ürün'];

/** A department, or "all" for no filter. */
export type DepartmentChoice = Department | 'all';
