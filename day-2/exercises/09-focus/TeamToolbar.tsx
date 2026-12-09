import { SearchField } from './SearchField';

/**
 * TODO: "Temizle" şunları yapmalı:
 * - input'u boşaltmak (uncontrolled: DOM elemanının value'su değişir),
 * - onSearch('') çağırmak,
 * - odağı input'a geri vermek.
 * Birincisi ve sonuncusu için input'a bir ref gerekiyor.
 */
export function TeamToolbar({ onSearch }: { onSearch: (text: string) => void }) {
  const clear = () => {
    onSearch('');
  };

  return (
    <div className="toolbar">
      <SearchField label="İsimle ara" onChange={(event) => onSearch(event.target.value)} />
      <button type="button" onClick={clear}>
        Temizle
      </button>
    </div>
  );
}
