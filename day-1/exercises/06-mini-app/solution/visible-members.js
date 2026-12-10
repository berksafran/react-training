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

const collator = new Intl.Collator('tr');
const normalize = (text) => text.trim().toLocaleLowerCase('tr');

/**
 * Formun durumuna göre listede gösterilecek kişileri döndürür:
 *   { query: string, department: 'Tümü' | Department, sort: 'asc' | 'desc', onlyActive: boolean }
 * Arama ad ve unvanda, büyük-küçük harf ayırmadan ve Türkçe kurallarla yapılır ("ilker", "İlker"i bulur).
 * Sıralama ada göre, Türkçe alfabe sırasıyla.
 * Saf fonksiyon: aynı girdi, aynı çıktı, hiçbir şey değiştirilmez.
 */
export function getVisibleMembers(members, state) {
  const needle = normalize(state.query);
  const sign = state.sort === 'desc' ? -1 : 1;
  return members
    .filter((member) => !state.onlyActive || member.isActive)
    .filter((member) => state.department === 'Tümü' || member.department === state.department)
    .filter((member) => !needle || normalize(member.name).includes(needle) || normalize(member.title).includes(needle))
    .toSorted((a, b) => sign * collator.compare(a.name, b.name));
}
