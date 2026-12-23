import Link from 'next/link';
import { getMembers } from '../../../../shared/members';

// Liste sayfası hazır. Bu alıştırmada sayfanın kendisine değil, yanındaki özel dosyalara dokunuyoruz:
// loading.tsx, error.tsx ve [id]/not-found.tsx. Next onları adlarından tanır ve doğru anda gösterir.
export default async function MembersPage() {
  const members = await getMembers();

  return (
    <>
      <h1>Ekip</h1>
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            <Link href={`/members/${member.id}`}>{member.name}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
