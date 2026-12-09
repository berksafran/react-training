type FavoriteButtonProps = {
  name: string;
  onChange?: (isFavorite: boolean) => void;
};

/**
 * Hata bildirimi: "Yıldıza tıklayınca onChange çağrılıyor, ama yıldız hiç dolmuyor."
 * Değer değişiyor, ekran değişmiyor. Neden? Düzeltme useState ile.
 */
export function FavoriteButton({ name, onChange }: FavoriteButtonProps) {
  let isFavorite = false;

  const toggle = () => {
    isFavorite = !isFavorite;
    onChange?.(isFavorite);
  };

  return (
    <button type="button" aria-pressed={isFavorite} aria-label={`${name} favori`} onClick={toggle}>
      {isFavorite ? '★' : '☆'}
    </button>
  );
}
