/**
 * Arama kutusuna "ayşe" yazmak dört tuş vuruşu demek. Her tuşta sunucuya istek atmak yerine
 * kullanıcının yazmayı bırakmasını bekleyelim: 1. günün bonusundaki debounce, bu kez bir hook olarak.
 *
 * TODO:
 * 1. useDebounce(value, delay), value'nun `delay` milisaniye boyunca değişmeden kalmış son hâlini döndürsün.
 *    Başta verilen değeri hemen döndürür. Değer değişince eski değeri döndürmeye devam eder,
 *    süre dolunca yenisine geçer. Süre dolmadan değer yine değişirse sayaç baştan başlar.
 * 2. Zamanlayıcı bir effect içinde kurulur. Değer değişince ya da bileşen kalkınca eski zamanlayıcı
 *    temizlenmeli (cleanup), yoksa eski bir değer yenisinin üstüne yazılır.
 * 3. Hook generic olsun: sayı verince sayı, metin verince metin döndürsün (tip testi useDebounce.test-d.ts).
 * 4. DebouncedSearch.tsx bu hook'u kullansın.
 */
export function useDebounce(value: string, _delay: number): string {
  return value;
}
