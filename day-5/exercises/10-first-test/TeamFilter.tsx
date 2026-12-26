import { useState } from 'react';
import type { Member } from '../../shared/team';

/** Çalışan, hazır bir bileşen. Bu alıştırmada bileşeni değil, onun testini yazıyoruz. */
export function TeamFilter({ members }: { members: Member[] }) {
  const [query, setQuery] = useState('');
  const needle = query.trim().toLocaleLowerCase('tr');
  const visible = members.filter((member) => member.name.toLocaleLowerCase('tr').includes(needle));

  return (
    <section>
      <label>
        İsimle ara
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <p role="status">{visible.length} kişi</p>
      {visible.length === 0 ? (
        <div>
          <p>Aramanızla eşleşen kimse yok.</p>
          <button type="button" onClick={() => setQuery('')}>
            Aramayı temizle
          </button>
        </div>
      ) : (
        <ul aria-label="Ekip">
          {visible.map((member) => (
            <li key={member.id}>{member.name}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
