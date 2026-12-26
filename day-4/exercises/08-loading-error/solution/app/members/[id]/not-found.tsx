import Link from 'next/link';

export default function MemberNotFound() {
  return (
    <section>
      <h1>Üye bulunamadı</h1>
      <p>Bu adreste bir ekip üyesi yok. Bağlantı eski olabilir.</p>
      <Link href="/members">Ekibe dön</Link>
    </section>
  );
}
