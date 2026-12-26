'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { DEPARTMENTS } from '../../../../../shared/team';

type FilterName = 'q' | 'department';

export function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function update(name: FilterName, value: string) {
    // Mevcut parametrelerin kopyası: yalnızca değişen filtre yazılır, öbürü korunur.
    const params = new URLSearchParams(searchParams);
    if (value) params.set(name, value);
    else params.delete(name);

    const query = params.toString();
    // replace: her harf tarayıcı geçmişine yeni bir kayıt eklemesin, geri tuşu önceki sayfaya dönsün.
    router.replace(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <div role="search">
      <label>
        Ara{' '}
        <input
          type="search"
          defaultValue={searchParams.get('q') ?? ''}
          onChange={(event) => update('q', event.target.value)}
        />
      </label>
      <label>
        Departman{' '}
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
