import { getMembers } from '../../../../shared/members';
import { Filters } from './Filters';

// Next adresin ? sonrasını sayfaya searchParams olarak verir: /members?department=Mobil&q=em
// Bir parametre birden çok kez yazılabildiği için (?q=a&q=b) değeri dizi de olabilir.
type MembersPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

// TODO 1: Listeyi adresteki filtrelere göre süzün. searchParams da bir Promise: önce await edin.
//   - q: isimde geçen metin, büyük küçük harf fark etmeden. Türkçe harfler için toLocaleLowerCase('tr').
//   - department: departmanla tam eşleşme.
//   - Değer dizi gelirse ilkini alın. Süzülmüş liste state değil, türetilmiş veri: render sırasında hesaplanır.

export default async function MembersPage(_props: MembersPageProps) {
  const members = await getMembers();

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
