import Link from 'next/link';
import { initials, type Member } from '../../../../../shared/team';
import { FavoriteButton } from './FavoriteButton';
import styles from './MemberCard.module.scss';

// Server Component: kartın kodu tarayıcıya gitmez. İçindeki FavoriteButton gider.
export function MemberCard({ member }: { member: Member }) {
  const className = [styles.card, !member.isActive && styles.inactive].filter(Boolean).join(' ');

  return (
    <article className={className} aria-labelledby={`card-${member.id}`}>
      <span className={styles.avatar} aria-hidden="true">
        {initials(member.name)}
      </span>
      <div className={styles.text}>
        <h2 id={`card-${member.id}`} className={styles.name}>
          <Link href={`/members/${member.id}`}>{member.name}</Link>
        </h2>
        <p className={styles.title}>{member.title}</p>
        <span className={styles.department}>{member.department}</span>
      </div>
      <FavoriteButton memberId={member.id} memberName={member.name} />
    </article>
  );
}
