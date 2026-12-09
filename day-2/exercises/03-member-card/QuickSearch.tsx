export type QuickSearchProps = {
  onSearch: (text: string) => void;
};

/**
 * TODO: handleSubmit'in eksikleri.
 * - event parametresinin tipi (ipucu: React'in form gönderimi için ayrı bir event tipi var)
 * - tarayıcı formu gönderip sayfayı yenilememeli
 * - "query" alanı FormData ile okunur, onSearch kırpılmış metinle çağrılır
 */
export function QuickSearch({ onSearch }: QuickSearchProps) {
  const handleSubmit = () => {
    void onSearch;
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
