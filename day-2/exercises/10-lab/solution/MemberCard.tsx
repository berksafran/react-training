import { Chip } from '@motif-ui/react';
import { initials, type Member } from '../../../shared/team';
import styles from './MemberCard.module.scss';

type MemberCardProps = {
  member: Member;
  isSelected: boolean;
  isFavorite: boolean;
  onSelect: (id: string) => void;
  onToggleFavorite: (id: string) => void;
};

export function MemberCard({ member, isSelected, isFavorite, onSelect, onToggleFavorite }: MemberCardProps) {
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
          {/* Gerçek bir buton: Tab ile gelinir, Enter ve Boşluk ile basılır, ek kod gerekmez. */}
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
        aria-pressed={isFavorite}
        aria-label={`${member.name} favori`}
        onClick={() => onToggleFavorite(member.id)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </article>
  );
}
