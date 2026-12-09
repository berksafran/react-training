import type { Member } from '../../shared/team';

/**
 * TODO:
 * - onSelect: kişinin id'sini alan ve bir şey döndürmeyen bir fonksiyon
 * - children: isteğe bağlı, React'in çizebildiği her şey (bu hangi tip?)
 */
export type MemberCardProps = {
  member: Member;
};

/**
 * TODO:
 * - "Profili aç", onSelect'i kişinin id'siyle çağırır
 * - children verildiyse kartın içinde, butonun altında çizilir
 */
export function MemberCard({ member }: MemberCardProps) {
  const headingId = `member-${member.id}`;
  return (
    <article className="member-card" aria-labelledby={headingId}>
      <h3 id={headingId}>{member.name}</h3>
      <p>{member.title}</p>
      <button type="button">Profili aç</button>
    </article>
  );
}
