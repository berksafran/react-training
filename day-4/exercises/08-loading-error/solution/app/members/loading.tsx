export default function Loading() {
  return (
    <div role="status">
      <p>Ekip yükleniyor…</p>
      <ul aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <li key={index} />
        ))}
      </ul>
    </div>
  );
}
