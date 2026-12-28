/**
 * Ekip notu.
 *
 * 3. adım: Şu an değeri ve değiştirme fonksiyonunu panodan alıyor. State'i buraya taşıyınca props'a
 * ihtiyacı kalmayacak.
 */
export function NoteBox({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="field note">
      Ekip notu
      <textarea value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
