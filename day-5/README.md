# 5. Gün: Performans ve React 19

Son gün. Sabah yavaşlığı tahminle değil ölçerek bulmayı ve gereken yerde memoize etmeyi öğreniyoruz. Öğleden sonra React 19’un beklemeyi, hataları ve ekranlar arası geçişi daha az kodla çözen araçlarını kullanıyor, günün sonunda yavaşlamış bir ekip dizinini hızlandırıyor ve ilk testimizi kendimiz yazıyoruz.

```bash
npm install             # bir kez: React Compiler alıştırması için yeni bir paket var
npm run day5            # tüm alıştırmalar, izleme modunda
npm run day5 -- 04      # yalnızca 04-deferred-value
npm run day5:lab        # günün uygulaması (localhost:5173)
npm run day5:lint       # ESLint, React hook ve derleyici kurallarıyla
npm run day5:format     # Prettier ile biçimlendirme
```

## Bugün nasıl çalışıyoruz?

- **Sabah bir kez `git pull` ve `npm install`.** Günün bütün alıştırmaları bu çekimle geliyor.
- **Önce ölç.** İlk blokta React DevTools Profiler’ı kullanıyoruz; eklenti kurulu değilse sabah kurun. Testler de ölçüyor: memo alıştırmalarında her bileşenin kaç kez render olduğunu sayıyorlar.
- **03 alıştırmasını birlikte çözüyoruz**, diğerlerini herkes kendi bilgisayarında. Takılınca test adlarına ve dosyadaki TODO yorumuna bakın.
- **Günün son bloğu bir uygulama ve ilk testiniz.** Uygulamada dört şikâyeti dört kontrol noktasında çözüyoruz. 10. alıştırmada ise bileşen hazır, testini siz yazıyorsunuz.
- **Çözümler gün sonunda** her alıştırmanın `solution/` klasörüne geliyor.

## Akış

| Saat        | Blok                              | Alıştırmalar |
| ----------- | --------------------------------- | ------------ |
| 09.00–10.30 | Memoization: önce ölç             | 01, 02, 03   |
| 10.45–12.30 | React 19 (1): bekleme ve akıcılık | 04, 05, 06   |
| 13.30–15.00 | React 19 (2): daha az kod         | 07, 08       |
| 15.15–17.00 | Uygulama, test kültürü ve kapanış | 09-lab, 10   |

## Alıştırmalar

### 01-memo: `memo` ve `useCallback`

Bir not kutusu ve yirmi satırlık bir liste. Nota her harf yazıldığında bütün satırlar yeniden render oluyor. Önce satırı `memo` ile sarıyoruz ve testlerin hâlâ kırmızı olduğunu görüyoruz: satıra her render’da yeni bir fonksiyon gidiyor. `useCallback` ve önceki değerden hesaplayan bir güncellemeyle fonksiyonu sabitliyoruz.

### 02-use-memo: `useMemo`

Ekip istatistiklerini hesaplayan pahalı bir fonksiyon ve memo’lu bir grafik. “Kompakt görünüm” düğmesine her basışta istatistik baştan hesaplanıyor ve grafik yeniden çiziliyor. `useMemo` iki ayrı iş görüyor: pahalı hesabı tekrarlamamak ve grafiğe aynı diziyi vermek.

### 03-compiler: React Compiler

Bu klasör React Compiler ile derleniyor. Görev elle yazılmış bütün `memo` ve `useCallback`’leri silmek. Silince testler kırmızı: derleyici bileşeni derlemekten vazgeçmiş. Nedenini `npm run day5:lint` söylüyor.

### 04-deferred-value: `useDeferredValue`

Arama kutusunun altında yavaş bir liste. Liste her harfi beklettiği için yazarken harfler geç beliriyor. `useDeferredValue` ile input hemen güncelleniyor, liste arkadan geliyor ve beklerken soluk görünüyor.

### 05-optimistic: `useOptimistic`

Sunucuya kaydedilen bir favori yıldızı. Yıldız ancak sunucu cevap verince doluyor, hata olunca hiçbir şey söylemiyor. `useOptimistic` ile yıldız tıklandığı anda doluyor, hata olursa kendiliğinden eski hâline dönüyor ve bir uyarı çıkıyor.

### 06-action-state: `useActionState`

Davet e-postası gönderen bir düğme: gönderilen davet sayısı, son hata ve bekleme durumu üç ayrı yerde tutuluyor. Hepsini tek bir `useActionState` işlemine topluyoruz: her sonuç bir önceki durumdan hesaplanıyor.

### 07-use: `use()` ve Suspense

Bir Promise’i effect ve state ile bekleyen üye paneli. Hata yutulduğu için panel sonsuza kadar “Yükleniyor…” diyor. Paneli `use()` ile yazıyoruz; bekleme durumunu Suspense, hatayı hazır verilen ErrorBoundary üstleniyor.

### 08-less-code: React 19 ile daha az kod

Dört küçük, bağımsız parça: `forwardRef` yerine sıradan bir `ref` prop’u, temizlik döndüren bir callback ref, effect yerine bileşenin içinde `<title>` ve `<meta>`, ve sekme değişince notu kaybetmeyen `<Activity>`.

