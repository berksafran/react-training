import { useCallback, useRef, useState } from 'react';
import type { Member } from '../../shared/team';
import { MemberRow } from './MemberRow';

/**
 * Ekip React Compiler'ı açtı: bu klasördeki dosyalar derlenirken Compiler memoization'ı kendisi ekliyor.
 * Elle yazılmış memo ve useCallback artık gereksiz kod.
 *
 * TODO 1: Bu dosyadaki useCallback'i ve MemberRow'daki memo'yu kaldırın.
 * TODO 2: Testlere bakın: nota yazınca satırlar yine yeniden render ediliyor. Compiler bu bileşeni
 * derlemekten vazgeçti, çünkü bileşen React'in kurallarından birini çiğniyor. `npm run day5:lint`
 * hangi satır olduğunu söylüyor. Kuralı çiğneyen kodu kaldırın: render saymak Profiler'ın işi.
 */
export function Directory({ members }: { members: Member[] }) {
  const [note, setNote] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  // Hata ayıklarken eklenmiş, sonra unutulmuş bir render sayacı.
  const renders = useRef(0);
  renders.current += 1;

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((current) => (current.includes(id) ? current.filter((other) => other !== id) : [...current, id]));
  }, []);

  return (
    <section>
      <small>{renders.current}. render</small>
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
