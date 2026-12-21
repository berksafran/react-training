import { useEffect, useState } from 'react';

const format = (date: Date) =>
  date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

/**
 * Hata bildirimi: "Saatin olduğu sayfadan çıktıktan sonra konsolda uyarılar ve giderek yavaşlayan
 * bir uygulama."
 *
 * TODO: Bileşen ekrandan kalkınca effect'in başlattığı zamanlayıcı ne oluyor? Effect'ten döndürülen
 * fonksiyon (cleanup) bileşen kalkarken ve effect yeniden çalışmadan önce çağrılır.
 */
export function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    setInterval(() => setNow(new Date()), 1000);
  }, []);

  return <time dateTime={now.toISOString()}>{format(now)}</time>;
}
