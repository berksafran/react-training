import { z } from 'zod';

/** TODO: Member'ı tanımlayan bir zod şeması. Aşağıdaki tip sonra şemadan türetilir. */
export const memberSchema = z.object({
  id: z.string(),
});

export type MemberFromSchema = z.infer<typeof memberSchema>;

/** Yalnızca şemanın kabul ettiği kayıtları döndürür. */
export function parseMembers(raw: unknown): MemberFromSchema[] {
  throw new Error('TODO: parseMembers');
}
