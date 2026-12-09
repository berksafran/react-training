import { describe, expect, it } from 'vitest';
import teamData from './team.json' with { type: 'json' };
import type { Member } from '../../shared/team';
import { contactLine, describeState, formatValue, isMember, roleLabel } from './narrowing';

describe('formatValue', () => {
  it('string, number ve Date için farklı biçimler', () => {
    expect(formatValue('  Ayşe  ')).toBe('Ayşe');
    expect(formatValue(1234.5)).toBe('1.234,5');
    expect(formatValue(new Date(2026, 11, 10))).toBe('10.12.2026');
  });
});

describe('contactLine', () => {
  it('in operatörüyle daraltır', () => {
    expect(contactLine({ email: 'ayse@example.com' })).toBe('E-posta: ayse@example.com');
    expect(contactLine({ phone: '0212 000 00 00' })).toBe('Telefon: 0212 000 00 00');
  });
});

describe('isMember', () => {
  it('gerçek verideki herkesi kabul eder', () => {
    expect((teamData as unknown[]).every(isMember)).toBe(true);
  });

  it.each([
    ['null', null],
    ['string', 'Ayşe'],
    ['eksik alan', { id: 'x', name: 'Ayşe' }],
    ['bilinmeyen rol', { ...teamData[0], role: 'intern' }],
    ['bilinmeyen departman', { ...teamData[0], department: 'Hukuk' }],
    ['skills dizi değil', { ...teamData[0], skills: 'React' }],
    ['isActive boolean değil', { ...teamData[0], isActive: 'evet' }],
  ])('reddeder: %s', (_label, value) => {
    expect(isMember(value)).toBe(false);
  });
});

describe('roleLabel', () => {
  it('her rol için Türkçe etiket', () => {
    expect(['engineer', 'designer', 'manager', 'product'].map((r) => roleLabel(r as Member['role']))).toEqual([
      'Mühendis',
      'Tasarımcı',
      'Yönetici',
      'Ürün Yöneticisi',
    ]);
  });
});

describe('describeState', () => {
  it('her durum için doğru metin', () => {
    expect(describeState({ status: 'idle' })).toBe('Henüz yüklenmedi');
    expect(describeState({ status: 'loading' })).toBe('Yükleniyor…');
    expect(describeState({ status: 'success', data: teamData.slice(0, 3) as Member[] })).toBe('3 kişi bulundu');
    expect(describeState({ status: 'success', data: [] })).toBe('Ekip boş');
    expect(describeState({ status: 'error', message: 'Sunucu yanıt vermedi' })).toBe('Hata: Sunucu yanıt vermedi');
  });
});
