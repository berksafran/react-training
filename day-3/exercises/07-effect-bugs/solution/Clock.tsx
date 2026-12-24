import { useEffect, useState } from 'react';

const format = (date: Date) =>
  date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

export function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    // Cleanup: bileşen kalkınca (ve Strict Mode'un deneme çalıştırmasında) zamanlayıcı durur.
    return () => clearInterval(id);
  }, []);

  return <time dateTime={now.toISOString()}>{format(now)}</time>;
}
