import { memo, useCallback, useState } from 'react';
import { useCommitFlash } from './useCommitFlash';

/**
 * A note box above four cards. Two switches: wrap the card in memo, keep onToggle stable with
 * useCallback. Every card flashes when it renders, so the room sees that memo alone is not enough.
 */

const MEMBERS = [
  { id: 'm01', name: 'Ayşe Yılmaz' },
  { id: 'm02', name: 'Mehmet Demir' },
  { id: 'm03', name: 'Zeynep Kaya' },
  { id: 'm05', name: 'İlker Öztürk' },
];

type CardProps = { name: string; id: string; isFavorite: boolean; onToggle: (id: string) => void };

function Card({ name, id, isFavorite, onToggle }: CardProps) {
  const frame = useCommitFlash<HTMLDivElement>();
  return (
    <div ref={frame} className="md-card">
      <span className="md-name">{name}</span>
      <button
        type="button"
        className="md-star"
        aria-pressed={isFavorite}
        aria-label={`${name} favori`}
        onClick={() => onToggle(id)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
      <span className="md-count" data-commits>
        1×
      </span>
    </div>
  );
}

const MemoCard = memo(Card);

function Directory({ withMemo, withCallback }: { withMemo: boolean; withCallback: boolean }) {
  const frame = useCommitFlash<HTMLDivElement>();
  const [note, setNote] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  // Both versions exist on every render (hooks keep their order); the switch only picks one.
  const stableToggle = useCallback(
    (id: string) => setFavorites((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id])),
    [],
  );
  const inlineToggle = (id: string) =>
    setFavorites((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));
  const onToggle = withCallback ? stableToggle : inlineToggle;
  const CardType = withMemo ? MemoCard : Card;

  return (
    <div ref={frame} className="md-parent">
      <div className="md-parent-head">
        <code>Directory</code>
        <span className="md-count" data-commits>
          1×
        </span>
      </div>
      <label className="md-note">
        <span>Ekip notu</span>
        <input value={note} placeholder="Bir şey yazın…" onChange={(event) => setNote(event.target.value)} />
      </label>
      <div className="md-cards">
        {MEMBERS.map((member) => (
          <CardType
            key={member.id}
            id={member.id}
            name={member.name}
            isFavorite={favorites.includes(member.id)}
            onToggle={onToggle}
          />
        ))}
      </div>
    </div>
  );
}

function verdict(withMemo: boolean, withCallback: boolean) {
  if (withMemo && withCallback)
    return { tone: 'good', text: 'Not yazınca kartlar atlanıyor. Yıldıza basınca yalnızca o kart render oluyor.' };
  if (withMemo)
    return {
      tone: 'bad',
      text: 'memo var, ama onToggle her render’da yeni bir fonksiyon. Props değişmiş sayılıyor, kartlar yine render oluyor.',
    };
  if (withCallback)
    return {
      tone: 'bad',
      text: 'Fonksiyon artık sabit, ama kart memo’lu değil. Üst bileşen render oldukça kart da render oluyor.',
    };
  return { tone: 'bad', text: 'Not yazınca bütün kartlar render oluyor: üst bileşen render oldu, çocuklar da oluyor.' };
}

export const MemoDemo = memo(function MemoDemo() {
  const [withMemo, setWithMemo] = useState(false);
  const [withCallback, setWithCallback] = useState(false);
  const [run, setRun] = useState(0);
  const result = verdict(withMemo, withCallback);

  return (
    <div className="md-demo">
      <Directory key={`${run}-${withMemo}`} withMemo={withMemo} withCallback={withCallback} />
      <div className="md-side">
        <div className="md-switches">
          <button type="button" aria-pressed={withMemo} onClick={() => setWithMemo((value) => !value)}>
            <code>memo(Card)</code>
          </button>
          <button type="button" aria-pressed={withCallback} onClick={() => setWithCallback((value) => !value)}>
            <code>useCallback(onToggle)</code>
          </button>
        </div>
        <p className={`md-verdict is-${result.tone}`}>{result.text}</p>
        <button type="button" className="md-reset" onClick={() => setRun((value) => value + 1)}>
          Sayaçları sıfırla
        </button>
      </div>
    </div>
  );
});
