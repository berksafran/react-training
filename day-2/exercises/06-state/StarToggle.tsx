import type { Member } from '../../shared/team';

/**
 * Bonus (1/2): çocuk bileşen, ebeveyne haber verir.
 * TODO: props ve tıklama.
 * - props: member, isFavorite, onToggle (üyenin id'sini alır)
 * - tıklayınca onToggle, tıklanan üyenin id'siyle çağrılır
 * - aria-pressed ve yıldız (☆ / ★) isFavorite'a göre değişir
 * - çocukta state yok: favori olup olmadığını ebeveyn söyler
 */
export type StarToggleProps = {
  member: Member;
};

export function StarToggle({ member }: StarToggleProps) {
  return (
    <button type="button" aria-label={`${member.name} favori`}>
      ☆
    </button>
  );
}
