// Alıştırma 07: literal, union ve intersection tipleri, yardımcı (utility) tipler.
// Aşağıdaki her `unknown`'ın yerine doğru tip gelmeli. Tip testleri (models.test-d.ts) bunları kontrol eder.
import type { Member } from '../../../shared/team';

export type SortDirection = 'asc' | 'desc';

export type MemberPreview = Pick<Member, 'id' | 'name' | 'title'>;

export type MemberDraft = Omit<Member, 'id'>;

export type MemberPatch = Partial<Omit<Member, 'id'>>;

export type Timestamps = {
  createdAt: string;
  updatedAt: string;
};

export type StoredMember = Member & Timestamps;

export type ApiResponse<T> = {
  data: T;
  fetchedAt: string;
};

export function toPreview(member: Member): MemberPreview {
  const { id, name, title } = member;
  return { id, name, title };
}

/** Kişiyi değiştirmeden yamayı uygular. id hiçbir zaman değişmez. */
export function applyPatch(member: Member, patch: MemberPatch): Member {
  // Tip zaten `id`'yi yasaklıyor, ama veri dışarıdan gelebilir: orijinal id en sona yazılır, o kazanır.
  return { ...member, ...patch, id: member.id };
}

/** Veriyi bir ApiResponse içine sarar. fetchedAt, `now` değerinin ISO metnidir. 
 * (now bir Date nesnesi ve ilgili ISO methodunu bulmanız gerekir) */
export function toResponse<T>(data: T, now: Date): ApiResponse<T> {
  return { data, fetchedAt: now.toISOString() };
}
