import type { Member } from '../../shared/team';
import { logRender } from './render-log';

type MemberRowProps = {
  member: Member;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
};

/**
 * Gerçek uygulamada bu satır avatar, etiketler ve menüyle birlikte pahalı bir bileşen.
 *
 * TODO: Props'u değişmeyen satır yeniden render edilmesin: bileşeni memo ile sarın.
 */
export function MemberRow({ member, isFavorite, onToggleFavorite }: MemberRowProps) {
  logRender(member.id);

  return (
    <li>
      <span>{member.name}</span>
      <button
        type="button"
        aria-pressed={isFavorite}
        aria-label={`${member.name} favori`}
        onClick={() => onToggleFavorite(member.id)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </li>
  );
}
