import { z } from 'zod';

export const memberSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  title: z.string(),
  role: z.enum(['engineer', 'designer', 'manager', 'product']),
  department: z.enum(['Frontend', 'Backend', 'Mobil', 'Tasarım', 'Ürün']),
  address: z.object({ city: z.string(), district: z.string().optional() }).optional(),
  skills: z.array(z.string()),
  isActive: z.boolean(),
  startDate: z.string(),
});

export type MemberFromSchema = z.infer<typeof memberSchema>;

/** Yalnızca şemanın kabul ettiği kayıtları döndürür. */
export function parseMembers(raw: unknown): MemberFromSchema[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((item: unknown) => {
    const result = memberSchema.safeParse(item);
    return result.success ? [result.data] : [];
  });
}
