// Ekran genişliği React'in dışındaki bir sistemin değeri: tarayıcının.
// Şu an sunucuda (window yok) bir şey, tarayıcıda başka bir şey döndürüyor ve hydration bozuluyor.

/** Tarayıcı yeniden boyutlanınca React'e haber verir. Hazır, değiştirmeyin. */
function subscribe(onChange: () => void) {
  window.addEventListener('resize', onChange);
  return () => window.removeEventListener('resize', onChange);
}

// TODO: Değeri React'in useSyncExternalStore hook'uyla okuyun. Üç şey ister:
//   1. subscribe: yukarıdaki fonksiyon
//   2. tarayıcıdaki değer: window.innerWidth < 768
//   3. sunucudaki değer: sunucu ekranı bilemez, bir varsayılan seçin. Hydration sırasında React de bunu kullanır.

export function useIsMobile(): boolean {
  void subscribe;
  return typeof window !== 'undefined' && window.innerWidth < 768;
}
