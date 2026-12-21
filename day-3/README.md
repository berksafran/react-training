# 3. Gün: Hooks, State Yönetimi, Effect’ler ve Bileşen Kalıpları

Dünkü ekip dizini bugün büyüyor: değerleri nerede tutacağımıza karar veriyor, state’i bileşenler arasında paylaşıyor, effect hatalarını teşhis ediyor ve compound bileşen kalıbıyla bir sekme bileşeni kuruyoruz.

```bash
npm run day3          # tüm alıştırmalar, izleme modunda
npm run day3 -- 05    # yalnızca 05-context
npm run day3:lab      # günün uygulaması (localhost:5173)
npm run day3:lint     # ESLint, React hook kurallarıyla
npm run day3:format   # Prettier ile biçimlendirme
```

## Bugün nasıl çalışıyoruz?

- **Sabah bir kez `git pull`.** Günün bütün alıştırmaları bu çekimle geliyor, gün içinde başka bir şey çekmeye gerek yok.
- **01–08 alıştırmalarını birlikte çözüyoruz.** Kod projektörde, çözümü oda olarak buluyoruz ve testleri ekranda yeşile çeviriyoruz. Aynı alıştırmayı kendi bilgisayarınızda takip etmek isterseniz komutları aşağıda.
- **Günün son bloğu bir uygulama.** Dünkü ekip dizinine dört kontrol noktasında yeni özellikler ekliyoruz.
- **Çözümler gün sonunda** her alıştırmanın `solution/` klasörüne geliyor.

## Akış

| Saat        | Blok                                           | Alıştırmalar |
| ----------- | ---------------------------------------------- | ------------ |
| 09.00–10.30 | Hook temelleri: state, ref ve kurallar         | 01, 02, 03   |
| 10.45–12.30 | State yönetimi: yerel state’ten global store’a | 04, 05, 06   |
| 13.30–15.00 | `useEffect` tuzakları                          | 07, 08       |
| 15.15–17.00 | Uygulama: compound filtre ve favoriler         | 09-lab       |

## Alıştırmalar

### 01-counters: düz değişken, `useRef` ve `useState`

Üç küçük hata. Tıklanınca artmayan bir sayaç, Durdur’a basınca durmayan bir kronometre ve +3’e basınca yalnızca 1 artan bir sayaç. Her birinde soru aynı: bu değer ekranda görünüyor mu, render’lar arasında korunmalı mı?

### 02-immutable-updates: mutasyonsuz güncelleme

Bir üyenin yeteneklerini ve şehrini düzenleyen bir form. Eklenen yetenek listede görünmüyor, başka bir yere tıklayınca birden beliriyor. `updates.ts`’teki üç fonksiyon üyeyi yerinde değiştiriyor; hepsini yeni bir nesne döndürecek şekilde yeniden yazıyoruz.

### 03-use-toggle: ilk custom hook

İki bileşen aynı boolean state’i tekrar tekrar yazıyor. Bunu `useToggle` hook’una çıkarıyoruz. Tip testi, dönüş değerinin bir dizi değil sabit bir ikili olmasını istiyor: 1. günün `as const`’ı.

### 04-derive-state: türetilmiş veri

Arama sonucu ayrı bir state’te tutulup effect ile eşitleniyor: liste açılırken bir an boş görünüyor, her tuşta iki render oluyor. State’i ve effect’i kaldırıp sonucu render sırasında hesaplıyoruz. İpucu `npm run day3:lint` çıktısında.

### 05-context: prop drilling’den Context’e

Favoriler dört katman boyunca props ile aşağı taşınıyor, aradaki bileşenler onları hiç kullanmıyor. `FavoritesContext` ve `useFavorites` ile favorileri yalnızca ihtiyacı olan bileşenlere ulaştırıyoruz. Tip testi aradaki bileşenlerin artık favori taşımadığını kontrol ediyor.

### 06-reducer: `useReducer`

Favori işlemleri çoğalınca hepsini tek bir saf fonksiyonda topluyoruz. Testler React’siz, yalnızca fonksiyon üzerinde çalışıyor. Sonra bileşendeki `useState` ve üç fonksiyon `useReducer` ile değişiyor.

### 07-effect-bugs: effect hataları

Dört bileşen, dört hata. Güncellenmeyen bir sekme başlığı, sayfadan çıkınca durmayan bir saat, effect ile hesaplanan tam ad ve departman değişince fazladan düşen bir arama kaydı. Sonuncusunun çözümü `useEffectEvent`.

### 08-use-debounce: gecikmeli arama

Her harfte istek atan bir arama kutusu. `useDebounce` hook’unu yazıp kutuya bağlıyoruz. Testler sahte zamanlayıcıyla çalışıyor: 300 ms’nin geçmesini test belirliyor.

## Uygulama: 09-lab

```bash
npm run day3:lab        # tarayıcıda
npm run day3 -- cp1     # 1. kontrol noktasının testleri (cp2, cp3, cp4)
```

Başlangıç noktası dünkü lab’in çözümü: liste, kart ve detay paneli çalışıyor. Her kontrol noktasının kendi test dosyası var. Kod yazmaya başlamadan önce o kontrol noktasının testini okuyun ve altındaki soruyu konuşun: cevabı netleşince kod kısa sürüyor.

1. **Tabs (`cp1-tabs`):** `Tabs.tsx`’te compound bir `<Tabs>` bileşeni. `<Tabs.List>`, `<Tabs.Tab>` ve `<Tabs.Panel>` birbirine props geçmeden ortak bir Context üzerinden haberleşiyor. Doğru erişilebilirlik rolleri ve seçili sekme.
   - **Konuşun:** `<Tabs.Tab>`, seçili sekmenin kendisi olup olmadığını nereden biliyor? Seçili değer hangi bileşenin state’i olmalı?
2. **Departman sekmeleri (`cp2-filter`):** departman `<select>`’i yerine `<Tabs>`: “Tümü” ve her departman için bir sekme.
   - **Konuşun:** Seçili departman ve filtrelenmiş liste: hangisi state, hangisi türetilmiş veri? Sekme listesini elle mi yazarsınız, veriden mi üretirsiniz?
3. **Gecikmeli arama (`cp3-search`):** liste yazarken değil, kullanıcı 300 ms durduktan sonra süzülüyor. Input anında güncelleniyor.
   - **Konuşun:** Input’un gösterdiği değer ile listeyi süzen değer neden ayrı? Cleanup olmasaydı “ayşe” yazarken ne olurdu?
4. **Favoriler Context’te (`cp4-favorites`):** favoriler kartta ve detay panelinde aynı. Detay paneline “Favorilere ekle” butonu geliyor.
   - **Konuşun:** Favorilere hangi bileşenler ihtiyaç duyuyor, hangileri yalnızca aradan geçiriyor? Provider ağacın neresinde olmalı?

### Bonus: vakit kalırsa

- Favorileri bir Zustand store’una taşıyıp Context sürümüyle karşılaştırmak.
- Favorileri `sessionStorage` ile oturum boyunca saklayan bir custom hook.
- Sonuç sayısını ekran okuyuculara `aria-live` bölgesiyle duyurmak.
- Sekmeler arasında ok tuşlarıyla gezinmek.
- Profil detayındaki bölümler için compound bir `Accordion` bileşeni.
