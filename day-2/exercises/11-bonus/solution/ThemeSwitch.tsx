import papyrusTheme from '@motif-ui/react/themes/papyrus.css?url';
import { useState } from 'react';

type Theme = 'default' | 'papyrus';

/**
 * Varsayılan tema main.tsx'te bir kez import ediliyor. Papyrus, aynı token'ları yeniden tanımlayan ikinci
 * bir stil dosyası; varsayılandan sonra yüklendiği için onun değerleri kazanır. Kaldırınca varsayılan geri gelir.
 */
export function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>('default');

  return (
    <div role="group" aria-label="Tema">
      {theme === 'papyrus' && <link rel="stylesheet" href={papyrusTheme} data-motif-theme="papyrus" />}
      <button type="button" aria-pressed={theme === 'default'} onClick={() => setTheme('default')}>
        Varsayılan
      </button>
      <button type="button" aria-pressed={theme === 'papyrus'} onClick={() => setTheme('papyrus')}>
        Papyrus
      </button>
    </div>
  );
}