### 10-first-test: ilk testiniz

Çalışan, hazır bir arama bileşeni. Test dosyasında bir örnek test ve dört `it.todo` var: her birini gerçek bir teste çeviriyorsunuz. Sorgu seçerken kullanıcının gördüğünden başlayın: önce rol, sonra etiket, sonra metin. Her testi bir kez kırmızı görün: bileşende bir şeyi bozun, test yakalıyor mu?

### 11-bonus-rerender: re-render avı (birlikte)

```bash
npm run day5 -- 11      # testler
npm run day5:bonus      # tarayıcıda (localhost:5174)
```

React 19 kullanmadan, 2. ve 3. günde öğrendiklerimizle ve sabahki memo bloğuyla çözülen dört re-render sorunu. Her bileşen kaçıncı kez render olduğunu ekranda yazıyor: önce sorunu tarayıcıda görüyoruz, sonra düzeltip sayaçların sakinleştiğini izliyoruz.

1. **“Görünüm değişince işaretlediğim kişi kayboluyor.”** Satırların `key`’i her render’da değişiyor, React her seferinde satırları sıfırdan kuruyor.
2. **“Departman değiştirince liste iki kez çiziliyor.”** Görünen kişiler effect içinde hesaplanıp state’e yazılıyor. Onları render sırasında hesaplıyoruz.
3. **“Nota yazarken bütün pano yeniden çiziliyor.”** Notun state’i en üstte duruyor. Onu kullanan tek bileşene taşıyoruz.
4. **“Satır `memo` ile sarılı ama yine de render oluyor.”** Satıra her render’da yeni bir nesne gidiyor. Nesne yerine bir boolean geçiyoruz.

## Uygulama: 09-lab

```bash
npm run day5:lab        # tarayıcıda
npm run day5 -- cp1     # 1. kontrol noktasının testleri (cp2, cp3, cp4)
```

Üçüncü günün ekip dizini büyüdü: kartlar pahalı (her biri birkaç milisaniye sürüyor), favoriler ve üye ayrıntıları sahte bir sunucudan geliyor. Sunucu gecikiyor ve beş istekten birinde hata veriyor. Kullanıcılardan dört şikâyet geldi. Başlamadan önce Profiler’la “a” yazmayı kaydedin; her kontrol noktasından sonra aynı kaydı tekrar alın.

1. **“Bir kişiyi seçince bütün sayfa takılıyor.” (`cp1-memo`):** Kart `memo` ile sarılıyor. Aramaya yazınca listede kalan kartlar, bir kişiyi seçince de yalnızca eski ve yeni seçili kart yeniden render oluyor.
   - **Konuşun:** `onSelect`’i `useCallback`’siz bıraksak `memo` ne işe yarardı? Kart favorileri Context’ten okuyor: favori değişince hangi kartlar render olur?
2. **“Arama kutusuna yazarken harfler geç çıkıyor.” (`cp2-deferred`):** Liste `useDeferredValue` ile query’nin gecikmeli kopyasına göre süzülüyor. Liste geride kalınca saran div `aria-busy="true"` ve soluk.
   - **Konuşun:** Kişi sayısını hangi değere göre gösteriyorsunuz, input’takine mi listedekine mi? Neden?
3. **“Yıldıza basınca bir saniye bir şey olmuyor, bazen hiç dolmuyor.” (`cp3-optimistic`):** Favoriler `useOptimistic` ile tıklandığı anda değişiyor. Sunucu hata verirse favori geri dönüyor ve başlığın altında “Favori kaydedilemedi, tekrar deneyin.” çıkıyor.
   - **Konuşun:** Kart da detay paneli de aynı anda değişiyor. İyimser liste nerede duruyor, neden orada?
4. **“Hızlıca iki kişiye tıklayınca yanlış kişi kalıyor.” (`cp4-use`):** Ayrıntı paneli artık bir üye id’si değil, bir Promise alıyor ve `use()` ile okuyor. Promise kişiye tıklandığı anda oluşuyor. Bekleme Suspense’in (“Yükleniyor…”), hata ErrorBoundary’nin (“Ayrıntılar yüklenemedi.”). Hata sonrası başka biri seçilince panel yeniden çalışıyor.
   - **Konuşun:** Eski cevabın yeni kişinin üstüne yazamamasını ne sağlıyor? Dünkü `ignore` bayrağına neden gerek kalmadı?

### Bonus: vakit kalırsa

- Kartlardaki favori yıldızını da hızlandırmak: bir favori değişince yalnızca o kart render olsun. İpucu: kart Context yerine `isFavorite` ve `onToggle` prop’larını alsın.
- Lab’i React Compiler ile derleyip elle yazdığınız `memo` ve `useCallback`’leri silmek. Hangisi gerçekten gereksiz kaldı? Profiler’la ölçün.
- Ayrıntı panelini `<Activity>` ile sekmelere bölmek (Profil, Yetenekler): sekme değişince kaydırma konumu korunsun.
- Seçili kişiyi adreste tutmak (`?member=m05`): sayfa yenilenince panel aynı kişiyle açılsın.
- Kendi lab’inizdeki bir davranış için test yazmak: örneğin boş durumdaki “Filtreleri temizle” düğmesi.
