import { describe, expect, it } from 'vitest';
import { frozenCopy } from '../../shared/test-utils.js';
import { displayName, formatMember, getCity, getPageSize, mergeSettings, splitLead, sum } from './syntax.js';

describe('getCity', () => {
  it('adres varsa şehri döndürür', () => {
    expect(getCity({ address: { city: 'Ankara' } })).toBe('Ankara');
  });

  it('adres yoksa "Bilinmiyor" döndürür', () => {
    expect(getCity({ name: 'Ilgaz Arslan' })).toBe('Bilinmiyor');
  });

  it('üyenin kendisi yoksa da hata vermez', () => {
    expect(getCity(undefined)).toBe('Bilinmiyor');
  });
});

describe('getPageSize', () => {
  it('ayar yoksa 20 döndürür', () => {
    expect(getPageSize({})).toBe(20);
    expect(getPageSize(undefined)).toBe(20);
  });

  it('0 geçerli bir değerdir ve korunur', () => {
    expect(getPageSize({ pageSize: 0 })).toBe(0);
  });
});

describe('displayName', () => {
  it('takma ad varsa onu kullanır', () => {
    expect(displayName({ name: 'Ayşe Yılmaz', nickname: 'Ayşe' })).toBe('Ayşe');
  });

  it('takma ad boşsa veya yoksa ismi kullanır', () => {
    expect(displayName({ name: 'Ayşe Yılmaz', nickname: '' })).toBe('Ayşe Yılmaz');
    expect(displayName({ name: 'Ayşe Yılmaz' })).toBe('Ayşe Yılmaz');
  });
});

describe('formatMember', () => {
  it('isim, unvan ve departmanı birleştirir', () => {
    const member = { name: 'Ayşe Yılmaz', title: 'Kıdemli Frontend Geliştirici', department: 'Frontend' };
    expect(formatMember(member)).toBe('Ayşe Yılmaz — Kıdemli Frontend Geliştirici (Frontend)');
  });

  it('unvan yoksa "Unvan yok" yazar', () => {
    expect(formatMember({ name: 'Gizem Kurt', department: 'Tasarım' })).toBe('Gizem Kurt — Unvan yok (Tasarım)');
  });
});

describe('mergeSettings', () => {
  it('kullanıcı ayarlarını varsayılanların üzerine yazar', () => {
    const defaults = frozenCopy({ pageSize: 20, theme: 'light', locale: 'tr' });
    const overrides = frozenCopy({ theme: 'dark' });
    expect(mergeSettings(defaults, overrides)).toEqual({ pageSize: 20, theme: 'dark', locale: 'tr' });
  });

  it('girdi nesnelerinin hiçbirini değiştirmez', () => {
    const defaults = frozenCopy({ pageSize: 20 });
    const overrides = frozenCopy({ pageSize: 50 });
    const result = mergeSettings(defaults, overrides);
    expect(result).not.toBe(defaults);
    expect(result).not.toBe(overrides);
  });
});

describe('splitLead', () => {
  it('ilk elemanı ve kalanları ayırır', () => {
    expect(splitLead(['İlker', 'Ayşe', 'Irmak'])).toEqual({ lead: 'İlker', others: ['Ayşe', 'Irmak'] });
  });

  it('boş listede lead undefined, others boş dizidir', () => {
    expect(splitLead([])).toEqual({ lead: undefined, others: [] });
  });
});

describe('sum', () => {
  it('istenen sayıda argümanı toplar', () => {
    expect(sum(1, 2, 3)).toBe(6);
    expect(sum(10)).toBe(10);
    expect(sum()).toBe(0);
  });
});
