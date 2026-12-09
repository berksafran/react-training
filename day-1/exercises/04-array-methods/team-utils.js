// Alıştırma 04: ekip listesi (bu klasördeki team.json, 20 kişi) üzerinde fonksiyonel veri işleme.
// Kurallar: yalnızca saf fonksiyonlar; girdi dizisi ve elemanları asla değişmez.
// Mini uygulama (06) getActiveMembers, filterByDepartment, searchMembers ve sortByName'i kullanır.
//
// Listedeki her kişi şöyle görünür:
//
//   {
//     id: 'm01',
//     name: 'Ayşe Yılmaz',
//     email: 'ayse.yilmaz@example.com',
//     title: 'Kıdemli Frontend Geliştirici',
//     role: 'engineer', // 'engineer' | 'designer' | 'manager' | 'product'
//     department: 'Frontend', // 'Frontend' | 'Backend' | 'Mobil' | 'Tasarım' | 'Ürün'
//     address: { city: 'İstanbul', district: 'Kadıköy' }, // bazı kişilerde yok, district de olmayabilir
//     skills: ['React', 'TypeScript', 'CSS'],
//     isActive: true,
//     startDate: '2019-03-11',
//   }

/** isActive değeri true olan kişiler. */
export function getActiveMembers(members) {
  throw new Error('TODO: getActiveMembers');
}

/** Yalnızca adlar, aynı sırayla. */
export function getNames(members) {
  throw new Error('TODO: getNames');
}

/** Verilen id'ye sahip kişi ya da undefined. */
export function findMemberById(members, id) {
  throw new Error('TODO: findMemberById');
}

/** Bir departmanın kişileri. 'Tümü' herkesi döndürür. */
export function filterByDepartment(members, department) {
  throw new Error('TODO: filterByDepartment');
}

/** Departmanda en az bir kişi çalışıyorsa true. */
export function hasDepartment(members, department) {
  throw new Error('TODO: hasDepartment');
}

/** Herkesin boş olmayan bir e-postası varsa true. */
export function allHaveEmail(members) {
  throw new Error('TODO: allHaveEmail');
}

/** Departman başına kişi sayısı, örn. { Frontend: 6, Backend: 5 }. reduce ile. */
export function countByDepartment(members) {
  throw new Error('TODO: countByDepartment');
}

// Türkçe alfabe sırasını bilen hazır karşılaştırıcı: collator.compare(a, b) negatif, sıfır ya da pozitif sayı döndürür.
const collator = new Intl.Collator('tr');

/**
 * Ada göre Türkçe alfabe sırasıyla sıralanmış kişiler (Ç, C'den; İ, I'dan; Ş, S'den sonra...).
 * direction: 'asc' (varsayılan) ya da 'desc'.
 * Girdi kendi orijinal sırasında kalmalı.
 */
export function sortByName(members, direction = 'asc') {
  return members.sort((a, b) => (a.name > b.name ? 1 : -1));
}

/**
 * Ad ve unvanda büyük-küçük harf ayırmayan arama. Türkçe harflerle çalışmalı:
 * "ilker" araması "İlker"i, "IRMAK" araması "Irmak"ı bulur. Boş arama herkesi döndürür.
 */
export function searchMembers(members, query) {
  throw new Error('TODO: searchMembers');
}

/**
 * Aynı id'ye sahip kişiyi `updated` ile değiştirir. Kopyalayan dizi metodu `with` ile.
 * `with(index, value)`, verilen indeksteki eleman değiştirilmiş yeni bir dizi döndürür; orijinal dizi aynı kalır:
 *   ['a', 'b', 'c'].with(1, 'x') // ['a', 'x', 'c']
 * İndeks için findIndex kullanılabilir. Bilinmeyen id aynı diziyi döndürür (findIndex -1 verir, `with(-1, ...)` ise son elemanı değiştirir).
 */
export function replaceMember(members, updated) {
  throw new Error('TODO: replaceMember');
}

/** Verilen id'ye sahip kişiyi çıkarır. `toSpliced` ile. Bilinmeyen id aynı diziyi döndürür. */
export function removeMember(members, id) {
  throw new Error('TODO: removeMember');
}
