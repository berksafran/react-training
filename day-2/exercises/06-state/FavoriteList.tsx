import type { Member } from '../../shared/team';
import { StarToggle } from './StarToggle';

/**
 * Bonus (2/2): ebeveyn state'in sahibi.
 * TODO: favori id'lerini burada tutalım (useState) ve StarToggle'a bağlayalım.
 * - her yıldız tıklaması üyeyi favorilere ekler ya da çıkarır
 * - başlık "N favori" der; hiç favori yokken "Favori yok"
 * - "Favorileri temizle" butonu yalnızca favori varken görünür ve hepsini sıfırlar
 * Düşünmek için: temizle butonu neden her yıldızın kendi state'iyle (FavoriteButton) yapılamaz?
 */
export function FavoriteList({ members }: { members: Member[] }) {
  return (
    <section aria-label="Favoriler">
      <h2>Favori yok</h2>
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            {member.name} <StarToggle member={member} />
          </li>
        ))}
      </ul>
    </section>
  );
}
