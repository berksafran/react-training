import { initials, type Department } from '../../../shared/team';

/** MotifUI'nin anlamlı renk token'ları. Tema değişince bu renkler de değişir. */
export const DEPARTMENT_COLORS = {
  Frontend: 'var(--theme-color-semantic-primary-primary-500)',
  Backend: 'var(--theme-color-semantic-secondary-secondary-500)',
  Mobil: 'var(--theme-color-semantic-info-info-500)',
  Tasarım: 'var(--theme-color-semantic-accent-accent-500)',
  Ürün: 'var(--theme-color-semantic-success-success-500)',
} as const satisfies Record<Department, `var(--theme-${string})`>;

type InitialsAvatarProps = { name: string; department: Department };

export function InitialsAvatar({ name, department }: InitialsAvatarProps) {
  return (
    <span
      role="img"
      aria-label={name}
      style={{
        display: 'inline-grid',
        placeItems: 'center',
        width: 44,
        height: 44,
        borderRadius: '50%',
        fontWeight: 700,
        color: '#fff',
        backgroundColor: DEPARTMENT_COLORS[department],
      }}
    >
      {initials(name)}
    </span>
  );
}
