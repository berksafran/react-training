import { useLayoutEffect, useRef, useState } from 'react';

type Member = { id: string; name: string; note: string };

const MEMBERS: Member[] = [
  { id: 'm01', name: 'Ayşe', note: 'Ayşe: perşembe sunum yapacak' },
  { id: 'm02', name: 'Mehmet', note: 'Mehmet: API dokümanını bekliyor' },
  { id: 'm03', name: 'Zeynep', note: 'Zeynep: pazartesi izinden dönüyor' },
  { id: 'm05', name: 'İlker', note: 'İlker: yeni ekip lideri' },
];

/**
 * One row with an uncontrolled input: the typed text lives in the DOM, not in React.
 * After every render the row checks whether its input still holds this member's note.
 */
function NoteRow({ member }: { member: Member }) {
  const row = useRef<HTMLLIElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    if (row.current && input.current) row.current.dataset.wrong = String(input.current.value !== member.note);
  });

  return (
    <li ref={row} className="kb-row">
      <span className="kb-name">{member.name}</span>
      <input ref={input} className="kb-input" defaultValue={member.note} aria-label={`${member.name} için not`} />
    </li>
  );
}

function NoteList({ members, keyBy }: { members: Member[]; keyBy: 'index' | 'id' }) {
  return (
    <ul className="kb-list">
      {members.map((member, index) => (
        <NoteRow key={keyBy === 'index' ? index : member.id} member={member} />
      ))}
    </ul>
  );
}

/** The same list twice: keyed by position on the left, by id on the right. Same buttons drive both. */
export function KeyBugDemo() {
  const [members, setMembers] = useState(MEMBERS);
  const [run, setRun] = useState(0);

  const reset = () => {
    setMembers(MEMBERS);
    setRun((value) => value + 1);
  };

  return (
    <div className="kb-demo">
      <div className="kb-actions">
        <button type="button" onClick={() => setMembers((list) => list.toReversed())}>
          Sırayı ters çevir
        </button>
        <button type="button" onClick={() => setMembers((list) => list.slice(1))} disabled={members.length === 0}>
          İlk kişiyi kaldır
        </button>
        <button type="button" className="kb-reset" onClick={reset}>
          Baştan başla
        </button>
      </div>
      <div className="kb-panes" key={run}>
        <section className="kb-pane kb-pane--bad">
          <p className="kb-label">
            <code>key={'{index}'}</code>
          </p>
          <NoteList members={members} keyBy="index" />
        </section>
        <section className="kb-pane kb-pane--good">
          <p className="kb-label">
            <code>key={'{member.id}'}</code>
          </p>
          <NoteList members={members} keyBy="id" />
        </section>
      </div>
    </div>
  );
}
