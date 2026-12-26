import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMember } from '../../../../lib/members';

type MemberPageProps = {
  params: Promise<{ id: string }>;
};

export default async function MemberPage({ params }: MemberPageProps) {
  const { id } = await params;
  const member = await getMember(id);
  // notFound() never döndürür: bu satırdan sonra TypeScript member'ın tanımlı olduğunu bilir.
  if (!member) notFound();

  return (
    <article>
      <h1>{member.name}</h1>
      <p>
        {member.title} · {member.department}
      </p>
      <Link href="/members">Ekibe dön</Link>
    </article>
  );
}
