import { useState } from 'react';
import type { Member } from '../../../shared/team';
import { DepartmentFilter } from './DepartmentFilter';
import type { DepartmentChoice } from './departments';
import { MemberList } from './MemberList';
import { NoteBox } from './NoteBox';
import { logRender } from './render-log';

/**
 * Çözüm. Pano yalnızca birden fazla bileşenin paylaştığı state'i tutuyor: departmanı filtre ve liste,
 * kompakt görünümü düğme ve liste kullanıyor. Notu yalnızca NoteBox kullandığı için state'i orada.
 */
export function TeamBoard({ members }: { members: Member[] }) {
  const renders = logRender('board');
  const [department, setDepartment] = useState<DepartmentChoice>('all');
  const [compact, setCompact] = useState(false);

  return (
    <section className="board" aria-label="Ekip panosu">
      <header className="board-head">
        <h1>Ekip panosu</h1>
        <small className="renders">pano: {renders}. render</small>
      </header>
      <NoteBox />
      <div className="controls">
        <DepartmentFilter value={department} onChange={setDepartment} />
        <label className="toggle">
          <input type="checkbox" checked={compact} onChange={(event) => setCompact(event.target.checked)} />
          Kompakt görünüm
        </label>
      </div>
      <MemberList members={members} department={department} compact={compact} />
    </section>
  );
}
