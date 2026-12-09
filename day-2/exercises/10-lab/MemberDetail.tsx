import type { Member } from '../../shared/team';
import styles from './MemberDetail.module.scss';

/**
 * TODO: bir kişi verildiğinde adı (h2), unvanı ve departmanı, mailto bağlantısı olarak e-postası,
 * şehri (yoksa "Şehir bilgisi yok") ve yetenekleri görünür. Kişi yoksa aşağıdaki ipucu kalır.
 */
export function MemberDetail({ member }: { member: Member | undefined }) {
  void member;
  return (
    <section className={styles.panel} aria-label="Seçili üye">
      <p>Ayrıntılarını görmek için bir kişinin adına tıklayın.</p>
    </section>
  );
}
