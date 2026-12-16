import { Chip } from '@motif-ui/react';
import type { ComponentProps } from 'react';
import type { Department } from '../../../shared/team';
import './department-tag.css';

/** MotifUI Chip'inin kabul ettiği varyantlar, elle kopyalanmak yerine kendi props'undan okunur. */
export type ChipVariant = NonNullable<ComponentProps<typeof Chip>['variant']>;

export const DEPARTMENT_VARIANTS = {
  Frontend: 'primary',
  Backend: 'secondary',
  Mobil: 'info',
  Tasarım: 'warning',
  Ürün: 'success',
} as const satisfies Record<Department, ChipVariant>;

export function DepartmentTag({ department }: { department: Department }) {
  return <Chip label={department} variant={DEPARTMENT_VARIANTS[department]} size="sm" className="department-tag" />;
}
