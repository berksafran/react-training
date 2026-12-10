// Lab: legacy/team-legacy.js'in strict ve tipli bir modül olarak yeniden yazımı.
// Girdi bu klasördeki team-raw.json (API'de /api/raw/members): unknown kabul edilir, her kayıt doğrulanır.
// Standartlar: yalnızca const, saf fonksiyonlar, `interface` yerine `type`, `any` yok.
import type { Role } from '../../../shared/team';
import { ROLES } from '../../../shared/team';

export type DirectoryEntry = {
  id: string;
  name: string;
  email: string;
  role: Role;
  roleLabel: string;
  department: string;
};

export type Directory = {
  entries: DirectoryEntry[];
  /** Geçersiz olduğu için atlanan kayıt sayısı. */
  rejectedCount: number;
};

export const UNASSIGNED = 'Atanmamış';

function assertNever(value: never): never {
  throw new Error(`Beklenmeyen değer: ${String(value)}`);
}

export function roleLabel(role: Role): string {
  switch (role) {
    case 'engineer':
      return 'Mühendis';
    case 'designer':
      return 'Tasarımcı';
    case 'manager':
      return 'Yönetici';
    case 'product':
      return 'Ürün Yöneticisi';
    default:
      return assertNever(role);
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isFilledString = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';

const isRole = (value: unknown): value is Role => ROLES.some((role) => role === value);

export function parseEntry(raw: unknown): DirectoryEntry | null {
  if (!isRecord(raw)) return null;

  const { id, name, email, role, department } = raw;
  if (!isFilledString(id) || !isFilledString(name) || !isFilledString(email) || !isRole(role)) return null;

  // Buradan sonra TypeScript id, name ve email'in metin, role'ün de Role olduğunu biliyor.
  return {
    id,
    name: name.trim(),
    email,
    role,
    roleLabel: roleLabel(role),
    department: isFilledString(department) ? department : UNASSIGNED,
  };
}

const collator = new Intl.Collator('tr');

export function buildDirectory(raw: unknown): Directory {
  if (!Array.isArray(raw)) return { entries: [], rejectedCount: 0 };

  // TypeScript 5.5+ bu filtreden DirectoryEntry[] çıkarır: null'lar elendi.
  const entries = raw.map((item: unknown) => parseEntry(item)).filter((entry) => entry !== null);

  return {
    entries: entries.toSorted((a, b) => collator.compare(a.name, b.name)),
    rejectedCount: raw.length - entries.length,
  };
}
