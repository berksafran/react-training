import { describe, expect, it } from 'vitest';
import { favoritesReducer } from './favoritesReducer';

const frozen = (ids: string[]) => Object.freeze([...ids]) as string[];

describe('favoritesReducer', () => {
  describe('toggle', () => {
    it('listede olmayan id’yi sona ekler', () => {
      expect(favoritesReducer(frozen(['m01']), { type: 'toggle', id: 'm02' })).toEqual(['m01', 'm02']);
    });

    it('listede olan id’yi çıkarır', () => {
      expect(favoritesReducer(frozen(['m01', 'm02']), { type: 'toggle', id: 'm01' })).toEqual(['m02']);
    });

    it('gelen diziye dokunmaz, yeni bir dizi döndürür', () => {
      const before = frozen(['m01']);
      const after = favoritesReducer(before, { type: 'toggle', id: 'm02' });
      expect(after).not.toBe(before);
      expect(before).toEqual(['m01']);
    });
  });

  describe('clear', () => {
    it('bütün favorileri temizler', () => {
      expect(favoritesReducer(frozen(['m01', 'm02']), { type: 'clear' })).toEqual([]);
    });
  });

  describe('favorite-all', () => {
    it('olmayanları sona ekler, olanları tekrar eklemez', () => {
      const after = favoritesReducer(frozen(['m02']), { type: 'favorite-all', ids: ['m01', 'm02', 'm03'] });
      expect(after).toEqual(['m02', 'm01', 'm03']);
    });

    it('gelen diziye dokunmaz', () => {
      const before = frozen(['m02']);
      favoritesReducer(before, { type: 'favorite-all', ids: ['m01'] });
      expect(before).toEqual(['m02']);
    });
  });
});
