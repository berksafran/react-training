import { useCallback, useState } from 'react';
import type { Member } from '../../../shared/team';
import { MemberRow } from './MemberRow';

export function Directory({ members }: { members: Member[] }) {
  const [note, setNote] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  // Önceki değerden hesaplandığı için favoriteIds'e bağımlı değil: fonksiyon hiç değişmiyor.
  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((current) => (current.includes(id) ? current.filter((other) => other !== id) : [...current, id]));
  }, []);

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
