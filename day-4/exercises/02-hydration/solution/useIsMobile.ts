import { useSyncExternalStore } from 'react';

function subscribe(onChange: () => void) {
  window.addEventListener('resize', onChange);
  return () => window.removeEventListener('resize', onChange);
}

export function useIsMobile(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.innerWidth < 768,
    // Sunucu ekranı bilemez. Hydration da bu değerle yapılır, hemen ardından React tarayıcıdaki değere geçer.
    () => false,
  );
}
