import { useEffect } from 'react';

type SearchLoggerProps = {
  query: string;
  department: string;
  onSearch: (query: string, department: string) => void;
};

/**
 * Ürün ekibi her aramayı, aramanın yapıldığı departmanla birlikte kaydetmek istiyor.
 *
 * Hata bildirimi: "Yalnızca departman sekmesini değiştirdim, arama yapmadım; ama yeni bir arama
 * kaydı düştü."
 *
 * Effect department'ı okuduğu için bağımlılıklarda olmak zorunda: listeden çıkarmak linter'ı kandırmak
 * olur ve eski departmanı kaydettirir. Oysa departman değişimi kendi başına bir "arama" değil;
 * kayda yalnızca o anki değeri lazım.
 *
 * TODO: Kaydı atan kısmı useEffectEvent ile ayırın. Effect yalnızca query değişince çalışsın,
 * kayıt yine de güncel departmanı görsün.
 */
export function SearchLogger({ query, department, onSearch }: SearchLoggerProps) {
  useEffect(() => {
    onSearch(query, department);
  }, [query, department, onSearch]);

  return null;
}
