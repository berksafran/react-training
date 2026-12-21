import { useState } from 'react';

/**
 * Hata bildirimi: "+1 doğru çalışıyor, ama +3'e basınca sayı yalnızca 1 artıyor."
 *
 * TODO: `count` bu render'ın fotoğrafı: üç satırın üçü de aynı değeri görüyor.
 * Önceki değere bağlı bir güncellemeyi, o anki değeri parametre olarak alan bir fonksiyonla yazın.
 */
export function Stepper() {
  const [count, setCount] = useState(0);

  const addOne = () => setCount(count + 1);

  const addThree = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  return (
    <div>
      <p role="status">Sayaç: {count}</p>
      <button type="button" onClick={addOne}>
        +1
      </button>
      <button type="button" onClick={addThree}>
        +3
      </button>
    </div>
  );
}
