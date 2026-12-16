import type { Member } from '../../../shared/team';

export type StarToggleProps = {
  member: Member;
  isFavorite: boolean;
  // Çocuk veriyi değiştirmez; olanı ebeveyne bildirir.
  onToggle: (id: string) => void;
};

export function StarToggle({ member, isFavorite, onToggle }: StarToggleProps) {
  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      aria-label={`${member.name} favori`}
      onClick={() => onToggle(member.id)}
    >
      {isFavorite ? '★' : '☆'}
    </button>
  );
}
