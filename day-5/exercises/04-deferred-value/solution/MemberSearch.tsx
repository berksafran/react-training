import { useDeferredValue, useState } from 'react';
import type { Member } from '../../../shared/team';
import { SlowList } from './SlowList';

export function MemberSearch({ members }: { members: Member[] }) {
  const [query, setQuery] = useState('');
  // Acil render'da eski değeri döndürür; React yeni değerle listeyi arka planda, kesilebilir şekilde çizer.
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;

  return (
    <section>
      <label>
        İsimle ara
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <div aria-busy={isStale} className={isStale ? 'stale' : undefined}>
        {/* SlowList memo'lu: acil render'da deferredQuery değişmediği için hiç çizilmez. */}
        <SlowList members={members} query={deferredQuery} />
      </div>
    </section>
  );
}
