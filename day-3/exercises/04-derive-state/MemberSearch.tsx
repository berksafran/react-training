import { useEffect, useState } from 'react';
import type { Member } from '../../shared/team';

/**
 * Hata bildirimi: "Liste açılırken bir an boş görünüyor, sonra doluyor. Profiler'da her tuşa
 * basışta iki render görüyoruz."
 *
 * `visible` aslında state değil: `members` ve `query`'den her an hesaplanabilir. Onu ayrı bir state'te
 * tutup effect ile eşitlemek iki şeye mal oluyor: önce eski değerle bir render, sonra effect çalışınca
 * doğru değerle ikinci bir render. İki kaynak bir gün birbirinden kopar.
 *
 * TODO: `visible` state'ini ve effect'i kaldırın, listeyi render sırasında hesaplayın.
 * İpucu `npm run day3:lint` çıktısında da var.
 */
export function MemberSearch({ members }: { members: Member[] }) {
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState<Member[]>([]);

  useEffect(() => {
    const needle = query.trim().toLocaleLowerCase('tr');
    setVisible(members.filter((member) => member.name.toLocaleLowerCase('tr').includes(needle)));
  }, [members, query]);

  return (
    <div>
      <label>
        İsimle ara <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <p role="status">{visible.length} kişi</p>
      <ul>
        {visible.map((member) => (
          <li key={member.id}>{member.name}</li>
        ))}
      </ul>
    </div>
  );
}
