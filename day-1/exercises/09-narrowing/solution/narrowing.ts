// Alıştırma 09: unknown, tip daraltma, type guard'lar, never ve discriminated union'lar.
import type { Member, Role } from '../../../shared/team';
import { DEPARTMENTS, ROLES } from '../../../shared/team';

/**
 * string -> kırpılmış metin
 * number -> Türkçe sayı biçimi (1234.5 -> "1.234,5")
 * Date   -> Türkçe tarih biçimi (gg.aa.yyyy)
 * Daraltma typeof ve instanceof ile.
 */
export function formatValue(value: string | number | Date): string {
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number') return value.toLocaleString('tr-TR');
  return value.toLocaleDateString('tr-TR');
}

export type EmailContact = { email: string };
export type PhoneContact = { phone: string };

/** "E-posta: ..." ya da "Telefon: ...". Daraltma `in` operatörüyle. */
export function contactLine(contact: EmailContact | PhoneContact): string {
  if ('email' in contact) return `E-posta: ${contact.email}`;
  return `Telefon: ${contact.phone}`;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isString = (value: unknown): value is string => typeof value === 'string';

/**
 * Type guard: yalnızca gerçekten bir Member olan değer için true döndürür.
 * Her alan kontrol edilir; role ve department ROLES ve DEPARTMENTS'a göre.
 */
export function isMember(value: unknown): value is Member {
  if (!isRecord(value)) return false;
  const { id, name, email, title, role, department, address, skills, isActive, startDate } = value;
  return (
    isString(id) &&
    isString(name) &&
    isString(email) &&
    isString(title) &&
    isString(startDate) &&
    typeof isActive === 'boolean' &&
    ROLES.some((r) => r === role) &&
    DEPARTMENTS.some((d) => d === department) &&
    Array.isArray(skills) &&
    skills.every(isString) &&
    (address === undefined || (isRecord(address) && isString(address.city)))
  );
}

/** Eksiksiz bir switch'in default dalında kullanılır. Her durum ele alındıysa hiç çağrılmaz. */
export function assertNever(value: never): never {
  throw new Error(`Beklenmeyen değer: ${String(value)}`);
}

/**
 * engineer -> 'Mühendis', designer -> 'Tasarımcı', manager -> 'Yönetici', product -> 'Ürün Yöneticisi'
 */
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

export type RequestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

export function describeState(state: RequestState<Member[]>): string {
  switch (state.status) {
    case 'idle':
      return 'Henüz yüklenmedi';
    case 'loading':
      return 'Yükleniyor…';
    case 'success':
      return state.data.length === 0 ? 'Ekip boş' : `${state.data.length} kişi bulundu`;
    case 'error':
      return `Hata: ${state.message}`;
    default:
      return assertNever(state);
  }
}
