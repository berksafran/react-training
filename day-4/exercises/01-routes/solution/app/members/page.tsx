import Link from 'next/link';
import { getMembers } from '../../../lib/members';

export default async function MembersPage() {
  const members = await getMembers();

  return (
    <>
      <h1>Ekip</h1>
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            <Link href={`/members/${member.id}`}>{member.name}</Link> · {member.title}
          </li>
        ))}
      </ul>
    </>
  );
}
