// Lab: legacy/team-legacy.js'in strict ve tipli bir modül olarak yeniden yazımı.
// Girdi bu klasördeki team-raw.json (API'de /api/raw/members): unknown kabul edilir, her kayıt doğrulanır.
// Standartlar: yalnızca const, saf fonksiyonlar, `interface` yerine `type`, `any` yok.
import type { Role } from '../../shared/team';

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

/**
 * Role üzerinde, default dalında assertNever olan eksiksiz bir switch.
 * engineer -> 'Mühendis', designer -> 'Tasarımcı', manager -> 'Yönetici', product -> 'Ürün Yöneticisi'
 */
export function roleLabel(role: Role): string {
  throw new Error('TODO: roleLabel');
}

/**
 * Tek bir ham kaydı doğrular: geçerliyse temizlenmiş kaydı, değilse null döndürür.
 * Geçersiz sayılanlar:
 *   - nesne olmayanlar (null, metinler, diziler...)
 *   - id, name ya da email'i boş olmayan bir metin olmayanlar
 *   - role'ü bilinen rollerden biri olmayanlar
 * Temizlik:
 *   - name kırpılır (trim)
 *   - department yoksa ya da boşsa UNASSIGNED olur
 */
export function parseEntry(raw: unknown): DirectoryEntry | null {
  throw new Error('TODO: parseEntry');
}

/**
 * Ham API yanıtından dizini kurar.
 *   - geçerli kayıtlar ada göre Türkçe sırayla sıralanır
 *   - geçersizler atlanır, rejectedCount'ta sayılır
 *   - girdi dizi değilse -> kayıt yok, rejectedCount 0
 *   - ham girdi hiçbir zaman değiştirilmez
 */
export function buildDirectory(raw: unknown): Directory {
  throw new Error('TODO: buildDirectory');
}
