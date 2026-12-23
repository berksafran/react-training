# Kurumsal React Eğitimi

Beş gün boyunca tek bir uygulamayı, bir **ekip dizinini** adım adım büyüteceğiz. Bu repo eğitimde gereken her şeyi içeriyor: alıştırmalar, testler, örnek veri ve yerel bir mock API. Her günün akışı ve alıştırmaları o günün README'sinde: [1. gün](day-1/README.md), [2. gün](day-2/README.md), [3. gün](day-3/README.md), [4. gün](day-4/README.md).

## Eğitimden önce

İlk saatin kurulumla geçmemesi için bu adımların eğitim gününden önce tamamlanmış olması gerekiyor.

1. **Node.js 22.13 veya üzeri.** `nvm` kullanılıyorsa repo klasöründe `nvm install` ve `nvm use` yeterli.
2. **Repo ve bağımlılıklar:**

   ```bash
   git clone https://github.com/berksafran/react-training.git
   cd react-training
   npm install
   ```

3. **Ortam kontrolü:**

   ```bash
   npm run doctor
   ```

   Tüm satırlar ✓ ise ortam hazır. ✗ olan bir satırın altında ne yapılacağı yazıyor. Sorun çözülmezse komutun çıktısını bize iletmeniz yeterli.

4. **React Developer Tools** eklentisi ([Chrome ve Edge](https://chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi), [Firefox](https://addons.mozilla.org/firefox/addon/react-devtools/)). 2. günden itibaren render'ları ve performansı bu eklentiyle inceleyeceğiz. 2. günün ilk render alıştırması eklentisiz de yapılabilir (uygulamanın kendi render göstergesi var), ama sonraki günler için kurulu olması iyi olur.

Beş günün bütün paketleri bu kurulumla geliyor; eğitim sırasında yeniden `npm install` gerekmiyor.

## Komutlar

| Komut | Ne yapar |
| --- | --- |
| `npm run doctor` | Node, bağımlılıklar, portlar ve mock API kontrolü |
| `npm run api` | Mock API’yi başlatır (localhost:4000) |
| `npm run day1` | 1. günün alıştırma testlerini izleme modunda çalıştırır |
| `npm run day1 -- 04` | Yalnızca adında `04` geçen alıştırmayı çalıştırır |
| `npm run day1:app` | 1. günün mini uygulamasını açar (localhost:5173) |
| `npm run day1:lint` | Kodu ekip standartlarına göre kontrol eder |
| `npm run day2` | 2. günün alıştırma testlerini izleme modunda çalıştırır |
| `npm run day2:app` | Hazır React örneğini açar |
| `npm run day2:lab` | 2. günün lab uygulamasını açar |
| `npm run day2:lint` | Kodu ekip standartlarına ve React hook kurallarına göre kontrol eder |
| `npm run day2:format` | 2. günün alıştırmalarını Prettier ile biçimlendirir |
| `npm run day3` | 3. günün alıştırma testlerini izleme modunda çalıştırır |
| `npm run day3:lab` | 3. günün lab uygulamasını açar |
| `npm run day3:lint` | Kodu ekip standartlarına ve React hook kurallarına göre kontrol eder |
| `npm run day3:format` | 3. günün alıştırmalarını Prettier ile biçimlendirir |
| `npm run day4` | 4. günün alıştırma testlerini izleme modunda çalıştırır |
| `npm run day4:lab` | 4. günün Next.js uygulamasını mock API ile birlikte açar (localhost:3000) |
| `npm run day4:lint` | Kodu ekip standartlarına ve React hook kurallarına göre kontrol eder |
| `npm run day4:format` | 4. günün alıştırmalarını Prettier ile biçimlendirir |

Çözümler geldikten sonra:

| Komut | Ne yapar |
| --- | --- |
| `npm run day1:solutions` | Aynı testleri 1. günün çözümleri üzerinde çalıştırır |
| `npm run day1:app:solution` | Mini uygulamanın çözümünü açar |
| `npm run day2:solutions` | Aynı testleri 2. günün çözümleri üzerinde çalıştırır |
| `npm run day2:lab:solution` | 2. gün lab'inin çözümünü açar |
| `npm run day3:solutions` | Aynı testleri 3. günün çözümleri üzerinde çalıştırır |
| `npm run day3:lab:solution` | 3. gün lab'inin çözümünü açar |
| `npm run day4:solutions` | Aynı testleri 4. günün çözümleri üzerinde çalıştırır |
| `npm run day4:lab:solution` | 4. gün lab'inin çözümünü açar |

## Repo yapısı

```
api/                 yerel mock API; dış servislere bağımlılık yok
data/                mock API'nin sunduğu ekip verisi
day-1/
  README.md          günün akışı ve alıştırmaları
  exercises/
    01-references/   üzerinde çalışılan dosya ve testi
      solution/      çözüm: gün sonunda git pull ile gelir
    …
  shared/            günler boyunca kullanılan ortak tipler
day-2/
  README.md
  app/               hazır React örneği
  exercises/
  shared/
scripts/             ortam kontrolü (doctor) ve çözüm testlerinin hazırlığı
```

## Alıştırmalar nasıl çalışır

Her alıştırma klasöründe üzerinde çalışılacak dosyalar ve onların testleri var. Ne yapılacağı dosyadaki yorumlarda, beklenen davranış test adlarında yazıyor; test adları Türkçe. Veri kullanan bir alıştırmanın JSON dosyası da kendi klasöründe.

`npm run day1` testleri izleme modunda başlatır: her kayıtta testler yeniden çalışır. Amaç kırmızıdan yeşile geçmek.

`*.test-d.ts` uzantılı dosyalar **tip testleridir**. Kodu çalıştırmazlar, TypeScript derleyicisiyle tiplerin doğru olup olmadığını kontrol ederler.

Çözümler her gün sonunda `git pull` ile her alıştırmanın içindeki `solution/` klasörüne gelir; kendi dosyanızla yan yana karşılaştırılabilir. Var olan dosyalara dokunulmadığı için `git pull` çakışma çıkarmaz, yazdığınız kodu commit etmeniz de gerekmez.

## Mock API

Her adres iki ek parametre kabul eder. Bu sayede gerçek hayattaki yavaşlık ve hata durumları denenebilir:

- `?delay=1500` yanıtı 1,5 saniye geciktirir.
- `?fail=500` verilen HTTP durum koduyla hata döndürür.

| Adres | İçerik |
| --- | --- |
| `GET /api/members` | Ekip listesi (`?department=Frontend` ve isimle `?q=ayşe` ile süzülebilir) |
| `GET /api/members/:id` | Tek bir üye |
| `GET /api/members/:id/projects` | Üyenin projeleri |
| `GET /api/departments` | Departmanlar |
| `GET /api/raw/members` | Doğrulanmamış, bozuk kayıtlar içeren ham veri |
