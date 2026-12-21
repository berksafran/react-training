import { describe, expect, it } from 'vitest';
import type { Member } from '../../shared/team';
import { addSkill, moveToCity, removeSkill } from './updates';

/** A frozen member: any attempt to change it in place throws, so a mutation cannot hide. */
function frozenMember(overrides: Partial<Member> = {}): Member {
  const member: Member = {
    id: 'm01',
    name: 'Ayşe Yılmaz',
    email: 'ayse.yilmaz@example.com',
    title: 'Kıdemli Frontend Geliştirici',
    role: 'engineer',
    department: 'Frontend',
    address: { city: 'İstanbul', district: 'Kadıköy' },
    skills: ['React', 'TypeScript'],
    isActive: true,
    startDate: '2019-03-11',
    ...overrides,
  };
  Object.freeze(member.skills);
  if (member.address) Object.freeze(member.address);
  return Object.freeze(member);
}

describe('addSkill', () => {
  it('yeteneği sona ekler ve yeni bir üye döndürür', () => {
    const before = frozenMember();
    const after = addSkill(before, 'CSS');
    expect(after.skills).toEqual(['React', 'TypeScript', 'CSS']);
    expect(after).not.toBe(before);
    expect(after.skills).not.toBe(before.skills);
  });

  it('eski üyeye dokunmaz', () => {
    const before = frozenMember();
    addSkill(before, 'CSS');
    expect(before.skills).toEqual(['React', 'TypeScript']);
  });

  it('zaten olan yeteneği ikinci kez eklemez', () => {
    const after = addSkill(frozenMember(), 'React');
    expect(after.skills).toEqual(['React', 'TypeScript']);
  });
});

describe('removeSkill', () => {
  it('yeteneği çıkarır ve yeni bir üye döndürür', () => {
    const before = frozenMember();
    const after = removeSkill(before, 'React');
    expect(after.skills).toEqual(['TypeScript']);
    expect(after).not.toBe(before);
    expect(before.skills).toEqual(['React', 'TypeScript']);
  });

  it('olmayan bir yetenekte listeyi bozmaz', () => {
    const after = removeSkill(frozenMember(), 'Go');
    expect(after.skills).toEqual(['React', 'TypeScript']);
  });
});

describe('moveToCity', () => {
  it('şehri değiştirir, ilçe gibi diğer adres bilgilerini korur', () => {
    const before = frozenMember();
    const after = moveToCity(before, 'Ankara');
    expect(after.address).toEqual({ city: 'Ankara', district: 'Kadıköy' });
    expect(after.address).not.toBe(before.address);
    expect(before.address).toEqual({ city: 'İstanbul', district: 'Kadıköy' });
  });

  it('adresi olmayan üyeye yeni bir adres ekler', () => {
    const before = frozenMember({ address: undefined });
    const after = moveToCity(before, 'İzmir');
    expect(after.address).toEqual({ city: 'İzmir' });
    expect(before.address).toBeUndefined();
  });

  it('değişmeyen alanları kopyalamaz, aynen taşır', () => {
    const before = frozenMember();
    const after = moveToCity(before, 'Ankara');
    expect(after.skills).toBe(before.skills);
  });
});
