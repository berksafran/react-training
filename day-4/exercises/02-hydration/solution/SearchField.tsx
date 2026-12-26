'use client';

import { useId } from 'react';

export function SearchField() {
  // useId, bileşenin ağaçtaki yerinden üretilir: sunucuda ve tarayıcıda aynı çıkar.
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>Ekipte ara</label>
      <input id={id} type="search" />
    </div>
  );
}
