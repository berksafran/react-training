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
  return members.filter((member) => member.isActive);
}

/** Yalnızca adlar, aynı sırayla. */
export function getNames(members) {
  return members.map((member) => member.name);
}

/** Verilen id'ye sahip kişi ya da undefined. */
export function findMemberById(members, id) {
  return members.find((member) => member.id === id);
}

/** Bir departmanın kişileri. 'Tümü' herkesi döndürür. */
export function filterByDepartment(members, department) {
  if (department === 'Tümü') return members;
  return members.filter((member) => member.department === department);
}

/** Departmanda en az bir kişi çalışıyorsa true. */
export function hasDepartment(members, department) {
  return members.some((member) => member.department === department);
}

/** Herkesin boş olmayan bir e-postası varsa true. */
export function allHaveEmail(members) {
  return members.every((member) => Boolean(member.email));
}

/** Departman başına kişi sayısı, örn. { Frontend: 6, Backend: 5 }. reduce ile. */
export function countByDepartment(members) {
  return members.reduce(
    (counts, member) => ({ ...counts, [member.department]: (counts[member.department] ?? 0) + 1 }),
    {},
  );
}

const collator = new Intl.Collator('tr');

/**
 * Ada göre Türkçe alfabe sırasıyla sıralanmış kişiler (Ç, C'den; İ, I'dan; Ş, S'den sonra...).
 * direction: 'asc' (varsayılan) ya da 'desc'.
 * Girdi kendi orijinal sırasında kalmalı.
 */
export function sortByName(members, direction = 'asc') {
  const sign = direction === 'desc' ? -1 : 1;
  return members.toSorted((a, b) => sign * collator.compare(a.name, b.name));
}

const normalize = (text) => text.trim().toLocaleLowerCase('tr');

/**
 * Ad ve unvanda büyük-küçük harf ayırmayan arama. Türkçe harflerle çalışmalı:
 * "ilker" araması "İlker"i, "IRMAK" araması "Irmak"ı bulur. Boş arama herkesi döndürür.
 */
export function searchMembers(members, query) {
  const needle = normalize(query);
  if (!needle) return members;
  return members.filter(
    (member) => normalize(member.name).includes(needle) || normalize(member.title).includes(needle),
  );
}

/** Aynı id'ye sahip kişiyi `updated` ile değiştirir. Kopyalayan dizi metodu `with` ile. */
export function replaceMember(members, updated) {
  const index = members.findIndex((member) => member.id === updated.id);
  if (index === -1) return members;
  return members.with(index, updated);
}

/** Verilen id'ye sahip kişiyi çıkarır. `toSpliced` ile. Bilinmeyen id aynı diziyi döndürür. */
export function removeMember(members, id) {
  const index = members.findIndex((member) => member.id === id);
  if (index === -1) return members;
  return members.toSpliced(index, 1);
}
