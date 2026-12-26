import { useEffect, useState } from 'react';
import type { Member } from '../../shared/team';
import { useFavorites } from './FavoritesContext';
import styles from './MemberDetail.module.scss';
import { fetchMemberDetail } from './services';

/**
 * 4. kontrol noktası. Ayrıntılar sunucudan geliyor.
 *
 * Hata bildirimleri: "Hızlıca iki kişiye tıklayınca bazen ilk tıkladığımın bilgisi kalıyor." ve
 * "Sunucu hata verince panel sonsuza kadar 'Yükleniyor…' diyor."
 *
 * TODO: Paneli memberId yerine bir Promise alacak şekilde değiştirin (detailPromise) ve use() ile okuyun.
 * Promise'i TeamDirectory, kişiye tıklandığı anda oluştursun. Bekleme durumunu Suspense
 * ("Yükleniyor…"), hatayı ErrorBoundary ("Ayrıntılar yüklenemedi.") üstlensin.
 */
export function MemberDetail({ memberId }: { memberId: string | null }) {
  const [member, setMember] = useState<Member | null>(null);
  const { isFavorite, toggle } = useFavorites();

  useEffect(() => {
    if (!memberId) return;
    fetchMemberDetail(memberId)
      .then(setMember)
      .catch(() => {
        // Hata yutuluyor: panel "Yükleniyor…"da kalıyor.
      });
  }, [memberId]);

  if (!memberId) {
    return (
      <section className={styles.panel} aria-label="Seçili üye">
        <p>Ayrıntılarını görmek için bir kişinin adına tıklayın.</p>
      </section>
    );
  }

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
        </>
      ) : (
        <p>Yükleniyor…</p>
      )}
    </section>
  );
}
