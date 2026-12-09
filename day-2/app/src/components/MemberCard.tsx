import { useState } from 'react';
import { initials, type Member } from '../../../shared/team';
import { useDensity } from '../density';
import { useRenderFlash } from '../render-flash';
import { memberHref } from '../router';

export function MemberCard({ member }: { member: Member }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const { density } = useDensity();
  const flash = useRenderFlash('MemberCard');

  return (
    <li className={`card card--${density}${member.isActive ? '' : ' card--inactive'}`} ref={flash}>
      <span className="avatar" aria-hidden="true">
        {initials(member.name)}
      </span>
      <div className="card-body">
        <a className="card-name" href={memberHref(member.id)}>
          {member.name}
        </a>
        {density === 'comfortable' && <p className="card-title">{member.title}</p>}
      </div>
      <span className="tag">{member.department}</span>
      <button
        type="button"
        className="favorite"
        aria-pressed={isFavorite}
        aria-label={isFavorite ? `${member.name} favorilerden çıkar` : `${member.name} favorilere ekle`}
        onClick={() => setIsFavorite(!isFavorite)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </li>
  );
}
