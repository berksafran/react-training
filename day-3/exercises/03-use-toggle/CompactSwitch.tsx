import { useState } from 'react';

export function CompactSwitch() {
  const [isCompact, setIsCompact] = useState(true);
  const toggle = () => setIsCompact((value) => !value);

  return (
    <button type="button" role="switch" aria-checked={isCompact} onClick={toggle}>
      Kompakt görünüm
    </button>
  );
}
