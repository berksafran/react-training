import type { ReactNode } from 'react';
import type { Member } from '../../../shared/team';

export type MemberCardProps = {
  member: Member;
  /** "Profili aç" tıklanınca kişinin id'siyle çağrılır. */
  onSelect: (id: string) => void;
  /** Kartın altındaki isteğe bağlı eylemler. ReactNode: React'in çizebildiği her şey. */
  children?: ReactNode;
};

export function MemberCard({ member, onSelect, children }: MemberCardProps) {
  const headingId = `member-${member.id}`;
  return (
    <article className="member-card" aria-labelledby={headingId}>
      <h3 id={headingId}>{member.name}</h3>
      <p>{member.title}</p>
      <button type="button" onClick={() => onSelect(member.id)}>
        Profili aç
      </button>
      {children !== undefined && <footer className="member-card-actions">{children}</footer>}
    </article>
  );
}
