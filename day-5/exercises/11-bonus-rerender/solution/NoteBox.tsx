import { useState } from 'react';

/** Çözüm: not state'i onu kullanan tek bileşende. Yazmak yalnızca NoteBox'ı render ediyor. */
export function NoteBox() {
  const [note, setNote] = useState('');

  return (
    <label className="field note">
      Ekip notu
      <textarea value={note} onChange={(event) => setNote(event.target.value)} />
    </label>
  );
}
