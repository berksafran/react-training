import { memo } from 'react';
import type { Member } from '../../../shared/team';

type SlowListProps = { members: Member[]; query: string };

/**
 * Gerçek uygulamada binlerce satır çizen, yavaş bir liste. Zaten memo ile sarılı: query değişmedikçe
 * yeniden çizilmez. Bu dosyayı değiştirmenize gerek yok.
 */
export const SlowList = memo(function SlowList({ members, query }: SlowListProps) {
  const needle = query.trim().toLocaleLowerCase('tr');
  const visible = members.filter((member) => member.name.toLocaleLowerCase('tr').includes(needle));
  return (
    <ul aria-label="Sonuçlar" data-query={query}>
      {visible.map((member) => (
        <li key={member.id}>{member.name}</li>
      ))}
    </ul>
  );
});
