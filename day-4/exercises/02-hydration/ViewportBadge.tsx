'use client';

import { useIsMobile } from './useIsMobile';

// Ekran dar mı geniş mi? Sunucuda ekran yok; tarayıcıda var.
export function ViewportBadge() {
  const isMobile = useIsMobile();
  return <p>{isMobile ? 'Mobil görünüm' : 'Masaüstü görünüm'}</p>;
}
