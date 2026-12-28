import type { Quiz } from './types';

// The big quiz: days 1–4, none of it repeated from the daily quizzes.
export const finalQuiz: Quiz = {
  id: 'final',
  title: 'Büyük quiz · 1–4. gün',
  questions: [
    /* ---------- Day 1: modern JavaScript and strict TypeScript ---------- */
    {
      id: 'closure-counters',
      prompt: 'Son satır ne yazdırır?',
      lang: 'js',
      code: `
function makeCounter() {
  let count = 0;
  return () => ++count;
}

const a = makeCounter();
const b = makeCounter();
a();
a();
console.log(b());
`,
      options: ['2', '3', '1', '0'],
      answer: 2,
      explanation:
        'makeCounter her çağrıldığında yeni bir count oluşur. a ile b ayrı sayaçlara sahip. a iki kez artsa da b’nin sayacı ilk kez artıyor: 1.',
    },
    {
      id: 'map-filter',
      prompt: 'result ne olur?',
      lang: 'js',
      code: `
const result = [3, 1, 2]
  .map((n) => n * 2)
  .filter((n) => n > 2);
`,
      options: ['[6, 4]', '[6, 2, 4]', '[3, 2]', '[4, 6]'],
      answer: 0,
      explanation:
        'map her elemanı ikiyle çarpar: [6, 2, 4]. filter 2’den büyükleri bırakır: [6, 4]. Sıra değişmez, ikisi de yeni bir dizi döndürür.',
    },
    {
      id: 'reduce-count',
      prompt: 'counts ne olur?',
      lang: 'js',
      code: `
const team = [
  { department: 'Frontend' },
  { department: 'Backend' },
  { department: 'Frontend' },
];

const counts = team.reduce((acc, m) => {
  const current = acc[m.department] ?? 0;
  return { ...acc, [m.department]: current + 1 };
}, {});
`,
      options: ['{ Frontend: 1, Backend: 1 }', '3', "['Frontend', 'Backend']", '{ Frontend: 2, Backend: 1 }'],
      answer: 3,
      explanation:
        'reduce bir başlangıç değeriyle ({}) başlar ve her elemanda yeni bir nesne döndürür. Departman ilk kez görülünce ?? 0 devreye girer, sonra sayı artar.',
    },
    {
      id: 'turkish-search',
      prompt: 'Kullanıcı “ilker” yazdı, “İlker Öztürk” bulunmalı. Hangisi doğru çalışır?',
      options: [
        "name.toLowerCase().includes('ilker')",
        "name.toLocaleLowerCase('tr').includes('ilker')",
        "name.includes('ilker')",
        "name.toUpperCase().includes('ilker')",
      ],
      answer: 1,
      explanation:
        "toLowerCase Türkçe kurallarını bilmez: “İ”yi “i” artı ayrı bir nokta işaretine çevirir, “ilker” ile eşleşmez. toLocaleLowerCase('tr') “İ”yi düz “i” yapar.",
    },
    {
      id: 'sequential-await',
      prompt: 'Her istek 1 saniye sürüyor. Bu kod toplam ne kadar sürer?',
      lang: 'js',
      code: `
const ayse = await getMember('m01');
const mehmet = await getMember('m02');
`,
      options: ['Yaklaşık 1 saniye', 'Yaklaşık 2 saniye', 'Hemen biter', 'Hata verir'],
      answer: 1,
      explanation:
        "İkinci istek, birincinin await’i bitmeden başlamaz: istekler sırayla gider. Birbirine bağlı değillerse Promise.all([getMember('m01'), getMember('m02')]) ile ikisi aynı anda gider, toplam ~1 saniye.",
    },
    {
      id: 'return-without-await',
      prompt: 'fetchJson reddedilirse load() ne yapar?',
      lang: 'js',
      code: `
async function load() {
  try {
    return fetchJson('/api/members');
  } catch {
    return [];
  }
}
`,
      options: [
        'Boş dizi döndürür',
        'undefined döndürür',
        'SyntaxError verir',
        'Reddedilen bir Promise döndürür, catch çalışmaz',
      ],
      answer: 3,
      explanation:
        'Promise await edilmeden döndürülüyor. Reddedildiği anda fonksiyon try bloğundan çoktan çıkmış oluyor, catch hiç çalışmıyor. Doğrusu: return await fetchJson(...).',
    },
    {
      id: 'discriminated-union',
      prompt: 'TypeScript hangi satırda hata verir?',
      lang: 'ts',
      code: `
type RequestState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: Member[] };

function view(state: RequestState) {
  if (state.status === 'error') {
    return state.message;
  }
  return state.data;
}
`,
      options: ['return state.data', 'Hiçbirinde', 'return state.message', 'type RequestState'],
      answer: 0,
      explanation:
        "if’ten sonra state hâlâ loading ya da success olabilir. loading durumunda data yok. Önce status === 'loading' durumunu da ele almak gerekiyor.",
    },
    {
      id: 'pick-excess',
      prompt: 'Hangisi MemberPreview tipine hatasız atanır?',
      lang: 'ts',
      code: `
type MemberPreview = Pick<Member, 'id' | 'name'>;
`,
      options: [
        "{ id: 'm01' }",
        "{ name: 'Ayşe' }",
        "{ id: 'm01', name: 'Ayşe' }",
        "{ id: 'm01', name: 'Ayşe', email: 'ayse@ornek.com' }",
      ],
      answer: 2,
      explanation:
        'Pick yalnızca seçilen alanları alır ve ikisi de zorunlu kalır. Fazladan bir alan (email) da nesne değişmezi yazarken hata verir: yazım hatalarını yakalamak için.',
    },

    /* ---------- Day 2: React basics ---------- */
    {
      id: 'object-child',
      prompt: 'Bir bileşen hangisini döndürürse hata alır?',
      options: ['null', "{ name: 'Ayşe' }", "'Ayşe Yılmaz'", '[<li key="1">Ayşe</li>, <li key="2">Mehmet</li>]'],
      answer: 1,
      explanation:
        'React metni, sayıyı, elemanları, dizileri ve null’u çizebilir. Düz bir nesneyi nasıl çizeceğini bilmez: “Objects are not valid as a React child”. Nesnenin bir alanını yazmak gerekir: {member.name}.',
    },
    {
      id: 'fragment',
      prompt: 'Bileşen yan yana iki eleman döndürmeli, ama araya fazladan bir <div> girmemeli. Ne yazarız?',
      lang: 'tsx',
      code: `
return (
  ???
    <dt>{member.name}</dt>
    <dd>{member.title}</dd>
  ???
);
`,
      options: [
        '<div> … </div>',
        'Hiçbir şey: iki elemanı doğrudan döndürürüz',
        '[ … ] ile ama key vermeden',
        '<> … </> (Fragment)',
      ],
      answer: 3,
      explanation:
        'Bir bileşen tek bir kök döndürür. Fragment (<> … </>) elemanları DOM’a hiçbir şey eklemeden gruplar. Burada <div> geçersiz HTML bile olurdu: <dl> içinde dt ve dd doğrudan durmalı.',
    },
    {
      id: 'state-snapshot-log',
      prompt: 'count 0 iken butona basılıyor. Konsolda ne yazar?',
      lang: 'tsx',
      code: `
function handleClick() {
  setCount(count + 1);
  console.log(count);
}
`,
      options: ['1', 'undefined', '0', 'Önce 0, sonra 1'],
      answer: 2,
      explanation:
        'setCount state’i hemen değiştirmez, bir sonraki render’ı ister. Bu render’daki count bir fotoğraf gibi sabit: 0. Yeni değer bir sonraki render’da görünür.',
    },
    {
      id: 'children-type',
      prompt: '<Card> içine istediğimiz her şeyi koyabilmeliyiz: metin, eleman, liste. children’ın tipi ne olmalı?',
      options: ['ReactNode', 'string', 'ReactElement', 'JSX.Element[]'],
      answer: 0,
      explanation:
        'ReactNode, React’in çizebildiği her şeyi kapsar: metin, sayı, eleman, dizi, null. ReactElement yalnızca tek bir JSX elemanı kabul eder, metni reddeder.',
    },
    {
      id: 'onclick-call',
      prompt: 'Bu butonda ne olur?',
      lang: 'tsx',
      code: `
<button onClick={handleClick()}>Kaydet</button>
`,
      options: [
        'Tıklanınca handleClick çalışır',
        'Buton hiç görünmez',
        'İki kez çalışır: render’da ve tıklamada',
        'handleClick render sırasında çalışır, tıklamada çalışmaz',
      ],
      answer: 3,
      explanation:
        'Parantez fonksiyonu hemen çağırır, onClick’e onun dönüş değeri gider. Doğrusu fonksiyonun kendisini vermek: onClick={handleClick}. handleClick state değiştiriyorsa sonsuz döngü bile olur.',
    },
    {
      id: 'controlled-no-onchange',
      prompt: 'Bu input’a yazmaya çalışınca ne olur?',
      lang: 'tsx',
      code: `
const [name, setName] = useState('Ayşe');

<input value={name} />
`,
      options: [
        'Yazılır, ama state güncellenmez',
        'Hiçbir şey yazılamaz, React konsolda uyarır',
        'Sayfa hata verip çöker',
        'İlk harften sonra kilitlenir',
      ],
      answer: 1,
      explanation:
        'value verilen input’un değeri state’ten gelir. onChange olmadığı için state hiç değişmez, input hep “Ayşe” gösterir. React eksik onChange için uyarı verir.',
    },
    {
      id: 'css-modules',
      prompt: 'Card.module.scss ve Panel.module.scss dosyalarının ikisinde de .title sınıfı var. Ne olur?',
      options: [
        'Sonra yüklenen dosya öncekini ezer',
        'Derleme hatası verir',
        'Çakışmaz: her dosyanın sınıf adı kendine özgü bir isme derlenir',
        'İkisi birleşir, iki stil de her yerde uygulanır',
      ],
      answer: 2,
      explanation:
        'CSS Modules .title’ı Card_title__x1 gibi dosyaya özgü bir isme çevirir. styles.title bu ismi verir. Global CSS’teki isim çakışması sorunu böylece ortadan kalkar.',
    },
    {
      id: 'ref-focus',
      prompt: '“Temizle”ye basınca odak arama kutusuna dönmeli. Input’a nasıl ulaşırız?',
      options: [
        'useRef ile bir ref oluşturup input’a ref olarak vererek',
        'useState ile input’u state’e yazarak',
        'Render sırasında document.querySelector ile',
        'Input’a key vererek',
      ],
      answer: 0,
      explanation:
        'ref, React’in çizdiği DOM elemanına doğrudan erişim verir: inputRef.current?.focus(). Ekranda görünmeyen, render tetiklemesi gerekmeyen bir şey olduğu için state değil.',
    },

    /* ---------- Day 3: hooks, state, effects ---------- */
    {
      id: 'nested-update',
      prompt: 'Üyenin şehrini değiştirmek istiyoruz. Bu satırın sorunu ne?',
      lang: 'ts',
      code: `
// address: { city: 'İstanbul', district: 'Kadıköy' }
setMember({ ...member, address: { city: 'Ankara' } });
`,
      options: [
        'Sorun yok',
        'member yerinde değişir, ekran güncellenmez',
        'TypeScript spread’e izin vermez',
        'district kaybolur',
      ],
      answer: 3,
      explanation:
        "Spread yalnızca bir seviye kopyalar. address yepyeni bir nesneyle değişiyor, içinde district yok. Doğrusu: { ...member, address: { ...member.address, city: 'Ankara' } }.",
    },
    {
      id: 'hook-in-if',
      prompt: 'Hangisi hook kurallarını bozar?',
      options: [
        'Bileşenin en üstünde useState çağırmak',
        'Bir custom hook’un içinde useState çağırmak',
        'if (isOpen) { useEffect(…) } yazmak',
        'Aynı bileşende iki kez useState çağırmak',
      ],
      answer: 2,
      explanation:
        'React hook’ları çağrılma sırasıyla tanır. Koşulun içindeki hook bazı render’larda çağrılır, bazılarında çağrılmaz, sıra kayar. Koşul hook’un içine yazılır: useEffect(() => { if (!isOpen) return; … }).',
    },
    {
      id: 'effect-no-deps',
      prompt: 'Bağımlılık dizisi olmayan bu effect ne zaman çalışır?',
      lang: 'tsx',
      code: `
useEffect(() => {
  document.title = \`\${count} favori\`;
});
`,
      options: [
        'Yalnızca ilk render’dan sonra',
        'Her render’dan sonra',
        'Hiçbir zaman',
        'Yalnızca bileşen kaldırılınca',
      ],
      answer: 1,
      explanation:
        'Dizi hiç verilmezse effect her render’dan sonra çalışır. [] verilirse yalnızca bir kez, [count] verilirse count değişince. Çoğu zaman doğrusu bağımlılıkları yazmak.',
    },
    {
      id: 'effect-loop',
      prompt: 'Bu bileşende ne olur?',
      lang: 'tsx',
      code: `
const [members, setMembers] = useState<Member[]>([]);

useEffect(() => {
  fetchMembers().then(setMembers);
}, [members]);
`,
      options: [
        'Sonsuz döngü: her cevap yeni bir dizi, effect yeniden çalışır',
        'Liste bir kez yüklenir',
        'Liste hiç yüklenmez',
        'TypeScript hata verir',
      ],
      answer: 0,
      explanation:
        'Her cevap yeni bir dizi; içeriği aynı olsa da farklı bir nesne. members değişince effect yeniden çalışır, yeni istek atar. Veriyi bir kez yüklemek için bağımlılık []: effect members’ı okumuyor.',
    },
    {
      id: 'context-default',
      prompt: 'FavoritesProvider’ın dışındaki bir bileşen useContext(FavoritesContext) çağırırsa ne alır?',
      options: [
        'Hata fırlatılır',
        'En yakındaki herhangi bir Provider’ın değerini',
        'Boş bir nesne',
        'createContext’e verilen varsayılan değeri',
      ],
      answer: 3,
      explanation:
        'Provider bulunamazsa createContext(varsayılan) değeri döner. Bu yüzden useFavorites gibi bir hook yazıp değer null ise anlaşılır bir hata fırlatıyoruz: Provider’ı unutan hemen fark etsin.',
    },
    {
      id: 'reducer-missing-case',
      prompt: "dispatch({ type: 'clear' }) çağrılınca state ne olur?",
      lang: 'ts',
      code: `
function reducer(state: string[], action: Action) {
  switch (action.type) {
    case 'add':
      return [...state, action.id];
    case 'remove':
      return state.filter((id) => id !== action.id);
  }
}
`,
      options: ['Değişmez', 'undefined olur', 'Boş dizi olur', 'React hata fırlatır'],
      answer: 1,
      explanation:
        'Hiçbir case eşleşmeyince fonksiyon bir şey döndürmez, yeni state undefined olur. Action tipini union yazıp her durumu ele almak bunu derlemede yakalar: 1. günün eksiksiz switch’i.',
    },
    {
      id: 'debounce-count',
      prompt:
        'Arama useDebounce(query, 300) ile yapılıyor. Kullanıcı “ayşe”yi harfler arası 100 ms ile yazdı. Kaç istek gider?',
      options: ['4', '0', '1', '2'],
      answer: 2,
      explanation:
        'Her harf 300 ms’lik sayacı baştan başlatır. Harfler arası 100 ms olduğu için sayaç hiç dolmaz. Son harften 300 ms sonra bir kez dolar: tek istek, “ayşe” için.',
    },
    {
      id: 'stale-interval',
      prompt: 'Bu kronometre ekranda nasıl ilerler?',
      lang: 'tsx',
      code: `
const [seconds, setSeconds] = useState(0);

useEffect(() => {
  const id = setInterval(() => {
    setSeconds(seconds + 1);
  }, 1000);
  return () => clearInterval(id);
}, []);
`,
      options: ['1, 2, 3, … diye artar', 'Hiç artmaz, 0’da kalır', 'İkişer artar', '1’de takılır'],
      answer: 3,
      explanation:
        'Effect bir kez çalıştı ve ilk render’daki seconds’ı (0) yakaladı. Her saniye setSeconds(0 + 1) çağrılıyor: 1’de takılır. Önceki değerden hesaplamak gerekiyor: setSeconds((s) => s + 1).',
    },

    /* ---------- Day 4: Next.js ---------- */
    {
      id: 'layout-persists',
      prompt:
        'app/members/layout.tsx içinde bir arama kutusu var. /members/m01’den /members/m02’ye geçince kutuya yazılan metne ne olur?',
      options: [
        'Kalır: layout sayfa değişince yeniden kurulmaz',
        'Silinir: layout her sayfada yeniden kurulur',
        'Sayfa tamamen yenilenir',
        'Layout yalnızca /members’ta görünür',
      ],
      answer: 0,
      explanation:
        'Layout, altındaki bütün sayfaları sarar ve aralarında gezerken yerinde kalır; yalnızca içindeki sayfa değişir. State’i de korunur. (<Link> ile gezildiği sürece: <a href> sayfayı baştan yükler.)',
    },
    {
      id: 'use-client-boundary',
      prompt: 'Profil sayfasında yalnızca favori butonu onClick kullanıyor. En iyi çözüm hangisi?',
      options: [
        "Bütün sayfanın en üstüne 'use client' yazmak",
        "Butonu kendi dosyasına taşıyıp yalnızca ona 'use client' yazmak",
        'onClick yerine bir form kullanmak zorundayız',
        'Sayfayı layout’a taşımak',
      ],
      answer: 1,
      explanation:
        "'use client' yazılan dosya ve içe aktardıkları tarayıcıya gider. Sınırı mümkün olduğunca aşağıda çizeriz: sayfa sunucuda veriyi okur, yalnızca etkileşimli buton tarayıcıda çalışır.",
    },
    {
      id: 'server-component-data',
      prompt: 'Bir Server Component veriyi nasıl okur?',
      options: [
        'useEffect ve useState ile',
        'Context ile',
        'Bileşeni async yazıp await ile: const members = await getMembers()',
        'Server Component veri okuyamaz',
      ],
      answer: 2,
      explanation:
        'Server Component sunucuda bir kez çalışır, async olabilir. Veri hazır olunca HTML üretilir. useEffect ve useState yalnızca Client Component’lerde çalışır.',
    },
    {
      id: 'route-handler-response',
      prompt: 'app/api/search/route.ts içindeki GET fonksiyonu ne döndürmeli?',
      options: [
        'JSX',
        'Düz bir JavaScript nesnesi',
        'Hiçbir şey: Next cevabı kendisi üretir',
        'Bir Response: örneğin Response.json(data, { status: 400 })',
      ],
      answer: 3,
      explanation:
        'Route handler bir sayfa değil, bir API ucu. Web standardındaki Response nesnesini döndürür: gövdeyi ve durum kodunu biz belirleriz. Geçersiz istekte 400, tipli bir hata gövdesiyle.',
    },
    {
      id: 'router-replace',
      prompt: 'Arama kutusuna her harf yazılınca adres güncelleniyor. Neden router.push yerine router.replace?',
      options: [
        'Geri tuşu her harfi tek tek gezmesin diye',
        'replace daha hızlıdır',
        'push sayfayı baştan yükler',
        'replace sunucuya istek atmaz',
      ],
      answer: 0,
      explanation:
        'push tarayıcı geçmişine yeni bir kayıt ekler: “ayşe” yazan kullanıcı geri tuşuna dört kez basmak zorunda kalır. replace mevcut kaydı değiştirir, geçmiş temiz kalır.',
    },
    {
      id: 'loading-file',
      prompt: 'app/members/loading.tsx ne zaman görünür?',
      options: [
        'Uygulama ilk açıldığında bir kez',
        'Bir hata fırlatılınca',
        '/members altındaki sayfanın verisi beklenirken',
        'Yalnızca yavaş internette',
      ],
      answer: 2,
      explanation:
        'Next bu dosyayı adından tanır ve sayfayı bir Suspense sınırıyla sarar. Sayfa async veriyi beklerken loading.tsx görünür, veri gelince yerini sayfa alır. Hata için error.tsx, bulunamadı için not-found.tsx.',
    },
  ],
};
