import { useEffect, useState } from 'react';

type DebouncedSearchProps = {
  /** Sunucuya istek atan fonksiyonun yerine geçiyor. */
  onSearch: (query: string) => void;
};

/**
 * Hata bildirimi: "Arama kutusuna yazarken her harfte bir istek gidiyor."
 *
 * TODO: Effect'in query yerine query'nin 300 ms gecikmeli hâlini izlemesini sağlayın.
 */
export function DebouncedSearch({ onSearch }: DebouncedSearchProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (query.trim()) onSearch(query.trim());
  }, [query, onSearch]);

  return (
    <label>
      İsimle ara <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
    </label>
  );
}
