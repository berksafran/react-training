'use client';

import { useState } from 'react';
import { team } from '../../shared/team';

// Bir üyenin profil sayfası. Tek bir favori butonu için bütün dosya 'use client' olmuş:
// sayfa, 20 kişilik ekip listesiyle birlikte tarayıcıya gönderiliyor ve tarayıcıda çiziliyor.
//
// TODO 1: Favori butonunu FavoriteButton.tsx'e taşıyın. State ve onClick onunla gitsin.
// TODO 2: Bu dosyadan 'use client'ı kaldırın: profil bir Server Component olsun.
//         Server Component async olabilir: üyeyi ../../shared/members'taki getMember ile await ederek okuyun.

type MemberProfileProps = {
  id: string;
};

export function MemberProfile({ id }: MemberProfileProps) {
  const member = team.find((candidate) => candidate.id === id);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!member) return <p>Üye bulunamadı.</p>;

  return (
    <article>
      <h1>{member.name}</h1>
      <p>
        {member.title} · {member.department}
      </p>
      <ul aria-label="Yetenekler">
        {member.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <button type="button" aria-pressed={isFavorite} onClick={() => setIsFavorite(!isFavorite)}>
        {isFavorite ? '★ Favorilerde' : '☆ Favorilere ekle'}
      </button>
    </article>
  );
}
