import { memo, useEffect, useState } from 'react';
import type { Member } from '../../../shared/team';
import { logMount, logRender } from './render-log';

type MemberRowProps = {
  member: Member;
  compact: boolean;
};

/** Çözüm: compact bir boolean. Değeri aynıysa memo satırı yeniden çizmiyor. */
export const MemberRow = memo(function MemberRow({ member, compact }: MemberRowProps) {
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
      {!compact && <span className="row-title">{member.title}</span>}
      <span className="row-department">{member.department}</span>
      <small className="renders">{renders}. render</small>
    </li>
  );
});
