import type { SubmitEvent } from 'react';

export type QuickSearchProps = {
  onSearch: (text: string) => void;
};

export function QuickSearch({ onSearch }: QuickSearchProps) {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    // Bu olmasaydı tarayıcı formu gönderip sayfayı yenilerdi.
    event.preventDefault();
    const query = new FormData(event.currentTarget).get('query');
    onSearch(String(query ?? '').trim());
  };

  return (
    <form role="search" onSubmit={handleSubmit}>
      <label>
        Hızlı arama <input type="search" name="query" />
      </label>
      <button type="submit">Ara</button>
    </form>
  );
}
