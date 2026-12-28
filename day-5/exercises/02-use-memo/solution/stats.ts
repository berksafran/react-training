import type { Department, Member } from '../../../shared/team';

export type TeamStats = {
  active: number;
  byDepartment: Partial<Record<Department, number>>;
};

// Testler hesabın kaç kez çalıştığını buradan okur. Bu dosyayı değiştirmenize gerek yok.
export const statsRuns = { count: 0 };

/** Gerçek uygulamada binlerce kişi üzerinde çalışan, pahalı bir hesap. */
export function computeStats(members: Member[]): TeamStats {
  statsRuns.count += 1;
  const byDepartment: Partial<Record<Department, number>> = {};
  for (const member of members) byDepartment[member.department] = (byDepartment[member.department] ?? 0) + 1;
  return { active: members.filter((member) => member.isActive).length, byDepartment };
}
