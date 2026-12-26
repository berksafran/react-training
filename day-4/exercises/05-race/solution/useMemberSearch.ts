import { useEffect, useState } from 'react';
import type { Member } from '../../../shared/team';
import { searchMembers } from '../search';

export function useMemberSearch(query: string) {
  const [members, setMembers] = useState<Member[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    searchMembers(query, controller.signal)
      .then((found) => {
        setMembers(found);
        setError(null);
      })
      .catch((caught: unknown) => {
        // Bizim iptal ettiğimiz istek: sorgu değişti, bu cevap artık kimseyi ilgilendirmiyor.
        if (caught instanceof DOMException && caught.name === 'AbortError') return;
        setError(caught instanceof Error ? caught.message : 'Arama yapılamadı');
      });

    // Sorgu değişince ya da bileşen kalkınca önceki istek yarıda kesilir.
    return () => controller.abort();
  }, [query]);

  return { members, error };
}
