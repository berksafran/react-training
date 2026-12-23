'use client';

import { useState } from 'react';
import { DEPARTMENTS } from '../../../../shared/team';

// Filtreler şu an yalnızca bu bileşenin state'inde. Liste sunucuda çiziliyor ve bu state'ten habersiz:
// filtre değişiyor, liste değişmiyor. Sayfa yenilenince ya da bağlantı paylaşılınca filtre de kayboluyor.
//
// TODO 2: State yerine adresi kullanın. Bir alan değişince adresi router.replace ile güncelleyin:
//         /members?department=Frontend&q=ay
//   - useSearchParams ile adresteki parametreleri okuyun, değişeni yazın, boşsa silin: öbür filtre kaybolmasın.
//   - usePathname bulunduğunuz yolu verir (/members).
//   - useRouter, useSearchParams ve usePathname next/navigation'dan gelir.
// TODO 3: Alanların ilk değeri de adresten gelsin: bağlantıyı açan kişi aynı filtreleri görsün (defaultValue).

export function Filters() {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('');

  return (
    <div role="search">
      <label>
        Ara <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <label>
        Departman{' '}
        <select value={department} onChange={(event) => setDepartment(event.target.value)}>
          <option value="">Tümü</option>
          {DEPARTMENTS.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
