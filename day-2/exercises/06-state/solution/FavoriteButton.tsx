import { useState } from 'react';

type FavoriteButtonProps = {
  name: string;
  onChange?: (isFavorite: boolean) => void;
};

export function FavoriteButton({ name, onChange }: FavoriteButtonProps) {
  // State render'lar arasında korunur; onu değiştirmek React'ten yeniden render istemektir.
  const [isFavorite, setIsFavorite] = useState(false);

  const toggle = () => {
    const next = !isFavorite;
    setIsFavorite(next);
    onChange?.(next);
  };

  return (
    <button type="button" aria-pressed={isFavorite} aria-label={`${name} favori`} onClick={toggle}>
      {isFavorite ? '★' : '☆'}
    </button>
  );
}
