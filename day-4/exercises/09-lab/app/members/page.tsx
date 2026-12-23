'use client';

import { useEffect, useState } from 'react';
import type { Member } from '../../../../shared/team';
import { Filters } from './Filters';
import { MemberCard } from './MemberCard';
import styles from './members.module.scss';

// Dünkü alışkanlıkla yazılmış bir SPA sayfası: veri tarayıcıda, effect ile çekiliyor, filtreler state'te.
// Sayfanın kaynağına bakın (Ctrl+U ya da Cmd+Option+U): listede tek bir isim yok, yalnızca boş bir kabuk.
//
// 2. kontrol noktası: sayfayı bir Server Component yapın. Veri sunucuda, ../../services/members'taki getMembers ile.
//    Sunucuda state yok: <Filters>'ı şimdilik kaldırın. 3. kontrol noktasında adrese bağlı haliyle geri gelecek.
// 3. kontrol noktası: filtreler adreste. Sayfa searchParams'ı okuyup getMembers'a verir, süzme işini API yapar.

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:4000';

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('');

  useEffect(() => {
    fetch(`${API_URL}/api/members`)
      .then((response) => response.json())
      .then(setMembers);
  }, []);

  const needle = query.trim().toLocaleLowerCase('tr');
  const visible = members.filter(
    (member) =>
      (!department || member.department === department) && member.name.toLocaleLowerCase('tr').includes(needle),
  );

  return (
    <>
      <header className={styles.header}>
        <h1>Ekip</h1>
        <p>{visible.length} kişi</p>
      </header>
      <Filters query={query} onQueryChange={setQuery} department={department} onDepartmentChange={setDepartment} />
      {visible.length === 0 ? (
        <p className={styles.empty}>Aramanızla eşleşen kimse yok.</p>
      ) : (
        <ul className={styles.grid}>
          {visible.map((member) => (
            <li key={member.id}>
              <MemberCard member={member} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
