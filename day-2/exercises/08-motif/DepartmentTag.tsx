import type { Department } from '../../shared/team';
import './department-tag.css';

/** TODO: yerine Chip'in gerçekten kabul ettiği varyantlar gelecek (aşağıdaki 1. adım). */
export type ChipVariant = string;

/**
 * TODO:
 * 1. Her departmana bir Chip varyantı, `as const satisfies Record<Department, ChipVariant>` ile:
 *    böylece eksik bir departman derleme hatası olur ve her değer literal kalır.
 *    ChipVariant MotifUI'nin kendi props'undan okunur: NonNullable<ComponentProps<typeof Chip>['variant']>
 * 2. span yerine MotifUI'nin Chip'i: label, departmanın varyantı, size "sm"
 *    ve className "department-tag". Chip'in props'u için: https://docs.motif-ui.com
 */
export const DEPARTMENT_VARIANTS = {
  Frontend: 'primary',
  Backend: 'secondary',
};

export function DepartmentTag({ department }: { department: Department }) {
  return <span className="department-tag">{department}</span>;
}
