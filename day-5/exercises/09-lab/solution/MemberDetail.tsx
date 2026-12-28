import { use } from 'react';
import type { Member } from '../../../shared/team';
import { useFavorites } from './FavoritesContext';
import styles from './MemberDetail.module.scss';

export function MemberDetail({ detailPromise }: { detailPromise: Promise<Member> | null }) {
  const { isFavorite, toggle } = useFavorites();

  if (!detailPromise) {
    return (
      <section className={styles.panel} aria-label="Seçili üye">
        <p>Ayrıntılarını görmek için bir kişinin adına tıklayın.</p>
      </section>
    );
  }

  // use() bir koşulun arkasında çağrılabilir. Promise bekliyorsa Suspense, reddedilirse ErrorBoundary devreye girer.
  const member = use(detailPromise);

  return (
    <section className={styles.panel} aria-label="Seçili üye">
      <h2>{member.name}</h2>
      <p>
        {member.title} · {member.department}
      </p>
      <p>
        <a href={`mailto:${member.email}`}>{member.email}</a>
      </p>
      <ul aria-label="Yetenekler">
        {member.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <button
        type="button"
        className={styles.favorite}
        aria-pressed={isFavorite(member.id)}
        onClick={() => toggle(member.id)}
      >
        {isFavorite(member.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'}
      </button>
    </section>
  );
}
