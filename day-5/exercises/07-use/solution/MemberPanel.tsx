import { use } from 'react';
import type { Member } from '../../../shared/team';

export function MemberPanel({ memberPromise }: { memberPromise: Promise<Member> }) {
  // Promise bekliyorsa en yakın Suspense'in fallback'i görünür, reddedilirse en yakın ErrorBoundary devreye girer.
  // Yalnızca bu render'ın Promise'i okunur: eski bir cevabın yeninin üstüne yazması mümkün değil.
  const member = use(memberPromise);

  return (
    <article>
      <h2>{member.name}</h2>
      <p>{member.title}</p>
    </article>
  );
}
