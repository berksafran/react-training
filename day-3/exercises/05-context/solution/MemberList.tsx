import type { Member } from '../../../shared/team';
import { MemberCard } from './MemberCard';

export function MemberList({ members }: { members: Member[] }) {
  return (
    <ul>
      {members.map((member) => (
        <li key={member.id}>
          <MemberCard member={member} />
        </li>
      ))}
    </ul>
  );
}
