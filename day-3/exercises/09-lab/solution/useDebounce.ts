import { useEffect, useState } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    // Değer süre dolmadan değişirse eski zamanlayıcı iptal edilir, sayaç baştan başlar.
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
