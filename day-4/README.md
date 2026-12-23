# 4. Gün: Next.js, App Router ve Veri

Dünkü ekip dizini bir SPA'ydı: tarayıcı boş bir sayfa alıyor, veriyi sonra çekiyordu. Bugün aynı uygulamayı Next.js'e taşıyoruz: sayfalar sunucuda verisiyle birlikte hazırlanıyor, adresler paylaşılabiliyor, bekleme ve hata durumları kendi yerlerini buluyor.

```bash
npm run day4          # tüm alıştırmalar, izleme modunda
npm run day4 -- 05    # yalnızca 05-race
npm run day4:lab      # günün uygulaması ve mock API birlikte (localhost:3000)
npm run day4:lint     # ESLint, React hook kurallarıyla
npm run day4:format   # Prettier ile biçimlendirme
```

## Bugün nasıl çalışıyoruz?

- **Sabah bir kez `git pull`.** Günün bütün alıştırmaları bu çekimle geliyor.
- **01–08 alıştırmalarını birlikte çözüyoruz.** Next sayfaları testlerde düz fonksiyon gibi çağrılıyor: Next'i çalıştırmadan testler yeşile dönüyor.
- **Günün son bloğu bir uygulama.** Dünkü ekip dizinini gerçek bir Next.js uygulamasına dört kontrol noktasında dönüştürüyoruz.
- **Çözümler gün sonunda** her alıştırmanın `solution/` klasörüne geliyor.

## Akış

| Saat        | Blok                                               | Alıştırmalar   |
| ----------- | -------------------------------------------------- | -------------- |
| 09.00–10.30 | Next.js'e giriş ve App Router                      | 01, 02         |
| 10.45–12.30 | Server/Client sınırı ve servis katmanı             | 03, 04, 05, 06 |
| 13.30–15.00 | Next.js'te veri: adres çubuğu ve bekleme durumları | 07, 08         |
| 15.15–17.00 | Uygulama: liste, detay ve adres çubuğu             | 09-lab         |

## Alıştırmalar

### 01-routes: sayfalar ve dinamik rota

Next'te adres, klasör yapısıdır: `app/members/page.tsx` → `/members`, `app/members/[id]/page.tsx` → `/members/m01`. Listedeki isimleri `<Link>` ile detay sayfasına bağlıyor, detay sayfasında adresteki üyeyi gösteriyoruz. Böyle bir üye yoksa `notFound()`.

### 02-hydration: sunucu ve tarayıcı aynı şeyi çizmeli

Sunucunun ürettiği HTML ile tarayıcının ilk çizimi farklıysa React bunu “hydration hatası” olarak bildirir. Üç bileşen, üç farklı sebep: saat, ekran genişliği ve rastgele bir id. Her birinin çözümü başka bir araç. İpucu `npm run day4:lint` çıktısında.

### 03-server-client: sınırı doğru çizmek

Tek bir favori butonu yüzünden bütün profil sayfası `'use client'` olmuş. Butonu kendi dosyasına taşıyıp sayfayı veriyi kendisi okuyan bir Server Component yapıyoruz.

### 04-services: tipli servis katmanı

Sayfalar API adresini, hata kodlarını ve JSON'u bilmesin: hepsi `members.ts`'te. Departmana göre süzme (Türkçe harflerle), 404'te `null`, diğer hatalarda durumu ve mesajı taşıyan bir `ApiError`. Testler mock API'nin kendine ait bir kopyasıyla konuşuyor.

### 05-race: race condition'sız arama

Hızlı yazınca yanıtlar karışık sırayla dönüyor ve ekranda yanlış liste kalıyor. `AbortController` ile eski isteği iptal ediyoruz. Testlerde ağın yerine, hangi cevabın önce geleceğine testin karar verdiği sahte bir `fetch` var.

### 06-route-handler: sunucuda doğrulama ve tipli hata

`app/api/search/route.ts`: Next uygulamasının içinde küçük bir API. Adres çubuğuna herkes her şeyi yazabilir: geçersiz arama ve bilinmeyen departman, alanı ve mesajı söyleyen tipli bir 400 yanıtı alıyor. Tip testi hata gövdesinin tipini kontrol ediyor.

