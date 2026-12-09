/**
 * TODO: "Aramanızla eşleşen kimse yok." ve onReset'i çağıran bir "Filtreleri temizle" butonu.
 * app.css'te kullanabileceğiniz hazır bir .empty-state sınıfı var.
 */
export function EmptyState({ onReset }: { onReset: () => void }) {
  void onReset;
  return null;
}
