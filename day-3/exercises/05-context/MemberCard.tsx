import type { Member } from '../../shared/team';

type MemberCardProps = {
  member: Member;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
};

export function MemberCard({ member, isFavorite, onToggleFavorite }: MemberCardProps) {
  return (
    <article aria-label={member.name}>
      <h3>{member.name}</h3>
      <button
        type="button"
        aria-pressed={isFavorite}
        aria-label={`${member.name} favori`}
        onClick={() => onToggleFavorite(member.id)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </article>
  );
}
