export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="empty-state">
      <p>Aramanızla eşleşen kimse yok.</p>
      <button type="button" onClick={onReset}>
        Filtreleri temizle
      </button>
    </div>
  );
}
