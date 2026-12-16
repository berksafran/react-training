import { Skeleton } from '@motif-ui/react';
import styles from './SkeletonList.module.scss';

type SkeletonListProps = { count?: number };

/** Kendi yer tutucumuz: gerçek kartlar boyutunda gri şekiller, veri gelince sayfa zıplamaz. */
export function SkeletonList({ count = 3 }: SkeletonListProps) {
  return (
    <ul className={styles.list} aria-busy="true" aria-label="Ekip yükleniyor">
      {Array.from({ length: count }, (_, index) => (
        // Yer tutucuların kimliği yok ve hiç yer değiştirmezler: burada index key olarak yeterli.
        <li key={index} className={styles.card}>
          <span className={styles.avatar} />
          <span className={styles.line} />
          <span className={`${styles.line} ${styles.short}`} />
        </li>
      ))}
    </ul>
  );
}

/** Aynısı MotifUI ile: Skeleton'ında şekiller ve animasyon hazır. */
export function MotifSkeletonList({ count = 3 }: SkeletonListProps) {
  return (
    <ul className={styles.list} aria-busy="true" aria-label="Ekip yükleniyor">
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <Skeleton animation="wave" />
        </li>
      ))}
    </ul>
  );
}
