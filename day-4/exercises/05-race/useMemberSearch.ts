import { useEffect, useState } from 'react';
import type { Member } from '../../shared/team';
import { searchMembers } from './search';

// Her harfte yeni bir arama başlıyor. Yanıtlar ağdan karışık sırayla dönebilir:
// “a” için yavaş gelen cevap, “ay” için hızlı gelen cevabın üstüne yazıyor ve ekranda yanlış liste kalıyor.
//
// TODO 1: Her effect kendi AbortController'ını oluştursun, signal'ı searchMembers'a versin.
// TODO 2: Cleanup'ta isteği iptal edin: sorgu değişince eski istek yarıda kalır.
// TODO 3: İptal edilen istek AbortError ile biter. Bu bir hata değil: ekrana hata olarak yansımasın.

export function useMemberSearch(query: string) {
  const [members, setMembers] = useState<Member[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    searchMembers(query)
      .then((found) => {
        setMembers(found);
        setError(null);
      })
      .catch((caught: unknown) => {
        setError(caught instanceof Error ? caught.message : 'Arama yapılamadı');
      });
  }, [query]);

  return { members, error };
}
