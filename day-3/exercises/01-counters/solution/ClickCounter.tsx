import { useState } from 'react';

export function ClickCounter() {
  // Düz değişken her render'da 0'dan başlar. State render'lar arasında korunur,
  // onu değiştirmek React'ten yeniden render istemektir.
  const [count, setCount] = useState(0);

  return (
    <button type="button" onClick={() => setCount((value) => value + 1)}>
      {count} tıklama
    </button>
  );
}
