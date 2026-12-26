import { useState } from 'react';
import type { Member } from '../../shared/team';
import { MemberRow } from './MemberRow';

/**
 * Hata bildirimi: "Ekip notuna yazarken her harfte bütün liste yeniden çiziliyor. 200 kişilik
 * ekranda yazmak takılıyor."
 *
 * Profiler'da görülen: notun her harfi Directory'yi render ediyor, Directory de bütün satırları.
 *
 * TODO: Önce MemberRow'u memo ile sarın, sonra testlere bakın: yetmiyor. Satıra her render'da
 * yeni bir fonksiyon gidiyor. toggleFavorite'i useCallback ile sabitleyin. Bağımlılık listesini
 * boş bırakabilmek için favoriler önceki değerden hesaplanmalı.
 */
export function Directory({ members }: { members: Member[] }) {
  const [note, setNote] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavoriteIds(favoriteIds.includes(id) ? favoriteIds.filter((other) => other !== id) : [...favoriteIds, id]);
  };

  return (
    <section>
      <label>
        Ekip notu
        <textarea value={note} onChange={(event) => setNote(event.target.value)} />
      </label>
      <ul>
        {members.map((member) => (
          <MemberRow
            key={member.id}
            member={member}
            isFavorite={favoriteIds.includes(member.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </ul>
    </section>
  );
}
