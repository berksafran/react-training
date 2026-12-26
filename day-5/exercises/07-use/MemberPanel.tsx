import { useEffect, useState } from 'react';
import type { Member } from '../../shared/team';

/**
 * Hata bildirimleri:
 * - "Bağlantı kopunca panel sonsuza kadar 'Yükleniyor…' diyor."
 * - "Hızlıca iki kişiye tıklayınca bazen ilk tıkladığımın bilgisi geliyor."
 * - "Başka birine geçerken bir an önceki kişinin bilgisi görünüyor."
 *
 * Promise'i effect içinde bekleyip sonucu state'e yazıyoruz: yükleniyor, hata ve sıra durumlarını
 * hep elle yönetmek gerekiyor ve üçü de eksik.
 *
 * TODO: Promise'i use() ile okuyun: state ve effect'e gerek kalmıyor. Bekleme durumunu MemberPage'deki
 * Suspense, hatayı ErrorBoundary üstlenecek.
 */
export function MemberPanel({ memberPromise }: { memberPromise: Promise<Member> }) {
  const [member, setMember] = useState<Member | null>(null);

  useEffect(() => {
    memberPromise.then(setMember).catch(() => {
      // Hata yutuluyor: panel "Yükleniyor…"da kalıyor.
    });
  }, [memberPromise]);

  if (!member) return <p>Yükleniyor…</p>;

  return (
    <article>
      <h2>{member.name}</h2>
      <p>{member.title}</p>
    </article>
  );
}
