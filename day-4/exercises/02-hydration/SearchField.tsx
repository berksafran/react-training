'use client';

// Etiket input'a id ile bağlı: etikete tıklayınca input odaklanıyor, ekran okuyucu alanın adını okuyor.
// TODO: Rastgele id sunucuda bir, tarayıcıda başka bir sayı. İki tarafta aynı çıkan bir id üretin.
//       İpucu: 2. günün sonunda gördüğümüz bir React hook'u.

export function SearchField() {
  const id = `search-${Math.random().toString(36).slice(2)}`;

  return (
    <div>
      <label htmlFor={id}>Ekipte ara</label>
      <input id={id} type="search" />
    </div>
  );
}
