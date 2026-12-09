// Alıştırma 03: modern sözdizimi: destructuring, spread/rest, template literal, ?. ve ??
//
// Fonksiyonların aldığı nesneler şöyle görünür:
//
//   const member = {
//     name: 'Ayşe Yılmaz',
//     nickname: 'Ayşe', // olmayabilir ya da boş olabilir
//     title: 'Kıdemli Frontend Geliştirici', // olmayabilir
//     department: 'Frontend',
//     address: { city: 'İstanbul', district: 'Kadıköy' }, // olmayabilir
//   };
//
//   const settings = { pageSize: 20, theme: 'light', locale: 'tr' };

/** Kişinin şehrini döndürür; kişi ya da adresi yoksa 'Bilinmiyor'. ?. ve ?? ile. */
export function getCity(member) {
  throw new Error('TODO: getCity');
}

/**
 * Ayarlardan sayfa boyutunu döndürür, varsayılanı 20. Ayarlar hiç gelmeyebilir.
 * Dikkat: 0 geçerli bir sayfa boyutudur ("hiçbir şey gösterme") ve korunmalıdır.
 */
export function getPageSize(settings) {
  return settings.pageSize || 20;
}

/**
 * Takma adı döndürür; takma ad yoksa YA DA boş bir metinse ada düşer.
 * Burada doğru operatör ||; getPageSize ile karşılaştırmaya değer.
 */
export function displayName(member) {
  throw new Error('TODO: displayName');
}

/**
 * Bir kişiyi "Ayşe Yılmaz — Kıdemli Frontend Geliştirici (Frontend)" biçiminde yazar.
 * Varsayılan değerli parametre destructuring ile: unvanı olmayana 'Unvan yok' yazılır.
 */
export function formatMember(member) {
  throw new Error('TODO: formatMember');
}

/** Kullanıcı ayarlarını varsayılanların üstüne, iki nesneyi de değiştirmeden birleştirir. Spread ile. */
export function mergeSettings(defaults, overrides) {
  throw new Error('TODO: mergeSettings');
}

/** Bir listeyi ilk elemanına ve geri kalanına ayırır: { lead, others }. Rest ile dizi destructuring. */
export function splitLead(members) {
  throw new Error('TODO: splitLead');
}

/** İstenen sayıda argümanı toplar: sum(1, 2, 3) -> 6, sum() -> 0. Rest parametreleriyle. */
export function sum(...numbers) {
  throw new Error('TODO: sum');
}
