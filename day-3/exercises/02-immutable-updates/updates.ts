import type { Member } from '../../shared/team';

/**
 * Hata bildirimi: "Yetenek ekliyorum, listede görünmüyor. Sayfayı başka bir yere tıklayınca
 * birden beliriyor."
 *
 * Bu fonksiyonlar gelen üyeyi yerinde değiştirip aynı nesneyi geri veriyor. React yeni state'i
 * eskisiyle `Object.is` ile karşılaştırır: aynı nesne gelirse "değişiklik yok" der ve çizmez.
 *
 * TODO: Üç fonksiyonu da gelen üyeye dokunmadan, yeni bir nesne döndürecek şekilde yazın.
 * Dizide spread, filter veya map; iç içe nesnede her katmanda yeni bir nesne.
 * Bir kural daha: üyede zaten olan bir yetenek ikinci kez eklenmez.
 */

export function addSkill(member: Member, skill: string): Member {
  member.skills.push(skill);
  return member;
}

export function removeSkill(member: Member, skill: string): Member {
  member.skills.splice(member.skills.indexOf(skill), 1);
  return member;
}

export function moveToCity(member: Member, city: string): Member {
  if (member.address) member.address.city = city;
  else member.address = { city };
  return member;
}
