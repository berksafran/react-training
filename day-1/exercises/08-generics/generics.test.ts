import { describe, expect, it } from 'vitest';
import { findById, first, getProperty, identity, makeResponse, pair } from './generics';

const member = { id: 'm01', name: 'Ayşe', age: 31 };

describe('generics', () => {
  it('1. identity aynı değeri döndürür', () => {
    expect(identity(member)).toBe(member);
  });

  it('2. first boş dizide undefined döndürür', () => {
    expect(first([member])).toBe(member);
    expect(first([])).toBeUndefined();
  });

  it('3. pair iki değeri çift olarak döndürür', () => {
    expect(pair('Ayşe', 31)).toEqual(['Ayşe', 31]);
  });

  it('5. makeResponse veri ve zaman bilgisini paketler', () => {
    expect(makeResponse([member], '2026-12-09')).toEqual({
      data: [member],
      fetchedAt: '2026-12-09',
    });
  });

  it('6. findById eşleşen kaydı döndürür, yoksa undefined', () => {
    expect(findById([member], 'm01')).toBe(member);
    expect(findById([member], 'm99')).toBeUndefined();
  });

  it('7. getProperty alanın değerini okur', () => {
    expect(getProperty(member, 'name')).toBe('Ayşe');
  });
});
