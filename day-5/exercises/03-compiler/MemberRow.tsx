import { memo } from 'react';
import type { Member } from '../../shared/team';
import { logRender } from './render-log';

type MemberRowProps = {
  member: Member;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
};

// TODO: Bu klasör React Compiler ile derleniyor. memo'yu kaldırıp düz bir fonksiyon bileşeni bırakın.
export const MemberRow = memo(function MemberRow({ member, isFavorite, onToggleFavorite }: MemberRowProps) {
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
});
