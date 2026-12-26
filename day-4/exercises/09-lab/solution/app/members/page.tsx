import { getMembers } from '../../services/members';
import { Filters } from './Filters';
import { MemberCard } from './MemberCard';
import styles from './members.module.scss';

type MembersPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/** ?q=a&q=b gibi tekrar eden bir parametrede ilk değer. */
const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

// Server Component: veri sunucuda çekilir, HTML listeyle birlikte gelir. Filtreler adreste:
// sayfa yenilense de bağlantı paylaşılsa da aynı liste açılır.
export default async function MembersPage({ searchParams }: MembersPageProps) {
  const params = await searchParams;
  const members = await getMembers({ q: first(params.q), department: first(params.department) });

  return (
    <>
      <header className={styles.header}>
        <h1>Ekip</h1>
        <p>{members.length} kişi</p>
      </header>
      <Filters />
      {members.length === 0 ? (
        <p className={styles.empty}>Aramanızla eşleşen kimse yok.</p>
      ) : (
        <ul className={styles.grid}>
          {members.map((member) => (
            <li key={member.id}>
              <MemberCard member={member} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
