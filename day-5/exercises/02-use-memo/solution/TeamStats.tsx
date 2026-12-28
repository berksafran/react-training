import { useMemo, useState } from 'react';
import type { Member } from '../../../shared/team';
import { DepartmentChart } from './DepartmentChart';
import { computeStats } from './stats';

export function TeamStats({ members }: { members: Member[] }) {
  const [isCompact, setIsCompact] = useState(false);

  // İki gerekçe: computeStats pahalı, rows da memo'lu bir bileşene gidiyor ve aynı dizi kalmalı.
  const stats = useMemo(() => computeStats(members), [members]);
  const rows = useMemo(() => Object.entries(stats.byDepartment), [stats]);

  return (
    <section className={isCompact ? 'compact' : undefined}>
      <p>{stats.active} aktif üye</p>
      <button type="button" aria-pressed={isCompact} onClick={() => setIsCompact(!isCompact)}>
        Kompakt görünüm
      </button>
      <DepartmentChart rows={rows} />
    </section>
  );
}
