// Alıştırma 07: literal, union ve intersection tipleri, yardımcı (utility) tipler.
// Aşağıdaki her `unknown`'ın yerine doğru tip gelmeli. Tip testleri (models.test-d.ts) bunları kontrol eder.
import type { Member } from '../../shared/team';

// TODO: iki sıralama yönünün literal union'ı: 'asc' ve 'desc'.
export type SortDirection = unknown;

// TODO: bir kişinin yalnızca id, name ve title alanları. Member'dan Pick ile türetilir.
export type MemberPreview = unknown;

// TODO: kaydedilmeden önceki bir kişi: id hariç her şey. Omit ile.
export type MemberDraft = unknown;

// TODO: id dışındaki her alanın isteğe bağlı olduğu bir güncelleme. Partial ve Omit birlikte.
export type MemberPatch = unknown;

export type Timestamps = {
  createdAt: string;
  updatedAt: string;
};

// TODO: zaman damgaları da olan bir kişi. Intersection (&) ile.
export type StoredMember = unknown;

// TODO: yeniden kullanılabilir bir yanıt sözleşmesi: { data: T; fetchedAt: string }.
export type ApiResponse<T> = unknown;

export function toPreview(member: Member): MemberPreview {
  throw new Error('TODO: toPreview');
}

/** Kişiyi değiştirmeden yamayı uygular. id hiçbir zaman değişmez. */
export function applyPatch(member: Member, patch: MemberPatch): Member {
  throw new Error('TODO: applyPatch');
}

/** Veriyi bir ApiResponse içine sarar. fetchedAt, `now` değerinin ISO metnidir. */
export function toResponse<T>(data: T, now: Date): ApiResponse<T> {
  throw new Error('TODO: toResponse');
}
