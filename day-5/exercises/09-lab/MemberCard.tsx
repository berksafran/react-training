import { Chip } from '@motif-ui/react';
import { initials, type Member } from '../../shared/team';
import { useFavorites } from './FavoritesContext';
import styles from './MemberCard.module.scss';
import { simulateWork } from './simulate-work';

type MemberCardProps = {
  member: Member;
  isSelected: boolean;
  onSelect: (id: string) => void;
};

/**
 * 1. kontrol noktası. Bu kart pahalı: Profiler'da her birinin birkaç milisaniye sürdüğünü göreceksiniz.
 *
 * TODO: Props'u değişmeyen kart yeniden render edilmesin: kartı memo ile sarın. Sonra TeamDirectory'den
 * gelen props'a bakın: her render'da yeni bir fonksiyon ya da nesne geliyorsa memo işe yaramaz.
 */
export function MemberCard({ member, isSelected, onSelect }: MemberCardProps) {
  simulateWork(member.id);
  const { isFavorite, toggle } = useFavorites();
  const favorite = isFavorite(member.id);
  const className = [styles.card, isSelected && styles.selected, !member.isActive && styles.inactive]
    .filter(Boolean)
    .join(' ');
  const headingId = `card-${member.id}`;

  return (
    <article className={className} aria-labelledby={headingId}>
      <span className={styles.avatar} aria-hidden="true">
        {initials(member.name)}
      </span>
      <div className={styles.text}>
        <h3 id={headingId} className={styles.name}>
          <button type="button" aria-pressed={isSelected} onClick={() => onSelect(member.id)}>
            {member.name}
          </button>
        </h3>
        <p className={styles.title}>{member.title}</p>
        <Chip label={member.department} variant="primary" size="sm" shape="outline" />
      </div>
      <button
        type="button"
        className={styles.favorite}
        aria-pressed={favorite}
        aria-label={`${member.name} favori`}
        onClick={() => toggle(member.id)}
      >
        {favorite ? '★' : '☆'}
      </button>
    </article>
  );
}
