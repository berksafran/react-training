// 1. günün mini uygulaması her kartı document.createElement ile elle kuruyordu. Burada aynı kart
// JSX ile bir kez tarif ediliyor, DOM'u onunla uyumlu tutmak React'in işi.
import { initials, type Member } from '../../../shared/team';

export function MemberCard({ member }: { member: Member }) {
  return (
    <li className={member.isActive ? 'card' : 'card inactive'}>
      <span className="avatar">{initials(member.name)}</span>
      <div>
        <h2>{member.name}</h2>
        <p>
          {member.title} · {member.address?.city ?? 'Şehir yok'}
        </p>
      </div>
      <span className="tag">{member.department}</span>
    </li>
  );
}

export function MemberList({ members }: { members: Member[] }) {
  return (
    <>
      <p role="status">
        {members.length === 0 ? 'Aramanızla eşleşen kimse yok.' : `${members.length} kişi gösteriliyor`}
      </p>
      <ul className="list">
        {members.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </ul>
    </>
  );
}
