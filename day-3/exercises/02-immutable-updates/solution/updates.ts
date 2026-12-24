import type { Member } from '../../../shared/team';

// Her fonksiyon gelen üyeye dokunmaz, yeni bir üye döndürür. React yeni nesneyi görünce yeniden çizer.

export function addSkill(member: Member, skill: string): Member {
  if (member.skills.includes(skill)) return member;
  return { ...member, skills: [...member.skills, skill] };
}

export function removeSkill(member: Member, skill: string): Member {
  return { ...member, skills: member.skills.filter((other) => other !== skill) };
}

// İç içe nesnede değişen her katman yeni bir nesne olur: üye ve adresi. skills olduğu gibi taşınır.
export function moveToCity(member: Member, city: string): Member {
  return { ...member, address: { ...member.address, city } };
}
