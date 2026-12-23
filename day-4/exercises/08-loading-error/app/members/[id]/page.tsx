import { notFound } from 'next/navigation';
import { getMember } from '../../../../../shared/members';

type MemberPageProps = {
  params: Promise<{ id: string }>;
};

// Hazır: olmayan bir üyede notFound() çağırıyor. Next o zaman bu klasördeki not-found.tsx'i gösterir.
export default async function MemberPage({ params }: MemberPageProps) {
  const { id } = await params;
  const member = await getMember(id);
  if (!member) notFound();

  return <h1>{member.name}</h1>;
}
