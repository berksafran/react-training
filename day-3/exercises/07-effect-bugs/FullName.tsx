import { useEffect, useState } from 'react';

/**
 * Hata bildirimi: "Ad değişince ekranda bir an eski tam ad görünüyor."
 *
 * TODO: Bu effect gerekli mi? fullName, props'tan her an hesaplanabilen bir değer.
 * Effect'i ve state'i kaldırıp değeri render sırasında hesaplayın (04-derive-state'teki gibi).
 */
export function FullName({ first, last }: { first: string; last: string }) {
  const [fullName, setFullName] = useState('');

  useEffect(() => {
    setFullName(`${first} ${last}`);
  }, [first, last]);

  return <h2>{fullName}</h2>;
}
