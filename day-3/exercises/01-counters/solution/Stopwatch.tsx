import { useRef, useState } from 'react';

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  // Ekranda görünmüyor, değişince render gerekmiyor; yalnızca render'lar arasında korunmalı.
  const intervalId = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const start = () => {
    setIsRunning(true);
    intervalId.current = setInterval(() => setSeconds((value) => value + 1), 1000);
  };

  const stop = () => {
    setIsRunning(false);
    clearInterval(intervalId.current);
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
