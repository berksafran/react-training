import type { Member } from '../../../shared/team';
import type { DepartmentChoice } from './departments';
import { MemberRow } from './MemberRow';
import { logRender } from './render-log';

type MemberListProps = {
  members: Member[];
  department: DepartmentChoice;
  compact: boolean;
};

/**
 * Çözüm.
 * 1. adım: key kişinin id'si. React aynı kişiyi her render'da aynı satır olarak tanıyor, state'i korunuyor.
 * 2. adım: Görünen kişiler render sırasında hesaplanıyor. Effect ve ikinci render yok.
 * 4. adım: Satıra nesne değil boolean gidiyor, memo karşılaştırabiliyor.
 */
export function MemberList({ members, department, compact }: MemberListProps) {
  const renders = logRender('list');
  const visible = department === 'all' ? members : members.filter((member) => member.department === department);

  return (
    <div className="list">
      <p className="list-head">
        <span>{visible.length} kişi</span>
        <small className="renders">liste: {renders}. render</small>
      </p>
      <ul>
        {visible.map((member) => (
          <MemberRow key={member.id} member={member} compact={compact} />
        ))}
      </ul>
    </div>
  );
}
