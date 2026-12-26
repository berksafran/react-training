import Link from 'next/link';
import styles from '../members.module.scss';

export default function MemberNotFound() {
  return (
    <section className={styles.problem}>
      <h1>Üye bulunamadı</h1>
      <p>Bu adreste bir ekip üyesi yok. Bağlantı eski olabilir.</p>
      <Link href="/members">Ekibe dön</Link>
    </section>
  );
}
