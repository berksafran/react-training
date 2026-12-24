import { useEffect, useState } from 'react';
import { useDebounce } from './useDebounce';

type DebouncedSearchProps = {
  /** Sunucuya istek atan fonksiyonun yerine geçiyor. */
  onSearch: (query: string) => void;
};

export function DebouncedSearch({ onSearch }: DebouncedSearchProps) {
  const [query, setQuery] = useState('');
  // Input anında güncellenir, arama yalnızca kullanıcı 300 ms durunca yapılır.
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery.trim()) onSearch(debouncedQuery.trim());
  }, [debouncedQuery, onSearch]);

  return (
    <label>
      İsimle ara <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
    </label>
  );
}
