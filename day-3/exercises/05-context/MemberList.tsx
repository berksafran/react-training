import type { Member } from '../../shared/team';
import { MemberCard } from './MemberCard';

type MemberListProps = {
  members: Member[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
};

export function MemberList({ members, favoriteIds, onToggleFavorite }: MemberListProps) {
  return (
    <ul>
      {members.map((member) => (
        <li key={member.id}>
          <MemberCard
            member={member}
            isFavorite={favoriteIds.includes(member.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </li>
      ))}
    </ul>
  );
}
