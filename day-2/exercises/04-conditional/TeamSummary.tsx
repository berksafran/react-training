import type { Member } from '../../shared/team';

type TeamSummaryProps = {
  members: Member[];
  favoriteIds: string[];
};

/**
 * Hata bildirimi: "Hiç favori yokken kişi sayısının altında tek başına bir 0 çıkıyor."
 * Herkes aktifken de aynısı oluyor. Nedeni bulunup iki satır da düzeltilmeli.
 */
export function TeamSummary({ members, favoriteIds }: TeamSummaryProps) {
  const inactiveCount = members.filter((member) => !member.isActive).length;
  return (
    <section aria-label="Ekip özeti">
      <p>{members.length} kişi</p>
      {favoriteIds.length && <p>{favoriteIds.length} favori</p>}
      {inactiveCount && <p>{inactiveCount} kişi pasif</p>}
    </section>
  );
}
