import { describe, expect, it } from 'vitest';
import rawData from './team-raw.json' with { type: 'json' };
import { frozenCopy } from '../../shared/test-utils.js';
import { UNASSIGNED, buildDirectory, parseEntry, roleLabel } from './team';

const raw = (): unknown => frozenCopy(rawData);

describe('roleLabel', () => {
  it('her rol için etiket', () => {
    expect(roleLabel('engineer')).toBe('Mühendis');
    expect(roleLabel('product')).toBe('Ürün Yöneticisi');
  });
});

describe('parseEntry', () => {
  const valid = { id: 'x1', name: '  Ayşe Yılmaz ', email: 'a@example.com', role: 'designer', department: 'Tasarım' };

  it('geçerli kaydı temizleyip döndürür', () => {
    expect(parseEntry(valid)).toEqual({
      id: 'x1',
      name: 'Ayşe Yılmaz',
      email: 'a@example.com',
      role: 'designer',
      roleLabel: 'Tasarımcı',
      department: 'Tasarım',
    });
  });

  it('eksik veya boş departman "Atanmamış" olur', () => {
    const { department: _omit, ...withoutDepartment } = valid;
    expect(parseEntry(withoutDepartment)?.department).toBe(UNASSIGNED);
    expect(parseEntry({ ...valid, department: '' })?.department).toBe(UNASSIGNED);
  });

  it('nesne olmayan kayıtlar için null', () => {
    expect(parseEntry(null)).toBeNull();
    expect(parseEntry('Cem')).toBeNull();
    expect(parseEntry([valid])).toBeNull();
  });

  it('eksik ya da geçersiz alan için null', () => {
    expect(parseEntry({ ...valid, email: undefined })).toBeNull();
    expect(parseEntry({ ...valid, name: 42 })).toBeNull();
    expect(parseEntry({ ...valid, id: '' })).toBeNull();
  });

  it('bilinmeyen rol için null', () => {
    expect(parseEntry({ ...valid, role: 'intern' })).toBeNull();
  });
});

describe('buildDirectory', () => {
  it('ham API verisinden tipli ve sıralı bir liste üretir', () => {
    const { entries } = buildDirectory(raw());
    expect(entries.map((e) => e.name)).toEqual(['Ayşe Yılmaz', 'Çağla Şahin', 'İlker Öztürk', 'Mehmet Demir', 'Zeynep Kaya']);
  });

  it('geçersiz kayıtları sayar', () => {
    expect(buildDirectory(raw()).rejectedCount).toBe(5);
  });

  it('boş liste ve dizi olmayan girdi', () => {
    expect(buildDirectory([])).toEqual({ entries: [], rejectedCount: 0 });
    expect(buildDirectory({ data: [] })).toEqual({ entries: [], rejectedCount: 0 });
    expect(buildDirectory(undefined)).toEqual({ entries: [], rejectedCount: 0 });
  });
});
