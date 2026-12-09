// Alıştırma 06: mini uygulamanın arkasındaki mantık.
// Gereken araçlar sabahtan: filter, toSorted, toLocaleLowerCase('tr') ve Intl.Collator / localeCompare.
// Bu dosya bilerek 04'ü import etmiyor: 04 bitmemiş olsa da uygulama çalışır.
//
// members: bu klasördeki team.json'daki liste. Her kişi şöyle görünür:
//
//   {
//     id: 'm01',
//     name: 'Ayşe Yılmaz',
//     title: 'Kıdemli Frontend Geliştirici',
//     department: 'Frontend', // 'Frontend' | 'Backend' | 'Mobil' | 'Tasarım' | 'Ürün'
//     isActive: true,
//     … // e-posta, rol, adres, yetenekler: bu fonksiyon için gerekmiyor
//   }

/**
 * Formun durumuna göre listede gösterilecek kişileri döndürür:
 *   { query: string, department: 'Tümü' | Department, sort: 'asc' | 'desc', onlyActive: boolean }
 * Arama ad ve unvanda, büyük-küçük harf ayırmadan ve Türkçe kurallarla yapılır ("ilker", "İlker"i bulur).
 * Sıralama ada göre, Türkçe alfabe sırasıyla.
 * Saf fonksiyon: aynı girdi, aynı çıktı, hiçbir şey değiştirilmez.
 */
export function getVisibleMembers(members, state) {
  throw new Error('TODO: getVisibleMembers');
}
