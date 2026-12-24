import { useState } from 'react';

export function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  // Önceki değerden hesaplıyoruz: aynı olayda iki kez çağrılsa da doğru sonuç verir.
  const toggle = () => setValue((current) => !current);
  // as const olmadan dönüş tipi (boolean | (() => void))[] olurdu: hangisinin hangisi olduğu kaybolur.
  return [value, toggle] as const;
}
