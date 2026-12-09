# 2. Gün: React’in Çalışma Modeli, Bileşenler ve Tasarım Sistemi

Dünkü fonksiyonlar bugün ekranda. Ekip dizininin ilk ekranını tipli React bileşenleriyle kuruyoruz: ne zaman render olduğunu görüyor, bileşenleri bölüyor, SCSS Modules ve MotifUI ile stillendiriyoruz.

```bash
npm run day2          # tüm alıştırmalar, izleme modunda
npm run day2 -- 03    # yalnızca 03-member-card
npm run day2:app      # hazır React örneği
npm run day2:lint     # ESLint, React hook kurallarıyla
npm run day2:format   # Prettier ile biçimlendirme
```

Testler bileşenleri gerçek bir tarayıcı yerine jsdom içinde çizer ve React Testing Library ile kullanıcı gibi sorgular: rolüyle, etiketiyle, görünen metniyle. Kırmızı bir testte ilk bakılacak yer mesajdaki rol ve ad: çoğu zaman eksik olan bir `aria-label` veya yanlış bir etikettir.

## Akış

| Saat        | Blok                               | Alıştırmalar   |
| ----------- | ---------------------------------- | -------------- |
| 09.00–10.30 | SPA nedir? React’in çalışma modeli | 01, 02         |
| 10.45–12.30 | Bileşen tasarımı ve tipli props    | 03, 04, 05, 06 |
| 13.30–15.00 | Styling, erişilebilirlik ve `ref`  | 07, 08, 09     |
| 15.15–17.00 | Lab: ekip üyesi listesi            | 10, bonus: 11  |

## Hazır örnek: `day-2/app`

```bash
npm run day2:app
```

Arama, kompakt görünüm, favori yıldızı ve üye sayfası olan küçük bir SPA. Başka sayfaya geçince adres çubuğu değişir ama tarayıcı sayfayı yeniden yüklemez, React yalnızca değişen kısmı çizer. Kodu okumak da değiştirmek de serbest. 02’de bu uygulamayı kullanacağız.

## Alıştırmalar

### 01-jsx: dünkü listeyi JSX ile yazmak

1. gündeki mini uygulama listeyi DOM’u elle değiştirerek çiziyordu. Bu alıştırmada aynı kart ve liste JSX ile yazılıyor. Eski kod dosyada yorum olarak duruyor, ikisi yan yana okunabilir. Pasif kişinin kartı soluk görünmeli, şehri olmayan kişide "Şehir yok" yazmalı.

### 02-render-predict: hangi bileşen yeniden render olur?

Testi yok. Dört senaryoda önce tahmin, sonra uygulamanın kendi “Render’ları göster” kutusuyla ya da React DevTools’un render vurgulamasıyla kontrol. Ayrıntılar klasördeki `README.md` dosyasında.

### 03-member-card: tipli props ve children

Üç bileşen: alt kısmına istediğiniz içeriği koyabildiğiniz bir üye kartı, simgesi ve başlığı olan bir panel, bir arama formu. `children` için `ReactNode`, simge için `ReactElement` neden farklı? Tip testleri `components.test-d.ts` dosyasında.

### 04-conditional: koşullu gösterim

`TeamSummary` boş listede ekrana `0` basıyor: neden? `RequestView` ise yükleniyor, hata, boş ve başarılı durumlarının hepsini göstermeli. Dünkü `never` kontrolü burada da işinize yarar.

### 05-keys: `key` hatası

Her kişinin yanına not yazılabilen bir liste. Bir nota bir şey yazıp listeyi ters sıralayınca not yanlış kişide kalıyor. Hatanın nedenini bulup düzeltmek bu alıştırmanın konusu.

### 06-state: ilk state

Favori butonu tıklanınca değişmiyor, detay paneli de açılmıyor. İpucu `npm run day2:lint` çıktısında: linter sorunun ne olduğunu zaten söylüyor.

Bonus: `StarToggle` ve `FavoriteList`. Çocuk bileşen tıklamayı `onToggle` callback’iyle ebeveyne iletiyor, favori listesi ve “Favorileri temizle” butonu ebeveynde duruyor. State neden yıldızların içinde değil de bir üstte? Testler `lifting.test.tsx` dosyasında.

### 07-scss-modules: profil kartı

Kart, global sınıf adları yerine bir SCSS modülüyle stilleniyor. Renkler ve boşluklar `design/` klasöründeki token’lardan, odak çerçevesi oradaki mixin’den geliyor. Ekip kuralları: `@import` yok, `!important` yok, nesting yalnızca durumlar için.

### 08-motif: departman etiketi

Departman MotifUI’nin `Chip` bileşeniyle gösteriliyor, her departmanın kendi rengi var. Ardından `department-tag.css` dosyasındaki `!important` dolu override `@layer` ile yeniden yazılıyor. Chip’in prop’ları [MotifUI dokümantasyonunda](https://docs.motif-ui.com/).

### 09-focus: `ref` ve odak

`SearchField` hâlâ eski `forwardRef` düzeniyle yazılmış, etiketi de input’a bağlı değil. Hedef React 19 yazımı. Ardından "Temizle" butonu metni silmeli ve odağı arama kutusuna geri vermeli.

### 10-lab: ekip dizini

```bash
npm run day2:lab
```

Günün bütün konuları tek ekranda birleşiyor. İstenen davranışın tamamı `TeamDirectory.test.tsx` dosyasında; işe oradan başlamak en kolayı.

- İsme göre arama (Türkçe harflerle) ve departman filtresi
- Kimse kalmazsa boş durum ve "Filtreleri temizle" butonu
- Kişinin adına tıklayınca, ya da klavyeyle Enter’a basınca, sağ panelde ayrıntıları
- Favoriler ve favori sayısı (hiç favori yokken sayı görünmesin)
- MotifUI `Chip` ile departman etiketi, SCSS modülüyle kart stili
- Konsolda `key` uyarısı olmasın

### 11-bonus: vakit kalırsa

İskelet liste (önce kendi bileşeniniz, sonra MotifUI `Skeleton`), departman token’ından renk alan baş harf avatarı ve MotifUI’nin `papyrus` temasına geçen bir tema düğmesi.
