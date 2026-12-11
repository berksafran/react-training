import type { Member } from '../../../shared/team';

type TeamSummaryProps = {
  members: Member[];
  favoriteIds: string[];
};

export function TeamSummary({ members, favoriteIds }: TeamSummaryProps) {
  const inactiveCount = members.filter((member) => !member.isActive).length;
  return (
    <section aria-label="Ekip özeti">
      <p>{members.length} kişi</p>
      {/* `count && …` 0 basardı: React sayıları çizer, yalnızca false, null ve undefined'ı atlar. */}
      {favoriteIds.length > 0 && <p>{favoriteIds.length} favori</p>}
      {inactiveCount > 0 && <p>{inactiveCount} kişi pasif</p>}
    </section>
  );
}
