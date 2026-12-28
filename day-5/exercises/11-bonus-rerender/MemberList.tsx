import { useEffect, useState } from 'react';
import type { Member } from '../../shared/team';
import type { DepartmentChoice } from './departments';
import { MemberRow } from './MemberRow';
import { logRender } from './render-log';

type MemberListProps = {
  members: Member[];
  department: DepartmentChoice;
  compact: boolean;
};

/**
 * 1. adım
 * Hata bildirimi: "Bir kişiyi işaretleyip 'Kompakt görünüm'ü açınca işaret kayboluyor."
 *
 * Geçen ay "liste güncellenmiyor" şikâyeti gelince birisi key'i rastgele yapmış. Liste artık
 * güncelleniyor, ama React her render'da bütün satırları yeni bir satır sanıyor: eskisini atıp
 * sıfırdan kuruyor. Satırın içindeki state (işaret kutusu) da onunla birlikte gidiyor.
 *
 * TODO: Her satıra, render'dan render'a değişmeyen ve kişiye özgü bir key verin.
 *
 * 2. adım
 * Hata bildirimi: "Departman değiştirince liste bir an eski hâliyle görünüyor, sonra düzeliyor."
 *
 * Görünen kişiler bir effect içinde hesaplanıp state'e yazılıyor. Önce eski listeyle bir render,
 * sonra effect çalışıp state'i değiştiriyor, sonra yeni listeyle ikinci bir render.
 *
 * TODO: visible'ı state'te tutmayın: members ve department'tan render sırasında hesaplayın.
 * useEffect ve useState'e gerek kalmıyor.
 */
export function MemberList({ members, department, compact }: MemberListProps) {
  const renders = logRender('list');
  const [visible, setVisible] = useState<Member[]>([]);

  useEffect(() => {
    setVisible(department === 'all' ? members : members.filter((member) => member.department === department));
  }, [members, department]);

  return (
    <div className="list">
      <p className="list-head">
        <span>{visible.length} kişi</span>
        <small className="renders">liste: {renders}. render</small>
      </p>
      <ul>
        {visible.map((member) => (
          <MemberRow key={Math.random()} member={member} options={{ compact }} />
        ))}
      </ul>
    </div>
  );
}
