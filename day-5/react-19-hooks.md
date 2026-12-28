# React 19 hook'ları: örneklerle

Bu not, 5. günde konuştuğumuz hook'ları günlük örneklerle anlatıyor. Her örnek aynı sırayla ilerliyor: durum ne, sorun ne, çözüm ne, ne değişti. Kodlar React 19.2 ve üstü içindir.

| Hook                                    | Geldiği sürüm            | Bir cümlede                                                                    |
| --------------------------------------- | ------------------------ | ------------------------------------------------------------------------------ |
| [`useTransition`](#usetransition)       | 18 (async hâli 19)       | "Bu güncelleme acil değil" demenin yolu.                                       |
| [`useDeferredValue`](#usedeferredvalue) | 18 (başlangıç değeri 19) | Bir değerin geriden gelen kopyası.                                             |
| [`use()`](#use)                         | 19                       | Bir Promise'i ya da Context'i bileşenin içinde okur.                           |
| [`useOptimistic`](#useoptimistic)       | 19                       | Sunucu cevap vermeden sonucu ekranda göstermek.                                |
| [`useActionState`](#useactionstate)     | 19                       | Async bir işlemin sonucunu bir sonraki duruma çevirir.                         |
| [`useFormStatus`](#useformstatus)       | 19 (`react-dom`)         | Formun içindeki bir bileşene "form gönderiliyor mu?" bilgisini verir.          |
| [`useEffectEvent`](#useeffectevent)     | 19.2                     | Effect'in bir değeri okuyup o değer değişti diye yeniden kurulmamasını sağlar. |

En sonda [hangi aracı ne zaman seçeceğinizi](#hangi-araç) özetleyen bir tablo var.

---

## useTransition

**`useTransition`**, React'e "bu state güncellemesi acil değil" demenin yoludur.

Bazı güncellemeler hemen görünmelidir: input'a yazılan harf ya da bir butona basınca verilen tepki gibi. Bazıları biraz bekleyebilir: büyük bir listeyi filtrelemek ya da sekme içeriğini çizmek gibi. `useTransition` ikinci türü "transition" olarak işaretler. React önce acil işleri yapar, transition'ı arka planda hazırlar. Bu sırada yeni bir acil güncelleme gelirse yarım kalan transition'ı bırakıp yeniden başlar. Böylece arayüz donmaz.

```tsx
const [isPending, startTransition] = useTransition();
```

- **`startTransition(fn)`**: İçinde yapılan state güncellemeleri düşük öncelikli sayılır.
- **`isPending`**: Transition sürerken `true` olur. "Yükleniyor" göstergesi için kullanılır.

### Örnek 1: Arama kutusu ve 10.000 satırlık liste

**Durum:** Bir şirket rehberi var. Üstte arama kutusu, altta 10.000 kişilik bir liste. Kullanıcı "Ayşe" yazıyor.

**Sorun:** Her harfte liste baştan filtrelenip yeniden çiziliyor. Bu bir harf için yaklaşık 200 ms sürüyor. React bu iş bitmeden input'u güncelleyemiyor. Kullanıcı "A-y-ş-e" yazarken harfler ekrana takılarak, bazen topluca düşüyor. Klavye bozuk gibi hissettiriyor.

```tsx
function Directory() {
  const [query, setQuery] = useState('');

  return (
    <>
      {/* Every keystroke waits for the heavy list to finish rendering */}
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <PeopleList filter={query} />
    </>
  );
}
```

**Çözüm:** Tek state'i ikiye bölüyoruz. Input'un değeri acil, listenin filtresi bekleyebilir.

```tsx
function Directory() {
  const [query, setQuery] = useState(''); // what the input shows
  const [filter, setFilter] = useState(''); // what the list filters by
  const [isPending, startTransition] = useTransition();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value); // urgent
    startTransition(() => {
      setFilter(e.target.value); // can wait
    });
  }

  return (
    <>
      <input value={query} onChange={handleChange} />
      <div style={{ opacity: isPending ? 0.5 : 1 }}>
        <PeopleList filter={filter} />
      </div>
    </>
  );
}

// memo matters: on the urgent render the filter hasn't changed, so the list is skipped
const PeopleList = memo(function PeopleList({ filter }: { filter: string }) {
  /* ... */
});
```

**Ne değişti?**

- Harfler anında görünüyor, çünkü input'un güncellenmesi listeyi beklemiyor.
- Kullanıcı hızlı yazarsa React "Ay" için başladığı liste çizimini yarıda bırakıp doğrudan "Ayşe" ile devam ediyor. Ara adımlar için boşuna uğraşmıyor.
- Liste hazırlanırken `isPending` sayesinde soluklaşıyor. Kullanıcı bir şeyin güncellendiğini görüyor.

Sonuç: Ağır iş hâlâ 200 ms sürüyor, ama artık kullanıcının yazmasını engellemiyor.

### Örnek 2: Sekmeler arasında geçiş

**Durum:** Bir profil sayfasında "Hakkında", "Gönderiler" ve "Fotoğraflar" sekmeleri var. "Fotoğraflar" sekmesinin verisi sunucudan geliyor ve `Suspense` ile bekleniyor.

**Sorun:** Kullanıcı "Fotoğraflar"a tıklıyor. Mevcut içerik hemen kayboluyor ve yerine koca bir spinner geliyor. Veri 300 ms sonra geliyor. Ekran kısa süre için "boş, dolu, boş" diye yanıp sönüyor. Bu, beklemekten daha rahatsız edici.

**Çözüm:** Sekme değişimini transition içine alıyoruz.

```tsx
function ProfileTabs() {
  const [tab, setTab] = useState('about');
  const [isPending, startTransition] = useTransition();

  function selectTab(next: string) {
    startTransition(() => {
      setTab(next);
    });
  }

  return (
    <>
      <TabButton active={tab === 'about'} onClick={() => selectTab('about')}>
        Hakkında
      </TabButton>
      <TabButton active={tab === 'photos'} onClick={() => selectTab('photos')}>
        Fotoğraflar {isPending && '…'}
      </TabButton>

      <Suspense fallback={<Spinner />}>{tab === 'about' ? <About /> : <Photos />}</Suspense>
    </>
  );
}
```

**Ne değişti?** React artık "yeni ekran hazır değilse eskisini göstermeye devam et" diyor. Kullanıcı tıklayınca "Hakkında" içeriği yerinde kalıyor. Sadece sekme butonunda küçük bir "…" beliriyor. Fotoğraflar hazır olunca ekran tek seferde değişiyor.

Sonuç: Transition, yanıp sönen bir yükleme ekranı yerine eski içeriği ekranda tutup sakin bir geçiş sağlıyor.

### Örnek 3: Form gönderme (React 19)

**Durum:** "Ekibe davet et" formu var. Kullanıcı e-posta yazıp "Gönder"e basıyor. İstek sunucuya gidiyor.

**Eskiden:** Yükleme durumunu, hata durumunu ve butonun kilitlenmesini elle yönetmek gerekiyordu. Bunun için iki-üç `useState` ve bir `try/finally` yazılıyordu.

**React 19 ile:** `startTransition`'a doğrudan `async` bir fonksiyon verilebiliyor. İçinde `await` olan transition'a **Action** denir.

```tsx
function InviteForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit() {
    startTransition(async () => {
      const result = await sendInvite(email); // isPending stays true until this resolves
      // After an await React no longer knows which transition this is: wrap the update again
      startTransition(() => {
        if (result.error) {
          setError(result.error);
        } else {
          setEmail('');
        }
      });
    });
  }

  return (
    <>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <button onClick={handleSubmit} disabled={isPending}>
        {isPending ? 'Gönderiliyor…' : 'Gönder'}
      </button>
      {error && <p>{error}</p>}
    </>
  );
}
```

**Ne değişti?** `isPending` istek bitene kadar kendiliğinden `true` kalıyor. Böylece buton kilitleniyor ve kullanıcı iki kez basamıyor. Elle yazılan "yükleniyor" state'i ortadan kalkıyor. (`useActionState` aynı fikri bir adım daha ileri götürüp hata ve sonuç state'ini de üstleniyor, aşağıda.)

Sonuç: React 19'da transition, sunucuya giden işlemlerin bekleme durumunu da hazır olarak takip ediyor.

### Dikkat

Kontrollü bir input'un değeri transition içinde güncellenmez. Yazılan karakterin gecikmeden görünmesi gerekir, bu yüzden input'un state'i her zaman transition'ın dışında güncellenir.

### Üç örneğin ortak noktası

|          | Transition olmadan                       | Transition ile                                 |
| -------- | ---------------------------------------- | ---------------------------------------------- |
| Arama    | Yazarken klavye takılıyor                | Yazı akıcı, liste biraz geriden geliyor        |
| Sekmeler | İçerik kayboluyor, spinner yanıp sönüyor | Eski içerik kalıyor, yeni hazır olunca geçiyor |
| Form     | Yükleme durumu elle yönetiliyor          | `isPending` bunu hazır veriyor                 |

Kural basit: **Kullanıcının o anda dokunduğu şey acildir, onun sonucunda değişen büyük şey bekleyebilir.** `useTransition` bu ayrımı React'e söylemenin yoludur.

---

## useDeferredValue

**`useDeferredValue`**, bir değerin "geriden gelen" bir kopyasını verir. Ekranın acil kısmı yeni değerle hemen güncellenir. Ağır kısmı bir süre eski değerle kalır ve React boş bulduğu ilk anda onu da günceller.

```tsx
const deferredQuery = useDeferredValue(query);
```

**Nasıl çalışır?** `query` değiştiğinde React iki render yapar:

1. **Acil render:** `query` yeni değere geçer, `deferredQuery` hâlâ eski değerdedir. Input anında güncellenir.
2. **Arka plan render'ı:** `deferredQuery` de yeni değere geçer. Bu render kesilebilir. Kullanıcı bu sırada bir harf daha yazarsa React yarım işi bırakır ve en son değerle yeniden başlar.

### Örnek 1: Yavaş liste

**Durum:** Bir rehberde 10.000 kişi var. Arama kutusuna her harf yazıldığında liste baştan çiziliyor ve bu 200 ms sürüyor.

**Sorun:** Input ile liste aynı değeri okuyor. Liste çizilmeden harf de ekrana gelmiyor, yazı takılıyor.

**Çözüm:** Listeye değerin geriden gelen kopyasını veriyoruz.

```tsx
function Directory() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery; // is the list behind the input?

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <div style={{ opacity: isStale ? 0.5 : 1 }}>
        <PeopleList filter={deferredQuery} />
      </div>
    </>
  );
}

const PeopleList = memo(function PeopleList({ filter }: { filter: string }) {
  /* ... */
});
```

**Ne değişti?**

- Harfler anında görünüyor. Liste biraz geriden geliyor ve o sırada soluk duruyor.
- Ayrı bir "geride mi?" state'ine gerek yok. Bunu `query !== deferredQuery` karşılaştırması söylüyor.
- **`memo` şart.** Acil render'da `deferredQuery` hâlâ eski değerde. `PeopleList` memo'lu değilse aynı değerle yine baştan çizilir ve kazanç kaybolur.

Sonuç: Tek satırlık bir değişiklikle ağır liste kullanıcının yazmasını engellemekten çıkıyor.

### Örnek 2: Sunucudan gelen arama sonuçları (Suspense)

**Durum:** Arama sonuçları sunucudan geliyor ve `Suspense` ile bekleniyor.

**Sorun:** Her harfte yeni bir istek gidiyor. Cevap gelene kadar sonuç listesi kayboluyor ve yerine "Yükleniyor…" geliyor. Kullanıcı yazdıkça ekran "sonuçlar, boş, sonuçlar, boş" diye yanıp sönüyor.

**Çözüm:**

```tsx
function Search() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <Suspense fallback={<Spinner />}>
        <div style={{ opacity: isStale ? 0.5 : 1 }}>
          <SearchResults query={deferredQuery} />
        </div>
      </Suspense>
    </>
  );
}
```

**Ne değişti?** Yeni sonuçlar hazırlanırken eski sonuçlar soluk halde ekranda kalıyor. Veri gelince ekran tek seferde değişiyor. Bu, sekme örneğinde `useTransition`'ın yaptığının aynısı. Fark şu: burada güncellemeyi yapan kodu sarmalamıyoruz, sadece değeri erteliyoruz.

**Dikkat:** `useDeferredValue` istek sayısını azaltmaz. Hızlı yazınca ara değerlerin bazıları atlanabilir, ama bu garanti değil. Amaç sunucuyu korumaksa debounce gerekir.

Sonuç: Suspense ile birlikte kullanıldığında yanıp sönen yükleme ekranı yerine eski sonuçlar ekranda kalıyor.

### Örnek 3: Değer dışarıdan geliyorsa

**Durum:** Bir raporlama sayfasında yavaş çizilen bir grafik bileşeni var. Filtreyi üst bileşenden prop olarak alıyor. Filtre kutusu üst bileşende, başka bir ekibin kodu.

**Sorun:** `useTransition` kullanmak için `setFilter` çağrısını `startTransition` içine almak gerekir. Ama o çağrı bizim kodumuzda değil. Elimizde sadece prop olarak gelen değer var.

**Çözüm:** Grafik, kendi içinde değeri erteliyor.

```tsx
function SalesChart({ filter }: { filter: string }) {
  const deferredFilter = useDeferredValue(filter);
  return <HeavyChart filter={deferredFilter} />; // HeavyChart is memoized
}
```

**Ne değişti?** Üst bileşene hiç dokunmadan, filtre kutusu akıcı hale geliyor. Grafik "ben yavaşım, beni beklemesinler" kararını kendisi veriyor.

Sonuç: Bu, `useDeferredValue`'nun `useTransition`'ın yapamadığı tek şey. Setter elinizde olmasa da çalışıyor.

### Başlangıç değeri (React 19)

```tsx
const deferredQuery = useDeferredValue(query, '');
```

İkinci parametre verilirse ilk render bu değerle yapılır, gerçek değer arkadan gelir. Bu, sayfa ilk açılırken ağır içeriğin ilk görüntüyü geciktirmemesi için kullanılır.

### useTransition ile karşılaştırma

|                        | `useTransition`                                             | `useDeferredValue`                                                   |
| ---------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------- |
| Neyi sararsınız?       | Güncellemeyi yapan kodu: `startTransition(() => setX(...))` | Değerin kendisini: `useDeferredValue(x)`                             |
| Ne zaman?              | Setter elinizdeyse                                          | Değer prop olarak geliyorsa ya da tek bir değeri ertelemek yetiyorsa |
| "Bekliyor mu?" bilgisi | `isPending`                                                 | `x !== deferredX`                                                    |
| Async işlem (Action)   | Var                                                         | Yok                                                                  |

**Debounce ile farkı:** Debounce her zaman sabit bir süre bekler, örneğin 300 ms. `useDeferredValue` sabit bir süre beklemez. Hızlı bilgisayarda neredeyse hiç gecikme olmaz, yavaş bilgisayarda liste biraz daha geriden gelir. Debounce ağa giden istekleri azaltır, `useDeferredValue` render'ı akıcı tutar.

Özetle: `useDeferredValue`, ağır bir parçanın eski değerle biraz daha kalmasına izin verip acil kısmın hemen güncellenmesini sağlar.

---

## use()

**`use()`**, bir Promise'in sonucunu ya da bir Context'in değerini bileşenin içinde okur.

```tsx
const member = use(memberPromise); // the result of a Promise
const theme = use(ThemeContext); // the value of a Context
```

**Promise ile nasıl çalışır?**

- Promise henüz sonuçlanmadıysa bileşen "askıya alınır". En yakın `<Suspense>` sınırı yedek içeriğini gösterir, örneğin "Yükleniyor…".
- Promise sonuçlanınca React bileşeni yeniden çizer. Bu kez `use()` sonucu doğrudan döndürür.
- Promise reddedilirse hata en yakın Error Boundary'ye gider.

Yani bileşen yalnızca "veri hazır" hâlini yazar. Bekleme ve hata durumlarını üstteki sınırlar üstlenir.

### Örnek 1: Üye paneli (07 alıştırması)

**Durum:** Bir üye paneli, üyenin bilgisini bir Promise olarak prop'tan alıyor. Bugüne kadar bunu `useEffect` ile beklemeyi öğrendik.

```tsx
function MemberPanel({ memberPromise }: { memberPromise: Promise<Member> }) {
  const [member, setMember] = useState<Member | null>(null);

  useEffect(() => {
    memberPromise.then(setMember).catch(() => {});
  }, [memberPromise]);

  if (!member) return <p>Yükleniyor…</p>;
  return <h2>{member.name}</h2>;
}
```

**Sorun:** Alıştırmadaki hata bildirimlerinin üçü de bu kodda var:

1. **Bağlantı kopunca panel sonsuza kadar "Yükleniyor…" diyor.** Hata yutuluyor, `member` hiç dolmuyor.
2. **Hızlıca iki kişiye tıklayınca bazen ilk kişinin bilgisi geliyor.** İlk istek geç dönerse ikincinin üstüne yazıyor.
3. **Başka birine geçerken bir an önceki kişinin bilgisi görünüyor.** Yeni Promise gelse de `member` state'i eski kişide duruyor.

Bunların her biri ayrı bir kodla düzeltilebilir. Ama her bileşende aynı üç düzeltmeyi yazmak gerekir.

**Çözüm:**

```tsx
function MemberPanel({ memberPromise }: { memberPromise: Promise<Member> }) {
  const member = use(memberPromise);
  return <h2>{member.name}</h2>;
}

function MemberPage({ memberPromise }: { memberPromise: Promise<Member> }) {
  return (
    <ErrorBoundary fallback={<p role="alert">Üye yüklenemedi.</p>}>
      <Suspense fallback={<p>Yükleniyor…</p>}>
        <MemberPanel memberPromise={memberPromise} />
      </Suspense>
    </ErrorBoundary>
  );
}
```

**Ne değişti?**

- State ve effect tamamen gitti. Panel iki satıra indi.
- **Hata:** Reddedilen Promise Error Boundary'ye gidiyor, "Üye yüklenemedi." görünüyor.
- **Sıra:** Panel her render'da elindeki güncel Promise'i okuyor. Eski bir isteğin geç dönen cevabı ekrana yazılamıyor.
- **Eski kişi:** Yeni Promise sonuçlanana kadar Suspense yedek içeriği gösteriyor. Önceki kişinin bilgisi ekranda kalmıyor.

Sonuç: `use()` ile bileşen yalnızca veriyi gösteriyor. Üç hata sınıfı birden ortadan kalkıyor, çünkü bekleme, hata ve sıra artık React'in işi.

### Örnek 2: En sık yapılan hata, Promise'i render'da oluşturmak

**Durum:** Biri üyeyi panelin içinde, doğrudan çekmeye çalışıyor.

```tsx
function MemberPanel({ id }: { id: string }) {
  const member = use(fetchMember(id)); // ✗ a new request on every render
  return <h2>{member.name}</h2>;
}
```

**Sorun:** Bileşen askıya alınıp yeniden çizildiğinde `fetchMember(id)` tekrar çağrılır. Yeni bir Promise oluşur, bileşen yine askıya alınır. Panel hiç bitmeyen bir "Yükleniyor…" döngüsüne girer. React bu durumda konsolda uyarı verir.

**Doğrusu:** Promise bileşenin dışında oluşturulup içeri verilir. Bunun üç yaygın yolu var:

- **Next.js'te (4. gün) Server Component'te başlatmak:** Sunucu isteği başlatır, Promise'i prop olarak istemci bileşenine verir, istemci `use()` ile okur.

  ```tsx
  // Server Component
  export default function Page({ params }) {
    const memberPromise = fetchMember(params.id); // starts here, not awaited
    return <MemberPage memberPromise={memberPromise} />;
  }
  ```

  `await` kullanılmadığı için sayfanın geri kalanı hemen gelir, panel veri gelince akarak dolar.

- **Olay anında başlatmak:** Kullanıcı tıklayınca Promise oluşturulup state'e yazılır: `setTab({ id, data: fetchTab(id) })`. Derste gördüğümüz sekme demosu böyle çalışıyordu.
- **Önbellekli bir kütüphane kullanmak:** TanStack Query gibi araçlar aynı istek için hep aynı Promise'i döndürür.

Sonuç: `use()` bir Promise'i okur ama Promise'i kendisi oluşturmaz. Promise dışarıdan ve sabit gelmelidir.

### Örnek 3: Context'i koşulun arkasında okumak

**Durum:** Bir fiyat bileşeni var. Ürün ücretsizse para birimine hiç ihtiyacı yok, sadece "Ücretsiz" yazıyor.

**Sorun:** `useContext` bir hook'tur. Hook'lar `if`'in arkasında, döngü içinde ya da erken `return`'den sonra çağrılamaz.

```tsx
function Price({ amount }: { amount: number }) {
  if (amount === 0) return <span>Ücretsiz</span>;
  const { currency } = useContext(SettingsContext); // ✗ breaks the rules of hooks
  return (
    <span>
      {amount} {currency}
    </span>
  );
}
```

**Çözüm:** `use()` bu kurala tabi değil.

```tsx
function Price({ amount }: { amount: number }) {
  if (amount === 0) return <span>Ücretsiz</span>;
  const { currency } = use(SettingsContext); // ✓ allowed after an early return
  return (
    <span>
      {amount} {currency}
    </span>
  );
}
```

**Ne değişti?** Davranış `useContext` ile aynı, sadece nerede çağrılabileceği daha esnek. 3. gündeki Tabs alıştırmasında yazdığımız `use(TabsContext)` da buydu.

Sonuç: Context için `use()`, `useContext`'in koşul içinde de çağrılabilen hâli.

### Kurallar özeti

|                                       | `use()`                                                      | Diğer hook'lar (`useState`, `useContext`…) |
| ------------------------------------- | ------------------------------------------------------------ | ------------------------------------------ |
| `if` / döngü / erken `return` sonrası | Olur                                                         | Olmaz                                      |
| Bileşen ya da hook dışında            | Olmaz                                                        | Olmaz                                      |
| `try/catch` içinde                    | Olmaz: hatayı Error Boundary ya da `promise.catch()` yakalar | –                                          |
| Promise'i render'da oluşturmak        | Olmaz: sonsuz bekleme                                        | –                                          |

### useEffect ile karşılaştırma

|                      | `useEffect` + state                    | `use()`                 |
| -------------------- | -------------------------------------- | ----------------------- |
| Yükleniyor durumu    | Elle tutulan state                     | `Suspense`              |
| Hata                 | Elle tutulan state, kolayca unutuluyor | Error Boundary          |
| Geç dönen eski cevap | Elle iptal gerekiyor                   | Kendiliğinden doğru     |
| İlk çizimde veri     | Önce boş, sonra dolu                   | Veri gelince bir kerede |

Özetle: `use()`, bir Promise'i ya da Context'i okur. Bekleme durumunu Suspense'e, hatayı Error Boundary'ye bırakır. Bileşen yalnızca "veri hazır" hâlini yazar.

---

## useOptimistic

**`useOptimistic`**, sunucu cevap vermeden işlemin sonucunu ekranda göstermeyi sağlar. İşlem sürerken ekranda "iyimser" değer görünür. İşlem bitince, başarılı da olsa başarısız da olsa, ekran gerçek state'e döner.

```tsx
const [optimisticValue, setOptimisticValue] = useOptimistic(realValue);
```

- **`realValue`**: Sunucunun onayladığı gerçek state.
- **`optimisticValue`**: İşlem sürerken iyimser değer, işlem yokken `realValue`'nun aynısı.
- **`setOptimisticValue`**: Yalnızca bir transition ya da Action içinde çağrılabilir.

### Örnek 1: Favori yıldızı

**Durum:** Ekip listesinde her kişinin yanında bir favori yıldızı var. Yıldıza basınca istek sunucuya gidiyor, sunucu 1,5 saniyede cevap veriyor.

**Sorun:** Kullanıcı yıldıza basıyor ve 1,5 saniye hiçbir şey olmuyor. Basmadığını sanıp bir kez daha basıyor. İkinci tıklama yıldızı geri kapatıyor.

```tsx
const [isFavorite, setIsFavorite] = useState(false);

async function toggle() {
  await save(!isFavorite);
  setIsFavorite(!isFavorite); // the star moves only after the server answers
}
```

**Çözüm:**

```tsx
const [isFavorite, setIsFavorite] = useState(initialFavorite);
const [optimisticFavorite, setOptimisticFavorite] = useOptimistic(isFavorite);

function toggle() {
  const next = !optimisticFavorite;
  startTransition(async () => {
    setOptimisticFavorite(next); // the star fills at once
    try {
      await save(next);
      startTransition(() => setIsFavorite(next)); // the server agreed: make it real
    } catch {
      setError('Kaydedilemedi, tekrar deneyin.');
    }
  });
}

<button onClick={toggle}>{optimisticFavorite ? '★' : '☆'}</button>;
```

**Ne değişti?**

- Yıldız tıklandığı anda doluyor.
- **Geri alma kodu yok.** Sunucu hata verirse işlem biter ve ekran gerçek state'e, yani `isFavorite`'in eski değerine kendiliğinden döner. Bizim yazdığımız tek şey hata mesajı.

Sonuç: Kullanıcı anında tepki görüyor, hata durumunda ekran kendiliğinden düzeliyor.

### Örnek 2: Mesaj listesi ve "gönderiliyor" durumu

**Durum:** Bir ekip sohbeti var. Kullanıcı mesaj yazıp gönderiyor.

**Sorun:** Mesaj sunucuya ulaşana kadar listede görünmüyor. Kullanıcı mesajının gidip gitmediğini bilmiyor.

**Çözüm:** `useOptimistic`'e ikinci parametre olarak bir güncelleme fonksiyonu verilebilir. Bu fonksiyon mevcut listeyi ve yeni mesajı alıp iyimser listeyi döndürür.

```tsx
const [messages, setMessages] = useState<Message[]>([]);
const [optimisticMessages, addOptimisticMessage] = useOptimistic(messages, (current, text: string) => [
  ...current,
  { id: crypto.randomUUID(), text, sending: true },
]);

function send(text: string) {
  startTransition(async () => {
    addOptimisticMessage(text);
    try {
      const saved = await postMessage(text);
      startTransition(() => setMessages((current) => [...current, saved]));
    } catch {
      setError('Mesaj gönderilemedi.'); // the optimistic copy disappears on its own
    }
  });
}

{
  optimisticMessages.map((message) => (
    <li key={message.id} style={{ opacity: message.sending ? 0.5 : 1 }}>
      {message.text} {message.sending && <small>gönderiliyor…</small>}
    </li>
  ));
}
```

**Ne değişti?** Mesaj anında listede, soluk halde ve "gönderiliyor…" etiketiyle görünüyor. Sunucu cevap verince iyimser kopya kayboluyor, yerine sunucudan gelen gerçek mesaj geçiyor.

Sonuç: Güncelleme fonksiyonuyla iyimser değer basit bir aç/kapa değil, bir liste gibi her yapıda olabiliyor.

### Ne zaman iyimser olmamalı?

Sonucu tahmin edilemeyen ya da geri alınması kullanıcıyı yanıltacak işlemlerde önce sunucunun cevabı beklenir. "Para gönderildi" yazıp sonra geri almak kabul edilemez. Beğeni, favori, okundu işareti gibi neredeyse hiç başarısız olmayan işlemler iyimser güncelleme için uygundur.

---

## useActionState

**`useActionState`**, async bir işlemin sonucunu bir sonraki duruma çevirir. İşlem bir önceki durumu alır, yenisini döndürür. `useReducer`'a benzer, ama async çalışır ve bekleme durumunu da hazır verir.

```tsx
const [state, dispatchAction, isPending] = useActionState(action, initialState);
```

### Örnek 1: "Tekrar gönder" düğmesi

**Durum:** Doğrulama e-postasını tekrar gönderen bir düğme var. Kaç kez gönderildiği ve son hata ekranda gösteriliyor.

**Sorun:** Klasik çözümde üç ayrı state var: sayı, hata ve yükleniyor. Bunların birbiriyle tutarlı kalması elle sağlanıyor. Başarıdan sonra eski hatayı temizlemeyi unutmak çok kolay.

```tsx
const [sent, setSent] = useState(0);
const [error, setError] = useState<string | null>(null);
const [isLoading, setIsLoading] = useState(false);

async function resend() {
  setIsLoading(true);
  try {
    await sendVerification();
    setSent(sent + 1);
    // forgot setError(null): the old error stays on screen after a success
  } catch {
    setError('Gönderilemedi.');
  } finally {
    setIsLoading(false);
  }
}
```

**Çözüm:**

```tsx
type ResendState = { sent: number; error: string | null };

const [state, resendAction, isPending] = useActionState(
  async (previous: ResendState): Promise<ResendState> => {
    try {
      await sendVerification();
      return { sent: previous.sent + 1, error: null };
    } catch {
      return { ...previous, error: "Gönderilemedi." };
    }
  },
  { sent: 0, error: null },
);

<button disabled={isPending} onClick={() => startTransition(() => resendAction())}>
  {isPending ? "Gönderiliyor…" : "Tekrar gönder"}
</button>
<p>{state.sent} kez gönderildi</p>
{state.error && <p role="alert">{state.error}</p>}
```

**Ne değişti?**

- Sayı ve hata tek bir sonuçta. Birbirini tutmayan iki state olamıyor: her başarılı sonuç `error: null` ile geliyor.
- `isPending` hazır geliyor, elle tutulan bekleme state'i yok.
- Form dışında kullanırken işlem `startTransition` içinde çağrılır.

Sonuç: Async bir işlemin bütün sonucu tek bir durumda, bir öncekinden hesaplanarak tutuluyor.

### Örnek 2: Bir formla

**Durum:** Bültene abone olma formu var. E-posta geçersizse hata, başarılıysa teşekkür mesajı gösteriliyor.

**Çözüm:** `useActionState`'in asıl kullanım yeri formlardır. Döndürdüğü işlem doğrudan `<form action>`'a verilir. İşlem ikinci parametre olarak formun verisini alır.

```tsx
type SubscribeState = { error: string | null; done: boolean };

async function subscribe(previous: SubscribeState, formData: FormData): Promise<SubscribeState> {
  const email = String(formData.get('email'));
  if (!email.includes('@')) return { error: 'Geçerli bir e-posta girin.', done: false };
  await saveSubscription(email);
  return { error: null, done: true };
}

function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(subscribe, { error: null, done: false });

  if (state.done) return <p>Teşekkürler, abone oldunuz.</p>;

  return (
    <form action={formAction}>
      <input name="email" type="email" />
      <button disabled={isPending}>{isPending ? 'Gönderiliyor…' : 'Abone ol'}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
```

**Ne değişti?**

- `onSubmit`, `preventDefault` ve her input için ayrı state yok. Değerler formun kendisinden okunuyor.
- Form `action` ile gönderildiğinde transition'ı React kendisi başlatıyor, `startTransition` yazmaya gerek yok.
- İşlem başarıyla bitince React kontrolsüz alanları kendiliğinden sıfırlıyor.

Sonuç: Formla birlikte `useActionState`, gönderme, bekleme, hata ve sonuç akışının tamamını tek bir fonksiyonda topluyor.

---

## useFormStatus

**`useFormStatus`**, formun içindeki bir bileşene "bu form şu an gönderiliyor mu?" bilgisini verir. `react` değil, `react-dom` paketinden gelir.

```tsx
import { useFormStatus } from 'react-dom';

const { pending, data, method, action } = useFormStatus();
```

### Örnek: Tasarım sistemindeki gönder düğmesi

**Durum:** Ekibin ortak bir `SubmitButton` bileşeni var. Uygulamadaki onlarca formda kullanılıyor. Form gönderilirken düğmenin kilitlenmesi ve "Gönderiliyor…" yazması isteniyor.

**Sorun:** Bekleme durumu formu çizen bileşende, düğme ise birkaç katman aşağıda. Her formda `isPending`'i prop olarak düğmeye kadar taşımak gerekiyor. Biri unutursa o formun düğmesi kilitlenmiyor.

**Çözüm:** Düğme, içinde bulunduğu formun durumunu kendisi okuyor.

```tsx
function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Gönderiliyor…' : children}
    </button>
  );
}

function InviteForm() {
  return (
    <form action={sendInvite}>
      <input name="email" type="email" />
      <SubmitButton>Davet gönder</SubmitButton>
    </form>
  );
}
```

**Ne değişti?** `InviteForm` düğmeye hiçbir şey geçmiyor. Düğme hangi formun içine konursa onun durumunu okuyor. Yeni bir form yazan kişi bekleme durumunu düşünmek zorunda kalmıyor.

**Dikkat:** `useFormStatus` yalnızca bir `<form>`'un **içinde** çizilen bileşende çalışır. Formu çizen bileşenin kendisinde çağrılırsa hiçbir formu görmez ve `pending` hep `false` döner.

Sonuç: Bekleme durumu prop olarak taşınmıyor, ihtiyacı olan bileşen onu doğrudan formdan okuyor.

---

## useEffectEvent

**`useEffectEvent`**, effect'in bir değeri okuyup o değer değişti diye yeniden kurulmamasını sağlar. React 19.2 ile kararlı hale geldi.

### Örnek: Sohbet odası ve tema

**Durum:** Bir sohbet odasına bağlanan bir effect var. Yeni mesaj gelince kullanıcının seçtiği temada (açık/koyu) bir bildirim gösteriliyor.

**Sorun:** Effect `theme`'i okuyor, bu yüzden `theme` bağımlılık listesinde olmak zorunda. Kullanıcı temayı her değiştirdiğinde bağlantı kopup yeniden kuruluyor. Oysa tema bağlantıyla ilgili değil.

```tsx
useEffect(() => {
  const connection = connect(roomId);
  connection.on('message', (message) => {
    showToast(message, theme);
  });
  return () => connection.close();
}, [roomId, theme]); // changing the theme reconnects the room
```

**Çözüm:** Temayı okuyan kısmı bir "effect olayı"na ayırıyoruz.

```tsx
const onMessage = useEffectEvent((message: string) => {
  showToast(message, theme); // always reads the latest theme
});

useEffect(() => {
  const connection = connect(roomId);
  connection.on('message', onMessage);
  return () => connection.close();
}, [roomId]); // reconnects only when the room changes
```

**Ne değişti?**

- Bağlantı yalnızca oda değişince yeniden kuruluyor.
- Bildirim yine de her zaman güncel temayı kullanıyor. `onMessage` çağrıldığı anda `theme`'in son değerini okuyor.
- `onMessage` bağımlılık listesine yazılmıyor.

**Kurallar:**

- Effect olayı yalnızca bir effect'in içinden çağrılır. Bir butonun `onClick`'ine verilmez, başka bir bileşene prop olarak geçilmez.
- Bağımlılık uyarısını susturmanın bir yolu değildir. Yalnızca "effect'in tepki vermemesi gereken" değerler için kullanılır. Effect'in yeniden kurulması gereken bir değer (burada `roomId`) bağımlılık listesinde kalır.

Sonuç: Effect neye tepki vereceğini (`roomId`) ve neyi sadece okuyacağını (`theme`) ayrı ayrı söyleyebiliyor.

---

## Hangi araç?

| Durum                                                                                  | Araç                                  |
| -------------------------------------------------------------------------------------- | ------------------------------------- |
| Ağır bir güncelleme kullanıcının yazmasını ya da tıklamasını engelliyor, setter elimde | `useTransition`                       |
| Ağır bir parça değeri prop olarak alıyor, setter elimde değil                          | `useDeferredValue`                    |
| Bir butonun async işlemi sürerken bekleme durumunu göstermek istiyorum                 | `useTransition` (async)               |
| Bir Promise'in sonucunu bileşende göstermek istiyorum                                  | `use()` + `Suspense` + Error Boundary |
| Context'i bir koşulun arkasında okumak istiyorum                                       | `use()`                               |
| Sonuç neredeyse kesin, kullanıcı tepkiyi hemen görmeli                                 | `useOptimistic`                       |
| Async işlemin sonucu bir önceki durumdan hesaplanıyor (sayaç, hata, sonuç)             | `useActionState`                      |
| Formun içindeki bir düğme "gönderiliyor mu?" bilgisine ihtiyaç duyuyor                 | `useFormStatus`                       |
| Effect bir değeri okumalı ama o değer değişince yeniden kurulmamalı                    | `useEffectEvent`                      |
| Her tuşta sunucuya istek gidiyor ve istek sayısını azaltmak istiyorum                  | Hiçbiri: debounce                     |
