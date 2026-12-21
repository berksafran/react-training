/**
 * İlk custom hook. Aşağıdaki iki bileşen aynı şeyi tekrar tekrar yazıyor: bir boolean state ve onu
 * tersine çeviren bir fonksiyon. Bu tekrarı bir hook'a çıkaralım.
 *
 * TODO:
 * 1. useToggle(initial) bir ikili döndürsün: [değer, değeri tersine çeviren fonksiyon].
 *    useState gibi: const [isOpen, toggleOpen] = useToggle();
 * 2. Tip testi (useToggle.test-d.ts) dönüş tipinin bir dizi değil, sabit uzunlukta bir ikili
 *    (tuple) olmasını istiyor. 1. gündeki `as const` burada işe yarar.
 * 3. MemberDetails.tsx ve CompactSwitch.tsx kendi useState'lerini bıraksın, useToggle'ı kullansın.
 *
 * Hook'un adı neden `use` ile başlıyor? Linter ve React bu adla onun bir hook olduğunu anlıyor.
 */
export function useToggle(_initial = false) {
  throw new Error('useToggle henüz yazılmadı');
}
