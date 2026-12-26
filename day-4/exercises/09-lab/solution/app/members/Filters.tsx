'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { DEPARTMENTS } from '../../../../../shared/team';
import styles from './members.module.scss';

type FilterName = 'q' | 'department';

// Filtrelerin tek kaynağı adres. Bileşen yalnızca adresi okuyup yazıyor; listeyi sunucu çiziyor.
export function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function update(name: FilterName, value: string) {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(name, value);
    else params.delete(name);

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <div role="search" className={styles.filters}>
      <label>
        İsimle ara
        <input
          type="search"
          defaultValue={searchParams.get('q') ?? ''}
          onChange={(event) => update('q', event.target.value)}
        />
      </label>
      <label>
        Departman
        <select
          defaultValue={searchParams.get('department') ?? ''}
          onChange={(event) => update('department', event.target.value)}
        >
          <option value="">Tümü</option>
          {DEPARTMENTS.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
