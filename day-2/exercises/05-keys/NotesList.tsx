import { useState } from 'react';
import type { Member } from '../../shared/team';

const collator = new Intl.Collator('tr');

/**
 * Hata bildirimi: "Ayşe'nin yanına bir not yazdım, sonra Z → A sıraladım. Notum artık başka birinin yanında.
 * Bir satırı kaldırınca da aynısı oluyor." Sıralamanın kendisinde bir sorun yok. Nedeni ve düzeltmesi bu alıştırmanın konusu.
 */
export function NotesList({ members }: { members: Member[] }) {
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [removedIds, setRemovedIds] = useState<string[]>([]);

  const visible = members
    .filter((member) => !removedIds.includes(member.id))
    .toSorted((a, b) => collator.compare(a.name, b.name) * (order === 'asc' ? 1 : -1));

  return (
    <section aria-label="Toplantı notları">
      <div role="group" aria-label="Sıralama">
        <button type="button" aria-pressed={order === 'asc'} onClick={() => setOrder('asc')}>
          A → Z
        </button>
        <button type="button" aria-pressed={order === 'desc'} onClick={() => setOrder('desc')}>
          Z → A
        </button>
      </div>
      <ul>
        {visible.map((member, index) => (
          <li key={index}>
            <span>{member.name}</span>
            <input aria-label={`${member.name} için not`} placeholder="Not ekle" />
            <button type="button" onClick={() => setRemovedIds([...removedIds, member.id])}>
              Kaldır
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
