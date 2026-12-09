import type { Member } from '../../../shared/team';
import { useRenderFlash } from '../render-flash';
import { MemberCard } from './MemberCard';

export function MemberList({ members }: { members: Member[] }) {
  const flash = useRenderFlash('MemberList');
  if (members.length === 0) {
    return (
      <p className="empty" ref={flash}>
        Aramanızla eşleşen kimse yok.
      </p>
    );
  }
  return (
    <ul className="list" ref={flash}>
      {members.map((member) => (
        <MemberCard key={member.id} member={member} />
      ))}
    </ul>
  );
}
