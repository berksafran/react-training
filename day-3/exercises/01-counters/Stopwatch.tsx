import { useState } from 'react';

/**
 * Hata bildirimi: "Kronometre başlıyor ama Durdur'a basınca durmuyor."
 *
 * TODO: Zamanlayıcının kimliği (interval id) `let` ile tutuluyor. Her saniye state değişiyor,
 * bileşen yeniden çalışıyor ve `let intervalId` her seferinde baştan tanımlanıyor.
 * Durdur'a basıldığında elimizdeki id artık başlatılan zamanlayıcının id'si değil.
 *
 * Bu değer ekranda görünmüyor: değişince yeniden çizim gerekmiyor, ama render'lar arasında
 * korunması gerekiyor. Hangi hook tam olarak bunu yapar?
 */
export function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  let intervalId: ReturnType<typeof setInterval> | undefined;

  const start = () => {
    setIsRunning(true);
    intervalId = setInterval(() => setSeconds((value) => value + 1), 1000);
  };

  const stop = () => {
    setIsRunning(false);
    clearInterval(intervalId);
  };

  return (
    <div>
      <p role="timer">{seconds} sn</p>
      <button type="button" onClick={start} disabled={isRunning}>
        Başlat
      </button>
      <button type="button" onClick={stop} disabled={!isRunning}>
        Durdur
      </button>
    </div>
  );
}
