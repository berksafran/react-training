// Alıştırma 02: closure'lar.
// Closure, oluşturulduğu kapsamdaki değişkenlere erişimini koruyan bir fonksiyondur.

/**
 * Değeri gizli bir sayaç döndürür: değer yalnızca döndürülen fonksiyonlarla değiştirilebilir.
 * createCounter(5) -> { increment(), decrement(), value() }
 */
export function createCounter(start = 0) {
  throw new Error('TODO: createCounter');
}

/**
 * Verilen önekle sıralı id üreten bir fonksiyon döndürür.
 * const nextId = createIdGenerator('m'); nextId() -> 'm-1', nextId() -> 'm-2'
 * İki üreteç aynı sırayı paylaşmamalı.
 */
export function createIdGenerator(prefix) {
  throw new Error('TODO: createIdGenerator');
}

/**
 * `fn`'i en fazla bir kez çalışacak şekilde sarar. Sonraki çağrılar `fn`'i yeniden çalıştırmadan ilk sonucu döndürür.
 */
export function once(fn) {
  throw new Error('TODO: once');
}

/**
 * Hata düzeltme: zamanlayıcılar çalışınca 0, 1, 2, ... count - 1 yazmalı, ama her seferinde `count` yazıyor.
 * Önce nedeni, sonra mümkün olan en küçük düzeltme.
 */
export function logIndexesLater(count, log) {
  for (var i = 0; i < count; i++) {
    setTimeout(() => log(i), 0);
  }
}
