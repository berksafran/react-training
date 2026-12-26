import { useState } from 'react';
import type { Member } from '../../shared/team';
import { DepartmentChart } from './DepartmentChart';
import { computeStats } from './stats';

/**
 * Hata bildirimi: "Kompakt görünüm düğmesi yarım saniye gecikmeyle tepki veriyor."
 *
 * Profiler'da görülen: düğmeye her basışta computeStats bütün ekip üzerinde baştan çalışıyor, oysa
 * üye listesi değişmedi. Üstelik DepartmentChart memo ile sarılı olduğu halde o da yeniden çiziliyor.
 *
 * TODO: computeStats'ı useMemo ile yalnızca members değişince çalıştırın. Sonra grafiğe giden rows
 * dizisine bakın: her render'da Object.entries yeni bir dizi üretiyor. Onu da aynı dizi kalacak
 * şekilde hesaplayın.
 */
export function TeamStats({ members }: { members: Member[] }) {
  const [isCompact, setIsCompact] = useState(false);

  const stats = computeStats(members);
  const rows = Object.entries(stats.byDepartment);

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
