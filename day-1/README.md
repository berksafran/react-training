# 1. Gün: Modern JavaScript, Fonksiyonel Programlama ve Strict TypeScript

Bugün React yok. Ekip dizininin verisini işleyen, tipli ve test edilmiş fonksiyonları yazıyoruz. Yarın bu fonksiyonları React bileşenlerinin içinde kullanacağız.

```bash
npm run day1          # tüm alıştırmalar, izleme modunda
npm run day1 -- 02    # yalnızca 02-closures
```

## Akış

| Saat | Blok | Alıştırmalar |
| --- | --- | --- |
| 09.00–10.30 | Modern JavaScript, referanslar ve closure’lar | 01, 02, 03 |
| 10.45–12.30 | Fonksiyonel veri işleme ve async JavaScript | 04, 05, 06 |
| 13.30–15.00 | Strict TypeScript ve güvenli tip daraltma | 07, 08, 09 |
| 15.15–17.00 | Lab: eski bir veri modülünü dönüştürme | 10, bonus: 11 |

## Alıştırmalar

### 01-references: referanslar ve mutasyon

Hiçbir fonksiyon aldığı nesneyi değiştirmemeli, yeni bir nesne döndürmeli. Testler girdiyi `Object.freeze` ile dondurur. Bir mutasyon olursa anında `Cannot assign to read only property` hatası alırsınız. `renameMember` bu hatayla başlıyor: ilk işiniz onu düzeltmek.

### 02-closures: closure’lar

Gizli bir sayaç, birbirinden bağımsız id üreteçleri ve yalnızca bir kez çalışan bir fonksiyon. Son görev bir hata düzeltmesi: döngüde `var` kullanıldığı için zamanlayıcılar hep aynı değeri yazdırıyor.

### 03-modern-syntax: modern sözdizimi

`?.` ve `??`, destructuring, spread ve rest. `getPageSize` ile `displayName` arasındaki fark önemli: birinde `??`, diğerinde `||` doğru.

### 04-array-methods: ekip verisi üzerinde fonksiyonel işlemler

Klasördeki `team.json` üzerinde `filter`, `map`, `find`, `some`, `every`, `reduce`, `toSorted`, `toSpliced` ve `with`. Arama ve sıralama Türkçe harflerle doğru çalışmalı: "ilker" araması "İlker"i bulmalı, "Çağla" "Cem"den sonra gelmeli.

### 05-async: Promise, fetch ve hata yönetimi

`fetchJson` 404 ve 500 durumlarında `HttpError` fırlatmalı. `getMemberProfile` iki isteği paralel atmalı. Test süreyi ölçer, sıralı yazılmış bir çözüm kırmızı kalır. `getMemberSafe` hiçbir zaman hata fırlatmamalı.

### 06-mini-app: React’siz ekip listesi

```bash
npm run day1:app
```

`visible-members.js` formun durumuna göre gösterilecek listeyi üretiyor: `filter`, `toSorted` ve Türkçe karşılaştırma. Bu alıştırma 04 ve 05’e bağlı değil, onlar bitmemiş olsa da çalışır. `main.js` hazır ve okumaya değer: DOM’u elle güncelleyen kod bu. Yarın React bu kısmı devralacak.

### 07-types: tip modelleri

`unknown` yazılan tiplerin yerine doğru tipler geliyor: `Pick`, `Omit`, `Partial`, intersection ve generic `ApiResponse<T>`. Tip testleri `models.test-d.ts` dosyasında.

### 08-generics: generics

`generics.ts` içindeki yedi adımı sırayla yapalım. Gövdeler hazır, adımlar kolaydan zora ilerliyor. Her adımda `any` yerine tip parametresi kullanıp `npm run day1 -- 08` ile tip testlerini kontrol edelim.

1. `identity` ile girdi tipini dönüşte koruyalım.
2. `first` ile ilk elemanın tipini ve boş dizi ihtimalini gösterelim.
3. `pair` ile iki bağımsız tip parametresini birlikte kullanalım.
4. `ApiResponse<T>` ile farklı tiplerde veri taşıyan bir yanıt tanımlayalım.
5. `makeResponse` ile çağrıdan çıkarılan veri tipini `ApiResponse<T>` içinde koruyalım.
6. `findById` ile `T extends { id: string }` kısıtını deneyelim: id'si olmayan kayıtlar reddedilsin, dönüş tipi kaydın kendi tipi kalsın.
7. `getProperty` ile `K extends keyof T` kullanalım: yalnızca nesnede olan anahtarlar kabul edilsin, dönüş tipi o alanın tipi olsun.

### 09-narrowing: tip daraltma

`typeof`, `instanceof`, `in`, bir `isMember` type guard’ı, `never` ile eksiksiz `switch` ve `RequestState` discriminated union’ı. `roleLabel` bitince küçük bir deney: `shared/team.ts` dosyasında `Role` tipine yeni bir değer eklenince derleyici neyi gösteriyor? Deneyden sonra değişiklik geri alınır.

### 10-lab: eski modülü dönüştürme

`legacy/team-legacy.js` yıllardır çalışan bir modül: `var`, mutasyon, sessizce yutulan hatalar. `team.ts` aynı işi strict, saf ve tipli olarak yeniden yapacak. Girdi klasördeki `team-raw.json`: bozuk kayıtları içerir. İstenen davranışın tamamı `team.test.ts` dosyasında; işe oradan başlamak en kolayı.

```bash
npm run day1:legacy-lint   # linter eski modül hakkında ne düşünüyor?
npm run day1:lint          # sizin kodunuz temiz mi?
```

### 11-bonus: vakit kalırsa

Her alıştırmayı kendi dosyasında yapalım. Bonus testlerini birlikte çalıştırmak için `npm run day1 -- 11-bonus` komutunu kullanalım.

- `groupBy.ts` — `reduce` ile gruplayıp sonucu `Object.groupBy` ile karşılaştıralım.
- `debounce.ts` — Peş peşe çağrıları son argümanlarla tek çağrıya indirelim.
- `cloneMember.ts` — `structuredClone` ile üye nesnesini derin kopyalayalım.
- `departmentColors.ts` — `as const` ve `satisfies` ile her departmana bir renk verelim.
- `fetchWithTimeout.ts` — `AbortController` veya `AbortSignal.timeout` ile yavaş isteği iptal edelim.
- `parseMembers.ts` — Zod şemasını tanımlayıp geçerli üye kayıtlarını seçelim.
