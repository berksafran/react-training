// Alıştırma 02: closure'lar.
// Closure, oluşturulduğu kapsamdaki değişkenlere erişimini koruyan bir fonksiyondur.

/**
 * Değeri gizli bir sayaç döndürür: değer yalnızca döndürülen fonksiyonlarla değiştirilebilir.
 * createCounter(5) -> { increment(), decrement(), value() }
 */
export function createCounter(start = 0) {
  let count = start;
  return {
    increment: () => {
      count += 1;
    },
    decrement: () => {
      count -= 1;
    },
    value: () => count,
  };
}

/**
 * Verilen önekle sıralı id üreten bir fonksiyon döndürür.
 * const nextId = createIdGenerator('m'); nextId() -> 'm-1', nextId() -> 'm-2'
 * İki üreteç aynı sırayı paylaşmamalı.
 */
export function createIdGenerator(prefix) {
  let last = 0;
  return () => {
    last += 1;
    return `${prefix}-${last}`;
  };
}

/**
 * `fn`'i en fazla bir kez çalışacak şekilde sarar. Sonraki çağrılar `fn`'i yeniden çalıştırmadan ilk sonucu döndürür.
 */
export function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

/**
 * Hata düzeltme: zamanlayıcılar çalışınca 0, 1, 2, ... count - 1 yazmalı, ama her seferinde `count` yazıyor.
 * Düzeltildi: `let` her turda `i` için yeni bir bağ (binding) oluşturur, böylece her callback kendi değerini yakalar.
 */
export function logIndexesLater(count, log) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => log(i), 0);
  }
}
