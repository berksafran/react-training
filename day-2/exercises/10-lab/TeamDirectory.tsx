import type { Member } from '../../shared/team';

/**
 * Lab: ekip dizini. Ne yapılacağı README.md'de (day-2), kontrolü TeamDirectory.test.tsx'te.
 * Tarayıcıda `npm run day2:lab`, testler `npm run day2 -- 10` ile çalışır.
 *
 * Önerilen bölme, her bileşen kendi dosyasında. İskeletleri bu dosyanın yanında:
 * - MemberCard: tek bir kart (MemberCard.module.scss'i siz yazacaksınız)
 * - EmptyState: kimse eşleşmediğinde gösterilecek görünüm
 * - MemberDetail: seçili kişinin ayrıntılarını gösteren panel
 * Yerleşim stilleri TeamDirectory.module.scss'te hazır: page, header, filters, field, body, grid.
 */
export function TeamDirectory({ members }: { members: Member[] }) {
  return (
    <div>
      <h1>Ekip Dizini</h1>
      <ul>
        {members.map((member) => (
          <li>{member.name}</li>
        ))}
      </ul>
    </div>
  );
}
