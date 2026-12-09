import { initials, type Member } from '../../shared/team';

/**
 * TODO: bu global sınıf adlarının yerine ProfileCard.module.scss'teki sınıflar.
 * - import styles from './ProfileCard.module.scss'
 * - kart styles.card alır; kişi aktif değilse ayrıca styles.inactive
 */
export function ProfileCard({ member }: { member: Member }) {
  return (
    <article className="card" aria-label={member.name}>
      <span className="avatar" aria-hidden="true">
        {initials(member.name)}
      </span>
      <div>
        <h3 className="name">{member.name}</h3>
        <p className="title">{member.title}</p>
      </div>
    </article>
  );
}
