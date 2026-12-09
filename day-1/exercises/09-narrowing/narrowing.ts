// Alıştırma 09: unknown, tip daraltma, type guard'lar, never ve discriminated union'lar.
import type { Member, Role } from '../../shared/team';
import { DEPARTMENTS, ROLES } from '../../shared/team';

/**
 * string -> kırpılmış metin
 * number -> Türkçe sayı biçimi (1234.5 -> "1.234,5")
 * Date   -> Türkçe tarih biçimi (gg.aa.yyyy)
 * Daraltma typeof ve instanceof ile.
 */
export function formatValue(value: string | number | Date): string {
  throw new Error('TODO: formatValue');
}

export type EmailContact = { email: string };
export type PhoneContact = { phone: string };

/** "E-posta: ..." ya da "Telefon: ...". Daraltma `in` operatörüyle. */
export function contactLine(contact: EmailContact | PhoneContact): string {
  throw new Error('TODO: contactLine');
}

/**
 * Type guard: yalnızca gerçekten bir Member olan değer için true döndürür.
 * Her alan kontrol edilir; role ve department ROLES ve DEPARTMENTS'a göre.
 * TODO: dönüş tipi bir type predicate olmalı: `value is Member`.
 */
export function isMember(value: unknown): boolean {
  throw new Error('TODO: isMember');
}

/** Eksiksiz bir switch'in default dalında kullanılır. Her durum ele alındıysa hiç çağrılmaz. */
export function assertNever(value: never): never {
  throw new Error(`Beklenmeyen değer: ${String(value)}`);
}

/**
 * engineer -> 'Mühendis', designer -> 'Tasarımcı', manager -> 'Yönetici', product -> 'Ürün Yöneticisi'
 * default dalında assertNever olan bir switch ile. Sonra küçük bir deney: shared/team.ts dosyasında
 * Role tipine yeni bir rol eklenince derleyici bu switch'i nasıl gösteriyor?
 */
export function roleLabel(role: Role): string {
  throw new Error('TODO: roleLabel');
}

export type RequestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

/**
 * idle    -> 'Henüz yüklenmedi'
 * loading -> 'Yükleniyor…'
 * success -> '3 kişi bulundu' (boş listede 'Ekip boş')
 * error   -> 'Hata: <message>'
 * `status` üzerinde bir switch: her case'in içinde TypeScript hangi alanların var olduğunu bilir.
 */
export function describeState(state: RequestState<Member[]>): string {
  throw new Error('TODO: describeState');
}

// isMember'ı yazana kadar import'lar kullanılmış sayılsın diye.
void ROLES;
void DEPARTMENTS;
