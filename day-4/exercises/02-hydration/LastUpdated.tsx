'use client';

// Listenin ne zaman hazırlandığını gösteriyor. Sayfa önce sunucuda, birkaç yüz milisaniye sonra tarayıcıda çiziliyor:
// ikisi aynı saniyeyi görmüyor.
// TODO: Saat sunucuda ve tarayıcıda zorunlu olarak farklı. Bu farkın bilerek kabul edildiğini React'e söyleyin.
//       İpucu: yalnızca bu <time> öğesi için hydration uyarısını kapatan bir prop var.

export function LastUpdated() {
  return (
    <p>
      Son güncelleme: <time>{new Date().toLocaleTimeString('tr-TR')}</time>
    </p>
  );
}
