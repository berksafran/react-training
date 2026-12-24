import type { Member } from '../../../shared/team';
import { useFavorites } from './FavoritesContext';
import styles from './MemberDetail.module.scss';

export function MemberDetail({ member }: { member: Member | undefined }) {
  const { isFavorite, toggle } = useFavorites();

  return (
    <section className={styles.panel} aria-label="Seçili üye">
      {member ? (
        <>
          <h2>{member.name}</h2>
          <p>
            {member.title} · {member.department}
          </p>
          <p>
            <a href={`mailto:${member.email}`}>{member.email}</a>
          </p>
          <p>{member.address?.city ?? 'Şehir bilgisi yok'}</p>
          <ul aria-label="Yetenekler">
            {member.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          {/* Kartla aynı Context: burada değişen favori kartta da hemen değişir. */}
          <button
            type="button"
            className={styles.favorite}
            aria-pressed={isFavorite(member.id)}
            onClick={() => toggle(member.id)}
          >
            {isFavorite(member.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'}
          </button>
        </>
      ) : (
        <p>Ayrıntılarını görmek için bir kişinin adına tıklayın.</p>
      )}
    </section>
  );
}
