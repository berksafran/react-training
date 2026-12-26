'use client';

import styles from './members.module.scss';

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

export default function MembersError({ retry }: ErrorPageProps) {
  return (
    <section role="alert" className={styles.problem}>
      <h1>Ekip yüklenemedi</h1>
      <p>Sunucuya şu an ulaşamıyoruz. Biraz sonra yeniden deneyin.</p>
      <button type="button" onClick={() => retry()}>
        Tekrar dene
      </button>
    </section>
  );
}
