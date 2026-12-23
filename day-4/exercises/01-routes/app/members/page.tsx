import { getMembers } from '../../lib/members';

// /members adresinin sayfası: app/members/page.tsx.
// TODO 1: Her ismi kendi detay sayfasına bağlayın: Ayşe Yılmaz → /members/m01.
//         <a> yerine next/link'in <Link>'i: sayfa yeniden yüklenmeden geçer.

export default async function MembersPage() {
  const members = await getMembers();

  return (
    <>
      <h1>Ekip</h1>
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            {member.name} · {member.title}
          </li>
        ))}
      </ul>
    </>
  );
}
