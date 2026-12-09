import { describe, expect, it } from 'vitest';
import type { Member } from '../../shared/team';
import { frozenCopy } from '../../shared/test-utils.js';
import { applyPatch, toPreview, toResponse } from './models';

const ayse: Member = {
  id: 'm01',
  name: 'Ayşe Yılmaz',
  email: 'ayse.yilmaz@example.com',
  title: 'Kıdemli Frontend Geliştirici',
  role: 'engineer',
  department: 'Frontend',
  skills: ['React'],
  isActive: true,
  startDate: '2019-03-11',
};

describe('toPreview', () => {
  it('yalnızca id, name ve title döndürür', () => {
    expect(toPreview(ayse)).toEqual({ id: 'm01', name: 'Ayşe Yılmaz', title: 'Kıdemli Frontend Geliştirici' });
  });
});

describe('applyPatch', () => {
  it('yamayı uygular, orijinali değiştirmez', () => {
    const member = frozenCopy(ayse);
    const result = applyPatch(member, { title: 'Frontend Takım Lideri', role: 'manager' });
    expect(result).toMatchObject({ id: 'm01', title: 'Frontend Takım Lideri', role: 'manager' });
    expect(member.title).toBe('Kıdemli Frontend Geliştirici');
  });

  it('id yamayla değiştirilemez (çalışma zamanında bile)', () => {
    const sneaky = { name: 'X', id: 'hack' } as unknown as Parameters<typeof applyPatch>[1];
    expect(applyPatch(ayse, sneaky).id).toBe('m01');
  });
});

describe('toResponse', () => {
  it('veriyi ve ISO zamanı sarar', () => {
    const now = new Date('2026-12-10T09:00:00.000Z');
    expect(toResponse([1, 2], now)).toEqual({ data: [1, 2], fetchedAt: '2026-12-10T09:00:00.000Z' });
  });
});
