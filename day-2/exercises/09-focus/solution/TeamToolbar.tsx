import { useRef } from 'react';
import { SearchField } from './SearchField';

export function TeamToolbar({ onSearch }: { onSearch: (text: string) => void }) {
  // Ref gerçek DOM elemanına uzanır, props'un yapamadığı işler için: odak, kaydırma, ölçüm.
  const inputRef = useRef<HTMLInputElement>(null);

  const clear = () => {
    const input = inputRef.current;
    if (!input) return;
    input.value = '';
    onSearch('');
    // Bu olmasaydı klavye ve ekran okuyucu kullanıcıları boş bir alanın yanındaki butonda kalırdı.
    input.focus();
  };

  return (
    <div className="toolbar">
      <SearchField ref={inputRef} label="İsimle ara" onChange={(event) => onSearch(event.target.value)} />
      <button type="button" onClick={clear}>
        Temizle
      </button>
    </div>
  );
}
