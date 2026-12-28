import { memo, useEffect, useState } from 'react';
import type { Member } from '../../shared/team';
import { logMount, logRender } from './render-log';

type RowOptions = { compact: boolean };

type MemberRowProps = {
  member: Member;
  options: RowOptions;
};

/**
 * Gerçek uygulamada bu satır avatar, etiketler ve menüyle birlikte pahalı bir bileşen. Sabah öğrendiğimiz
 * gibi memo ile sarılmış.
 *
 * 4. adım
 * Hata bildirimi: "Departman değiştirince listede kalan satırlar da yeniden çiziliyor. memo var ama
 * işe yaramıyor."
 *
 * memo, props'u bir önceki render'dakiyle tek tek karşılaştırır (===). member aynı nesne. Peki options?
 * MemberList'te her render'da { compact } yazılıyor: içi aynı olsa da her seferinde yeni bir nesne.
 *
 * TODO: options nesnesi yerine compact'ı doğrudan, bir boolean olarak geçin. Boolean'lar değerleriyle
 * karşılaştırılır: true === true.
 */
export const MemberRow = memo(function MemberRow({ member, options }: MemberRowProps) {
  const renders = logRender(member.id);
  const [selected, setSelected] = useState(false);

  useEffect(() => {
    logMount(member.id);
  }, [member.id]);

  return (
    <li className={`row${selected ? ' is-selected' : ''}`}>
      <label>
        <input type="checkbox" checked={selected} onChange={(event) => setSelected(event.target.checked)} />
        <span className="row-name">{member.name}</span>
      </label>
      {!options.compact && <span className="row-title">{member.title}</span>}
      <span className="row-department">{member.department}</span>
      <small className="renders">{renders}. render</small>
    </li>
  );
});
