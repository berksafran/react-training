import { useState } from 'react';

export function Stepper() {
  const [count, setCount] = useState(0);

  const addOne = () => setCount((value) => value + 1);

  // Her fonksiyon bir öncekinin bıraktığı değeri alır, üç çağrı üst üste eklenir.
  const addThree = () => {
    setCount((value) => value + 1);
    setCount((value) => value + 1);
    setCount((value) => value + 1);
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
