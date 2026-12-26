import { useState } from 'react';
import type { Member } from '../../shared/team';
import { SlowList } from './SlowList';

/**
 * Hata bildirimi: "Arama kutusuna yazarken harfler geç beliriyor, kutu donuyor."
 *
 * Her harf iki işi aynı anda istiyor: input'u güncellemek (acil, kullanıcı bekliyor) ve listeyi
 * yeniden çizmek (yavaş, biraz bekleyebilir). Şu an ikisi aynı render'da: input liste kadar yavaş.
 *
 * TODO: useDeferredValue ile listeye query'nin gecikmeli bir kopyasını verin. Input hemen güncellensin,
 * liste arkadan gelsin. Liste eski sonucu gösterirken sarmalayıcı div'e aria-busy="true" verin ve
 * soluk görünmesi için className="stale" ekleyin.
 */
export function MemberSearch({ members }: { members: Member[] }) {
  const [query, setQuery] = useState('');

  return (
    <section>
      <label>
        İsimle ara
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <div aria-busy={false}>
        <SlowList members={members} query={query} />
      </div>
    </section>
  );
}
