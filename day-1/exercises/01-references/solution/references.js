// Alıştırma 01: referanslar, mutasyon ve sığ kopyalar.
// Her fonksiyon için kural: alınan nesne asla değişmez, yerine yenisi döner.
// Testler girdilerini dondurur, bu yüzden her mutasyon bir TypeError fırlatır.
//
// Fonksiyonların aldığı kişi nesnesi şöyle görünür:
//
//   const member = {
//     id: 'm01',
//     name: 'Ayşe Yılmaz',
//     skills: ['React', 'TypeScript'],
//     address: { city: 'İstanbul', district: 'Kadıköy' },
//   };

/** `member`'ın yeni adla bir kopyasını döndürür. */
export function renameMember(member, newName) {
  return { ...member, name: newName };
}

/** `member`'ın, `skills` dizisinin sonuna `skill` eklenmiş bir kopyasını döndürür. Yetenek zaten varsa `member`'ın kendisini döndürür. */
export function addSkill(member, skill) {
  if (member.skills.includes(skill)) return member;
  return { ...member, skills: [...member.skills, skill] };
}

/** `member`'ın, iç içe `address.city` alanı `city` olan bir kopyasını döndürür. Adresin diğer alanları korunur. */
export function moveToCity(member, city) {
  return { ...member, address: { ...member.address, city } };
}

/** `after`, `before`'dan farklı bir nesneyse true döndürür. React bir değişikliği tam olarak böyle fark eder. */
export function hasChanged(before, after) {
  return !Object.is(before, after);
}
