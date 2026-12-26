import { getMembers } from '../../../../../shared/members';
import { Filters } from './Filters';

type MembersPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/** ?q=a&q=b gibi tekrar eden bir parametrede ilk değer. */
const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export default async function MembersPage({ searchParams }: MembersPageProps) {
  const params = await searchParams;
  const query = first(params.q)?.trim().toLocaleLowerCase('tr') ?? '';
  const department = first(params.department);

  const members = (await getMembers()).filter(
    (member) =>
      (!department || member.department === department) && member.name.toLocaleLowerCase('tr').includes(query),
  );

  return (
    <>
      <h1>Ekip</h1>
      <Filters />
      <p>{members.length} kişi</p>
      <ul>
        {members.map((member) => (
          <li key={member.id}>
            {member.name} · {member.department}
          </li>
        ))}
      </ul>
    </>
  );
}
