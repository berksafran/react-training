import { initials, type Member } from '../../shared/team';
import styles from './MemberCard.module.scss';

type MemberCardProps = {
  member: Member;
  isSelected: boolean;
  isFavorite: boolean;
  onSelect: (id: string) => void;
  onToggleFavorite: (id: string) => void;
};

/**
 * TODO:
 * - kişinin adıyla adlandırılmış bir <article> (aria-labelledby → başlığın id'si)
 * - baş harflerden avatar, unvan ve MotifUI <Chip> ile departman
 * - ad, başlığın içinde gerçek bir <button>: tıklamak (ya da Enter) kişiyi seçer,
 *   aria-pressed seçili olup olmadığını gösterir
 * - favori düğmesi: aria-label "<ad> favori", aria-pressed, ★ / ☆
 * - MemberCard.module.scss'teki sınıflar; seçili ve pasif kartlar farklı görünür
 */
export function MemberCard({ member }: MemberCardProps) {
  return (
    <article className={styles.card}>
      <h3>{member.name}</h3>
    </article>
  );
}
