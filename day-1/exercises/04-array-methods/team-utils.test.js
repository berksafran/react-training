import { describe, expect, it } from 'vitest';
import teamData from './team.json' with { type: 'json' };
import { frozenCopy } from '../../shared/test-utils.js';
import {
  allHaveEmail,
  countByDepartment,
  filterByDepartment,
  findMemberById,
  getActiveMembers,
  getNames,
  hasDepartment,
  removeMember,
  replaceMember,
  searchMembers,
  sortByName,
} from './team-utils.js';

const team = () => frozenCopy(teamData);

describe('map / filter / find', () => {
  it('getActiveMembers: aktif 17 kişiyi döndürür', () => {
    const result = getActiveMembers(team());
    expect(result).toHaveLength(17);
    expect(result.every((m) => m.isActive)).toBe(true);
  });

  it('getNames: isimleri aynı sırayla döndürür', () => {
    expect(getNames(team()).slice(0, 3)).toEqual(['Ayşe Yılmaz', 'Mehmet Demir', 'Zeynep Kaya']);
  });

  it('findMemberById: üyeyi bulur, yoksa undefined döner', () => {
    expect(findMemberById(team(), 'm05')?.name).toBe('İlker Öztürk');
    expect(findMemberById(team(), 'yok')).toBeUndefined();
  });

  it('filterByDepartment: departmana göre süzer, "Tümü" herkesi döndürür', () => {
    expect(filterByDepartment(team(), 'Tasarım').map((m) => m.id)).toEqual(['m03', 'm08', 'm15']);
    expect(filterByDepartment(team(), 'Tümü')).toHaveLength(20);
  });
});

describe('some / every', () => {
  it('hasDepartment', () => {
    expect(hasDepartment(team(), 'Mobil')).toBe(true);
    expect(hasDepartment(team(), 'Hukuk')).toBe(false);
  });

  it('allHaveEmail', () => {
    expect(allHaveEmail(team())).toBe(true);
    expect(allHaveEmail([...team(), { id: 'x', name: 'Eksik', email: '' }])).toBe(false);
  });
});

describe('reduce', () => {
  it('countByDepartment: departman başına kişi sayısı', () => {
    expect(countByDepartment(team())).toEqual({ Frontend: 6, Backend: 5, Tasarım: 3, Ürün: 3, Mobil: 3 });
  });

  it('countByDepartment: boş listede boş nesne', () => {
    expect(countByDepartment([])).toEqual({});
  });
});

describe('sortByName', () => {
  it('Türkçe alfabe sırasına göre sıralar', () => {
    const names = sortByName(team()).map((m) => m.name.split(' ')[0]);
    expect(names).toEqual([
      'Ayşe', 'Burak', 'Can', 'Cem', 'Çağla', 'Deniz', 'Ece', 'Elif', 'Emre', 'Gizem',
      'Ilgaz', 'Irmak', 'İlker', 'Mehmet', 'Oğuz', 'Özge', 'Selin', 'Şule', 'Ümit', 'Zeynep',
    ]);
  });

  it('desc ile tersten sıralar', () => {
    expect(sortByName(team(), 'desc')[0].name).toBe('Zeynep Kaya');
  });

  it('girdi dizisini değiştirmez (sort değil toSorted)', () => {
    const members = team();
    sortByName(members);
    expect(members[0].id).toBe('m01');
  });
});

describe('searchMembers', () => {
  it('büyük/küçük harf duyarsız ve Türkçe uyumlu arar', () => {
    expect(searchMembers(team(), 'ilker').map((m) => m.id)).toEqual(['m05']);
    expect(searchMembers(team(), 'İLKER').map((m) => m.id)).toEqual(['m05']);
    expect(searchMembers(team(), 'IRMAK').map((m) => m.id)).toEqual(['m10']);
  });

  it('unvanda da arar', () => {
    expect(searchMembers(team(), 'takım lideri')).toHaveLength(3);
  });

  it('boş arama herkesi döndürür', () => {
    expect(searchMembers(team(), '  ')).toHaveLength(20);
  });
});

describe('with / toSpliced', () => {
  it('replaceMember: yeni dizi döndürür, sıra korunur', () => {
    const members = team();
    const updated = { ...members[1], title: 'Kıdemli Backend Geliştirici' };
    const result = replaceMember(members, updated);
    expect(result[1].title).toBe('Kıdemli Backend Geliştirici');
    expect(result).not.toBe(members);
    expect(members[1].title).toBe('Backend Geliştirici');
  });

  it('removeMember: üyeyi çıkarır, bilinmeyen id’de aynı diziyi döndürür', () => {
    const members = team();
    expect(removeMember(members, 'm01')).toHaveLength(19);
    expect(members).toHaveLength(20);
    expect(removeMember(members, 'yok')).toBe(members);
  });
});
