import styles from './members.module.scss';

export default function Loading() {
  return (
    <div role="status">
      <p>Ekip yükleniyor…</p>
      <ul className={styles.skeleton} aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <li key={index} />
        ))}
      </ul>
    </div>
  );
}
