/**
 * Hata bildirimi: "Butona basıyorum, sayı hep 0 kalıyor."
 *
 * TODO: Değer değişiyor ama ekran değişmiyor. React ekranı ne zaman yeniden çizer?
 * Düz bir değişkeni, değişince ekranı da güncelleyen bir şeyle değiştirin.
 */
export function ClickCounter() {
  let count = 0;

  return (
    <button type="button" onClick={() => (count = count + 1)}>
      {count} tıklama
    </button>
  );
}
