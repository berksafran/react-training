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
  return member?.address?.city ?? 'Bilinmiyor';
}

/**
 * Ayarlardan sayfa boyutunu döndürür, varsayılanı 20. Ayarlar hiç gelmeyebilir.
 * Dikkat: 0 geçerli bir sayfa boyutudur ("hiçbir şey gösterme") ve korunmalıdır.
 */
export function getPageSize(settings) {
  // ?? yalnızca null/undefined'da varsayılana düşer; || 0'ı da değiştirirdi.
  return settings?.pageSize ?? 20;
}

/**
 * Takma adı döndürür; takma ad yoksa YA DA boş bir metinse ada düşer.
 * Burada doğru operatör ||; getPageSize ile karşılaştırmaya değer.
 */
export function displayName(member) {
  return member.nickname || member.name;
}

/**
 * Bir kişiyi "Ayşe Yılmaz — Kıdemli Frontend Geliştirici (Frontend)" biçiminde yazar.
 * Varsayılan değerli parametre destructuring ile: unvanı olmayana 'Unvan yok' yazılır.
 */
export function formatMember({ name, title = 'Unvan yok', department }) {
  return `${name} — ${title} (${department})`;
}

/** Kullanıcı ayarlarını varsayılanların üstüne, iki nesneyi de değiştirmeden birleştirir. Spread ile. */
export function mergeSettings(defaults, overrides) {
  return { ...defaults, ...overrides };
}

/** Bir listeyi ilk elemanına ve geri kalanına ayırır: { lead, others }. Rest ile dizi destructuring. */
export function splitLead(members) {
  const [lead, ...others] = members;
  return { lead, others };
}

/** İstenen sayıda argümanı toplar: sum(1, 2, 3) -> 6, sum() -> 0. Rest parametreleriyle. */
export function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
