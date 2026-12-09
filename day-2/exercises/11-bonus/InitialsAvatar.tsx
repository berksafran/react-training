import type { Department } from '../../shared/team';

/**
 * Bonus 2 · Rengini departmandan alan avatar.
 * TODO: her departman MotifUI'nin anlamlı renk token'larından birine eşlenir,
 * 'var(--theme-color-semantic-…-500)' biçiminde. Adlarını bulmak için
 * node_modules/@motif-ui/react/dist/themes/default-theme.css dosyasına bakılabilir. Eksik bir departman derleme hatası vermeli.
 */
export const DEPARTMENT_COLORS = {};

/** TODO: baş harfleri gösteren, rengini departmandan alan yuvarlak bir avatar (role="img", aria-label = ad). */
export function InitialsAvatar({ name, department }: { name: string; department: Department }) {
  void department;
  return <span>{name}</span>;
}
