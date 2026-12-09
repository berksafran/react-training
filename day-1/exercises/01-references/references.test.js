import { describe, expect, it } from 'vitest';
import { frozenCopy } from '../../shared/test-utils.js';
import { addSkill, hasChanged, moveToCity, renameMember } from './references.js';

const ayse = {
  id: 'm01',
  name: 'Ayşe Yılmaz',
  skills: ['React', 'TypeScript'],
  address: { city: 'İstanbul', district: 'Kadıköy' },
};

describe('renameMember', () => {
  it('yeni isimle yeni bir nesne döndürür', () => {
    const member = frozenCopy(ayse);
    const result = renameMember(member, 'Ayşe Kaya');
    expect(result.name).toBe('Ayşe Kaya');
    expect(result).not.toBe(member);
  });

  it('orijinal nesneyi değiştirmez', () => {
    const member = frozenCopy(ayse);
    renameMember(member, 'Ayşe Kaya');
    expect(member.name).toBe('Ayşe Yılmaz');
  });

  it('değişmeyen iç içe veri aynı referansı korur (sığ kopya)', () => {
    const member = frozenCopy(ayse);
    const result = renameMember(member, 'Ayşe Kaya');
    expect(result.skills).toBe(member.skills);
    expect(result.address).toBe(member.address);
  });
});

describe('addSkill', () => {
  it('yeteneği yeni bir diziye ekler', () => {
    const member = frozenCopy(ayse);
    const result = addSkill(member, 'Test');
    expect(result.skills).toEqual(['React', 'TypeScript', 'Test']);
    expect(result.skills).not.toBe(member.skills);
    expect(member.skills).toHaveLength(2);
  });

  it('yetenek zaten varsa aynı nesneyi döndürür', () => {
    const member = frozenCopy(ayse);
    expect(addSkill(member, 'React')).toBe(member);
  });
});

describe('moveToCity', () => {
  it('iç içe adresi kopyalayarak şehri değiştirir', () => {
    const member = frozenCopy(ayse);
    const result = moveToCity(member, 'Ankara');
    expect(result.address).toEqual({ city: 'Ankara', district: 'Kadıköy' });
    expect(result.address).not.toBe(member.address);
    expect(member.address.city).toBe('İstanbul');
  });

  it('adresi olmayan üyeye yeni adres ekler', () => {
    const member = frozenCopy({ id: 'm06', name: 'Ilgaz Arslan', skills: [] });
    expect(moveToCity(member, 'İzmir').address).toEqual({ city: 'İzmir' });
  });
});

describe('hasChanged', () => {
  it('aynı referans için false döner', () => {
    const member = frozenCopy(ayse);
    expect(hasChanged(member, member)).toBe(false);
  });

  it('içeriği aynı olsa bile farklı nesne için true döner', () => {
    const member = frozenCopy(ayse);
    expect(hasChanged(member, { ...member })).toBe(true);
  });
});