### 07-search-params: filtre adreste

Filtreler bir bileşenin state'indeyken sayfa yenilenince ya da bağlantı paylaşılınca kayboluyor. Filtreleri adrese yazıyoruz: sayfa `searchParams`'ı okuyup listeyi süzüyor, filtre bileşeni `router.replace` ile adresi güncelliyor.

### 08-loading-error: bekleme, hata ve bulunamadı

Next bazı dosyaları adlarından tanır: `loading.tsx` veri beklenirken, `error.tsx` bir hata fırlatılınca, `not-found.tsx` da `notFound()` çağrılınca gösterilir. Üçünü de yazıyoruz; hata ekranı teknik ayrıntı göstermiyor, “Tekrar dene” ile sayfayı yeniden istiyor.

## Uygulama: 09-lab

```bash
npm run day4:lab                    # uygulama ve mock API birlikte (localhost:3000)
npm run day4:lab -- --delay=1500    # her istek 1,5 saniye gecikir: bekleme ekranını görmek için
npm run day4:lab -- --fail=500      # her istek hata döner: hata ekranını görmek için
npm run day4 -- cp1                 # 1. kontrol noktasının testleri (cp2, cp3, cp4)
```

Başlangıç noktası dünkü ekip dizininin Next.js'e kopyalanmış hali, ama hâlâ bir SPA gibi çalışıyor: liste sayfası `'use client'`, veri tarayıcıda effect ile çekiliyor. Sayfanın kaynağına bakın (Ctrl+U ya da Cmd+Option+U): listede tek bir isim yok. Kod yazmaya başlamadan önce kontrol noktasının testini okuyun ve altındaki soruyu konuşun.

1. **Detay rotası (`cp1-detail`):** `app/members/[id]/page.tsx`'te üyenin sayfası: bilgileri, projeleri, favori butonu ve listeye dönüş. Karttaki isim bu sayfaya bağlanıyor.
   - **Konuşun:** Üye ve projeleri iki ayrı istek. Biri ötekini beklemeli mi? Olmayan bir üyenin adresi açılınca kullanıcı ne görmeli?
2. **Liste sunucuda (`cp2-server-list`):** Liste sayfası bir Server Component: veri sunucuda, servis katmanıyla çekiliyor. Tarayıcıya yalnızca favori butonu gidiyor.
   - **Konuşun:** Hangi bileşenler tarayıcıda çalışmak zorunda, hangileri değil? Filtrelerin state'i artık nerede yaşayabilir?
   - Filtreler 3. kontrol noktasına kadar sayfadan kalkıyor: liste sunucuya geçti, filtreler henüz adrese geçmedi.
3. **Filtreler adreste (`cp3-url-filters`):** Arama ve departman adreste: `/members?department=Frontend&q=ay`. Sayfa onları okuyup servis katmanına veriyor, süzme işini API yapıyor.
   - **Konuşun:** Bir arkadaşınıza “Frontend'de adında ay geçenler” listesini nasıl gönderirsiniz? `push` mu `replace` mi: geri tuşu ne yapmalı?
4. **Bekleme, hata ve bulunamadı (`cp4-states`):** `app/members/loading.tsx`, `app/members/error.tsx` ve `app/members/[id]/not-found.tsx` dosyalarını siz oluşturuyorsunuz. Sınıflar `members.module.scss`'te hazır. Tarayıcıda görmek için uygulamayı `--delay=1500` ya da `--fail=500` ile başlatın.
   - **Konuşun:** Hata ekranında hatanın kendi mesajını göstermek neden kötü bir fikir? “Tekrar dene” neyi tekrar ediyor?

### Bonus: vakit kalırsa

- Arama kutusu her harfte adresi değiştiriyor, her harf sunucuya bir istek demek. 3. günün `useDebounce`'unu araya koyun.
- Detay sayfasında projeleri ayrı bir bileşene alıp `<Suspense>` ile sarın: üye bilgisi hemen, projeler hazır olunca gelsin. `--delay=1500` ile farkı görün.
- Detay sayfasına `generateMetadata` ekleyin: sekme başlığında üyenin adı yazsın.
- Liste boşken “Filtreleri temizle” bağlantısı: `/members`'a giden bir `<Link>` yeter.
