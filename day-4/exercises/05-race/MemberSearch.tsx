'use client';

import { useState } from 'react';
import { useMemberSearch } from './useMemberSearch';

// Hook'u kullanan arama kutusu. Hazır: değişiklik useMemberSearch.ts'te.
export function MemberSearch() {
  const [query, setQuery] = useState('');
  const { members, error } = useMemberSearch(query);

  return (
    <section>
      <label>
        Ekipte ara <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      {error ? (
        <p role="alert">{error}</p>
      ) : (
        <ul>
          {members.map((member) => (
            <li key={member.id}>{member.name}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
