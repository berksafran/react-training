import { useEffect, useEffectEvent } from 'react';

type SearchLoggerProps = {
  query: string;
  department: string;
  onSearch: (query: string, department: string) => void;
};

export function SearchLogger({ query, department, onSearch }: SearchLoggerProps) {
  // Effect event'i reaktif değildir: her zaman en güncel department ve onSearch'ü görür,
  // ama onlar değişti diye effect'i yeniden çalıştırmaz.
  const logSearch = useEffectEvent((searched: string) => onSearch(searched, department));

  useEffect(() => {
    logSearch(query);
  }, [query]);

  return null;
}
