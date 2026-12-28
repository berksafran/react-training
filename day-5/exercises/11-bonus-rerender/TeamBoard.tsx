import { useState } from 'react';
import type { Member } from '../../shared/team';
import { DepartmentFilter } from './DepartmentFilter';
import type { DepartmentChoice } from './departments';
import { MemberList } from './MemberList';
import { NoteBox } from './NoteBox';
import { logRender } from './render-log';

/**
 * Ekip panosu. Kullanıcılardan dört şikâyet geldi, her biri bir adım. Sırayla gidiyoruz:
 *
 *   1. adım: MemberList.tsx  "Bir kişiyi işaretleyip görünümü değiştirince işaret kayboluyor."
 *   2. adım: MemberList.tsx  "Departman değiştirince liste bir an boş görünüyor, iki kez çiziliyor."
 *   3. adım: TeamBoard.tsx   "Ekip notuna yazarken bütün pano yeniden çiziliyor."
 *   4. adım: MemberRow.tsx   "Satır memo ile sarılı, ama yine de her seferinde render oluyor."
 *
 * 3. adım
 * Hata bildirimi: "Ekip notuna her harf yazıldığında pano, liste ve bütün satırlar yeniden çiziliyor."
 *
 * Not yalnızca not kutusunu ilgilendiriyor, ama state'i en üstte, panoda duruyor. Pano render olunca
 * içindeki her şey de render oluyor.
 *
 * TODO: note state'ini onu kullanan tek bileşene, NoteBox'a taşıyın. memo gerekmiyor.
 * Departman state'i neden panoda kalmalı? (İpucu: onu kaç bileşen kullanıyor?)
 */
export function TeamBoard({ members }: { members: Member[] }) {
  const renders = logRender('board');
  const [note, setNote] = useState('');
  const [department, setDepartment] = useState<DepartmentChoice>('all');
  const [compact, setCompact] = useState(false);

  return (
    <section className="board" aria-label="Ekip panosu">
      <header className="board-head">
        <h1>Ekip panosu</h1>
        <small className="renders">pano: {renders}. render</small>
      </header>
      <NoteBox value={note} onChange={setNote} />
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
