import { initials, type Member } from '../../../shared/team';
import styles from './ProfileCard.module.scss';

export function ProfileCard({ member }: { member: Member }) {
  // CSS Modules .card'ı _card_x7f3a gibi benzersiz bir sınıf adına çevirir: başka hiçbir .card ile çakışmaz.
  const className = [styles.card, !member.isActive && styles.inactive].filter(Boolean).join(' ');

  return (
    <article className={className} aria-label={member.name}>
      <span className={styles.avatar} aria-hidden="true">
        {initials(member.name)}
      </span>
      <div>
        <h3 className={styles.name}>{member.name}</h3>
        <p className={styles.title}>{member.title}</p>
      </div>
    </article>
  );
}
