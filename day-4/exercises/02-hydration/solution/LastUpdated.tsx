'use client';

export function LastUpdated() {
  return (
    <p>
      Son güncelleme: {/* Saat zorunlu olarak farklı: React sunucudaki metni korur ve yalnızca bu öğe için uyarmaz. */}
      <time suppressHydrationWarning>{new Date().toLocaleTimeString('tr-TR')}</time>
    </p>
  );
}
