import { useState } from 'react';
import type { Member } from '../../../shared/team';

export function MemberSearch({ members }: { members: Member[] }) {
  const [query, setQuery] = useState('');

  // State değil, türetilmiş veri: her render'da members ve query'den yeniden hesaplanır.
  // 20 kişiyi süzmek mikrosaniyeler sürer; ayrı bir state ve effect'e gerek yok.
  const needle = query.trim().toLocaleLowerCase('tr');
  const visible = members.filter((member) => member.name.toLocaleLowerCase('tr').includes(needle));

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
