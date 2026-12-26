import {
  choiceSlide,
  codeSlide,
  compareSlide,
  demoSlide,
  exerciseSlide,
  listSlide,
  roundSlide,
  sectionSlide,
  statementSlide,
  titleSlide,
} from '../../components/layouts';
import type { Slide } from '../../deck/types';
import { HydrationDemo } from '../../demos/HydrationDemo';
import { RenderStrategyDemo } from '../../demos/RenderStrategyDemo';

const block = 'b1';

export const intro: Slide[] = [
  titleSlide({
    id: 'title',
    block,
    title: 'Açılış',
    day: '4. Gün',
    heading: 'Next.js, App Router ve Veri',
    sub: 'Ekip dizinini Next.js’e taşımak: sayfaları sunucuda hazırlamak, sunucu ile tarayıcı arasındaki sınırı doğru çizmek, filtreyi adreste tutmak ve bekleme ile hata anlarını tasarlamak.',
    meta: ['09.00–17.00', '8 birlikte alıştırma', '1 uygulama', 'Gün sonu quiz'],
  }),
  listSlide({
    id: 'agenda',
    block,
    title: 'Bugünün akışı',
    items: [
      <span className="agenda-row">
        <b>09.00</b> Next.js’e giriş ve App Router
      </span>,
      <span className="agenda-row">
        <b>10.45</b> Server/Client sınırı ve servis katmanı
      </span>,
      <span className="agenda-row">
        <b>13.30</b> Next.js’te veri: adres çubuğu ve bekleme durumları
      </span>,
      <span className="agenda-row">
        <b>15.15</b> Uygulama: liste, detay ve adres çubuğu
      </span>,
      <span className="agenda-row">
        <b>16.35</b> Gün sonu quiz
      </span>,
    ],
  }),
  codeSlide({
    id: 'setup',
    block,
    title: 'Güne başlarken',
    lead: 'Repo klasöründe, sırayla:',
    lang: 'bash',
    size: 'lg',
    code: `
git pull
npm run day4
npm run day4:lab
`,
    annotations: [
      { line: 1, text: 'günün alıştırmaları: day-4/exercises', tone: 'info' },
      { line: 2, text: 'testler izleme modunda, çoğu kırmızı', tone: 'info' },
      { line: 3, text: 'ikinci terminalde: Next.js ve mock API birlikte, localhost:3000', tone: 'info' },
    ],
  }),
  choiceSlide({
    id: 'warmup-context',
    block,
    title: 'Isınma: dünden',
    heading: 'Favori eklenince hangileri render olur?',
    lang: 'tsx',
    size: 'sm',
    code: `
<FavoritesProvider>
  <Header />          {/* useFavorites() ile sayıyı okur */}
  <Layout>            {/* favorilerle ilgilenmez */}
    <MemberCard />    {/* useFavorites() ile yıldızı okur */}
  </Layout>
</FavoritesProvider>
`,
    options: ['Hepsi', 'Header ve MemberCard', 'Yalnızca Provider', 'Hiçbiri'],
    answer: 1,
    explain: (
      <p>
        Context değişince yalnızca onu okuyan bileşenler render olur. <code>Layout</code> Provider’a{' '}
        <code>children</code> olarak geliyor: Provider’ın render’ı onu yeniden çizmez.
      </p>
    ),
  }),
  choiceSlide({
    id: 'warmup-derived',
    block,
    title: 'Isınma: dünden',
    heading: 'Bu kodun sorunu ne?',
    lang: 'tsx',
    size: 'sm',
    code: `
const [query, setQuery] = useState('');
const [visible, setVisible] = useState(members);

useEffect(() => {
  setVisible(members.filter((m) => m.name.includes(query)));
}, [members, query]);
`,
    options: [
      'useEffect bağımlılıkları eksik',
      'visible state değil, türetilmiş veri: render sırasında hesaplanmalı',
      'filter diziyi değiştirir',
      'Sorun yok',
    ],
    answer: 1,
    explain: (
      <p>
        Liste ve aramadan hesaplanabilen bir değer state değildir. Effect, her değişiklikte fazladan bir render ve kısa
        bir an eski liste demek. Bugün aynı listeyi sunucuda, adresteki aramadan hesaplayacağız.
      </p>
    ),
  }),
  choiceSlide({
    id: 'warmup-batch',
    block,
    title: 'Isınma: dünden',
    heading: 'count 0 iken butona basılıyor. Ekranda kaç görünür?',
    lang: 'tsx',
    size: 'md',
    code: `
function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
`,
    options: ['0', '1', '3', 'Sonsuz döngü'],
    answer: 1,
    explain: (
      <p>
        Bu render’da <code>count</code> 0: üç satır da <code>setCount(1)</code> diyor. Önceki değere bağlı güncellemede{' '}
        <code>{'setCount((c) => c + 1)'}</code> yazılır.
      </p>
    ),
  }),
  choiceSlide({
    id: 'warmup-debounce',
    block,
    title: 'Isınma: dünden',
    heading: 'Cleanup’ı silersek “ayşe” yazarken kaç arama gider?',
    lang: 'ts',
    size: 'md',
    code: `
useEffect(() => {
  const id = setTimeout(() => setDebounced(value), 300);
  // return () => clearTimeout(id);
}, [value]);
`,
    options: ['1', '4', '0', 'Her 300 ms’de bir, durmadan'],
    answer: 1,
    explain: (
      <p>
        Hiçbir zamanlayıcı iptal edilmiyor: “a”, “ay”, “ayş” ve “ayşe” için dört arama gider. Üstelik cevaplar ağdan
        karışık sırayla dönebilir. Bugün bunun adını koyacağız: race condition.
      </p>
    ),
  }),
];

export const block1: Slide[] = [
  sectionSlide({
    id: 'b1-section',
    block,
    title: 'Blok 1',
    time: '09.15–10.30',
    heading: 'Next.js’e giriş ve App Router',
    points: ['SPA’nın eksikleri', 'Kütüphane ve framework', 'Klasör = adres', 'Render stratejileri', 'Hydration'],
  }),
  compareSlide({
    id: 'view-source',
    block,
    title: 'Sayfa kaynağında ne var?',
    lead: 'Aynı ekip listesi, tarayıcıda Ctrl+U ile:',
    left: {
      label: 'Dünkü SPA',
      tone: 'bad',
      lang: 'tsx',
      size: 'sm',
      code: `
<body>
  <div id="root"></div>
  <script type="module" src="/main.tsx"></script>
</body>
`,
      annotations: [{ line: 2, text: 'kimse yok: liste JavaScript’ten sonra gelir', tone: 'bad' }],
    },
    right: {
      label: 'Next.js',
      tone: 'good',
      lang: 'tsx',
      size: 'sm',
      code: `
<body>
  <h1>Ekip</h1>
  <p>20 kişi</p>
  <ul>
    <li><article><h2>Ayşe Yılmaz</h2>…</article></li>
    <li><article><h2>Mehmet Demir</h2>…</article></li>
`,
      annotations: [{ line: 4, text: 'liste HTML’in içinde geliyor', tone: 'good' }],
    },
    revealRight: true,
  }),
  listSlide({
    id: 'spa-gaps',
    block,
    title: 'Dünkü SPA’nın dört eksiği',
    reveal: true,
    items: [
      <>
        <b>Paylaşılabilir adres yok.</b> Filtre ve seçili kişi state’te: linki gönderince karşı taraf bütün ekibi görür.
      </>,
      <>
        <b>İlk yükleme yavaş.</b> Boş sayfa → JavaScript iner → veri istenir → liste çizilir. Her adım bir öncekini
        bekler.
      </>,
      <>
        <b>Arama motorları ve önizlemeler boş görür.</b> Sayfa kaynağında içerik yok.
      </>,
      <>
        <b>Sunucudaki veri tarayıcıya açılamaz.</b> API anahtarı, veritabanı, iç servisler: hepsi tarayıcıdan
        erişilebilir olmak zorunda.
      </>,
    ],
  }),
  statementSlide({
    id: 'library-framework',
    block,
    title: 'Kütüphane ve framework',
    statement: (
      <>
        React bir <em>kütüphane</em>: bileşenleri çizer. Next.js bir <em>framework</em>: rotaları, veriyi, sunucuyu ve
        derlemeyi de üstlenir.
      </>
    ),
    sub: 'Kütüphaneyi siz çağırırsınız. Framework sizin kodunuzu çağırır: doğru dosyayı doğru yere koymanız yeterli.',
  }),
  codeSlide({
    id: 'app-structure',
    block,
    title: 'Klasör = adres',
    lead: 'App Router’da rota yazılmaz: klasörler rotadır.',
    lang: 'bash',
    size: 'md',
    code: `
app/
  layout.tsx              # her sayfayı sarar: <html>, başlık, Provider
  page.tsx                # /
  members/
    page.tsx              # /members
    [id]/
      page.tsx            # /members/m01, /members/m02 …
  api/search/
    route.ts              # /api/search: sayfa değil, API
`,
    focus: ['1-3', '4-5', '6-7', '8-9'],
    annotations: [
      { line: 2, text: 'sayfa değişince yeniden kurulmaz', tone: 'info', from: 0, to: 0 },
      { line: 5, text: 'yalnızca page.tsx bir adres olur', tone: 'info', from: 1, to: 1 },
      { line: 6, text: 'köşeli parantez: adresin değişen parçası', tone: 'type', from: 2, to: 2 },
      { line: 9, text: 'Route Handler: 2. blokta', tone: 'info', from: 3 },
    ],
  }),
  codeSlide({
    id: 'dynamic-route',
    block,
    title: 'Dinamik rota: [id]',
    lang: 'tsx',
    size: 'md',
    filename: 'app/members/[id]/page.tsx',
    code: `
type MemberPageProps = {
  params: Promise<{ id: string }>;
};

export default async function MemberPage({ params }: MemberPageProps) {
  const { id } = await params;
  const member = await getMember(id);
  if (!member) notFound();

  return <h1>{member.name}</h1>;
}
`,
    focus: ['1-3', '5', '6-7', '8'],
    annotations: [
      { line: 2, text: 'Next 15’ten beri params bir Promise', tone: 'type', from: 0, to: 0 },
      { line: 5, text: 'sayfa async olabilir: veriyi bekleyerek okur', tone: 'info', from: 1, to: 1 },
      { line: 7, text: '1. günün async/await’i, bu kez bileşenin içinde', tone: 'info', from: 2, to: 2 },
      { line: 8, text: 'never döndürür: sonrasında member tanımlı', tone: 'good', from: 3 },
    ],
  }),
  choiceSlide({
    id: 'link',
    block,
    title: 'Link',
    heading: '<a> yerine <Link> ne değiştirir?',
    lang: 'tsx',
    size: 'md',
    code: `
<a href="/members/m01">Ayşe Yılmaz</a>
<Link href="/members/m01">Ayşe Yılmaz</Link>
`,
    options: [
      'Yalnızca görünüm',
      'Sayfa baştan yüklenmez: layout ve içindeki state korunur',
      'Arama motorları bağlantıyı görmez',
      'Hiçbir şey',
    ],
    answer: 1,
    explain: (
      <p>
        <code>{'<Link>'}</code> da bir <code>{'<a>'}</code> üretir, ama tıklamayı yakalayıp yalnızca değişen kısmı
        getirir. Layout’taki favoriler kaybolmaz. Ekranda görünen bağlantıları da önceden hazırlar (prefetch).
      </p>
    ),
  }),
  choiceSlide({
    id: 'env',
    block,
    title: '.env ve NEXT_PUBLIC_',
    heading: 'Tarayıcıda çalışan kod hangisini okuyabilir?',
    lang: 'bash',
    size: 'md',
    filename: '.env.local',
    code: `
API_URL=http://127.0.0.1:4000
DB_PASSWORD=çok-gizli
NEXT_PUBLIC_MAP_KEY=pk_live_93a1
`,
    options: ['Hepsini', 'Yalnızca NEXT_PUBLIC_MAP_KEY', 'Hiçbirini', 'Yalnızca API_URL'],
    answer: 1,
    explain: (
      <p>
        <code>NEXT_PUBLIC_</code> ile başlayanlar derlemede tarayıcıya giden koda gömülür: herkes görebilir. Ötekiler
        yalnızca sunucuda okunur. Bir sırrın adına asla <code>NEXT_PUBLIC_</code> yazılmaz.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-01',
    block,
    title: 'Birlikte: liste ve detay sayfası',
    minutes: 10,
    day: 'day-4',
    mode: 'together',
    tasks: [
      {
        folder: '01-routes',
        open: ['app/members/page.tsx', 'app/members/[id]/page.tsx'],
        read: ['lib/members.ts'],
        todo: [
          'Listedeki her isim <Link> ile kendi sayfasına gitsin.',
          'Detay sayfası params’tan id’yi okuyup üyeyi göstersin.',
          'Olmayan üyede notFound(), altta “Ekibe dön”.',
        ],
      },
    ],
    tip: <>Next testlerde çalışmıyor: sayfalar düz fonksiyon gibi çağrılıyor, notFound’un yerinde bir sahtesi var.</>,
  }),
  demoSlide({
    id: 'render-strategies',
    block,
    title: 'HTML nerede, ne zaman üretiliyor?',
    lead: 'Dört strateji, aynı ekip listesi.',
    steps: 4,
    render: (step) => <RenderStrategyDemo step={step} />,
  }),
  roundSlide({
    id: 'which-strategy',
    block,
    title: 'Hangi strateji?',
    lead: 'Her senaryoda parmakla: 1 CSR, 2 SSR, 3 SSG, 4 ISR.',
    choices: ['CSR', 'SSR', 'SSG', 'ISR'],
    items: [
      {
        label: 'Hakkımızda sayfası',
        prompt: 'Şirketin “Hakkımızda” sayfası. Yılda bir değişiyor.',
        answer: 2,
        why: 'İçerik derlemede bilinir ve herkese aynıdır: bir kez üret, hep aynısını gönder.',
      },
      {
        label: 'Filtreli ekip listesi',
        prompt:
          'Ekip dizininde /members?department=Frontend. Bağlantı paylaşılabilmeli, liste her açılışta güncel olmalı.',
        answer: 1,
        why: 'Adres her istekte farklı olabilir ve veri taze olmalı: HTML istek anında üretilir.',
      },
      {
        label: 'Ürün kataloğu',
        prompt: '10.000 ürünlük katalog. Fiyatlar saatte bir güncelleniyor, birkaç dakikalık gecikme sorun değil.',
        answer: 3,
        why: 'Her istekte üretmek pahalı, bir kez üretmek yetersiz: belli aralıklarla tazele.',
      },
      {
        label: 'Canlı yönetim grafiği',
        prompt: 'Giriş yapmış yöneticinin panelinde saniyede bir güncellenen grafik. Arama motoru görmeyecek.',
        answer: 0,
        why: 'Veri sürekli değişiyor ve tarayıcıda yaşıyor. Sayfa kabuğu sunucudan gelebilir, grafik tarayıcıda çizilir.',
      },
      {
        label: 'Blog yazısı',
        prompt: 'Bir blog yazısı. Yazar ara sıra küçük düzeltmeler yapıyor.',
        answer: 3,
        why: 'Neredeyse statik, ara sıra değişiyor: bir kez üret, değişince ya da belli aralıklarla yenile.',
      },
    ],
  }),
  codeSlide({
    id: 'build-output',
    block,
    title: 'Next.js stratejiyi koddan çıkarır',
    lead: 'Lab çözümünün next build çıktısı:',
    lang: 'bash',
    size: 'md',
    code: `
Route (app)
┌ ○ /
├ ○ /_not-found
├ ƒ /members
└ ƒ /members/[id]

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
`,
    focus: ['2-3', '4-5'],
    annotations: [
      { line: 2, text: 'istek anında hiçbir şey okumuyor: derlemede bir kez (SSG)', tone: 'good', from: 0, to: 0 },
      { line: 4, text: 'searchParams okuyor: her istekte sunucuda (SSR)', tone: 'info', from: 1 },
      { line: 5, text: 'adresteki id’ye göre: her istekte', tone: 'info', from: 1 },
    ],
  }),
  demoSlide({
    id: 'hydration-demo',
    block,
    title: 'Hydration: HTML’e can vermek',
    lead: 'Sunucu HTML’i gönderir. Tarayıcıda React aynı bileşenleri bir kez daha çizer, eşleşirse yalnızca olayları bağlar.',
    steps: 1,
    render: () => <HydrationDemo />,
  }),
  choiceSlide({
    id: 'hydration-predict',
    block,
    title: 'Hydration',
    heading: 'Bu sayfa açılınca ne olur?',
    lang: 'tsx',
    size: 'sm',
    code: `
'use client';

export function ThemeBadge() {
  const theme = typeof window === 'undefined'
    ? 'light'
    : localStorage.getItem('theme') ?? 'light';

  return <p>Tema: {theme}</p>;
}
`,
    options: [
      'Sorunsuz çalışır',
      'Sunucuda localStorage hatası',
      'Kayıtlı tema dark ise hydration hatası',
      'Tema hep light kalır',
    ],
    answer: 2,
    explain: (
      <p>
        Sunucu “light” çizdi, tarayıcı “dark” çiziyor: HTML eşleşmiyor. <code>typeof window</code> kontrolü sunucudaki
        çöküşü önler ama farkı yaratır. Doğrusu tarayıcıya ait değeri <code>useSyncExternalStore</code> ile okumak.
      </p>
    ),
  }),
  listSlide({
    id: 'hydration-tools',
    block,
    title: 'Üç sebep, üç araç',
    items: [
      <span className="recap-row">
        <b>Saat, tarih: farkı kaçınılmaz</b>
        <span>
          <code>suppressHydrationWarning</code>, yalnızca o öğede
        </span>
      </span>,
      <span className="recap-row">
        <b>Ekran genişliği, localStorage</b>
        <span>
          <code>useSyncExternalStore</code> ve bir sunucu değeri
        </span>
      </span>,
      <span className="recap-row">
        <b>Rastgele ya da sayaçla id</b>
        <span>
          <code>useId</code>
        </span>
      </span>,
      <span className="recap-row">
        <b>Tarayıcı eklentisi HTML’i değiştirdi</b>
        <span>Sizin hatanız değil: gizli pencerede deneyin</span>
      </span>,
    ],
  }),
  exerciseSlide({
    id: 'ex-02',
    block,
    title: 'Birlikte: hydration hataları',
    minutes: 15,
    day: 'day-4',
    mode: 'together',
    tasks: [
      {
        folder: '02-hydration',
        open: ['LastUpdated.tsx', 'useIsMobile.ts', 'SearchField.tsx'],
        run: ['npm run day4 -- 02', 'npm run day4:lint'],
        todo: [
          'Saat: farkın bilerek kabul edildiğini söyleyin.',
          'Ekran genişliği: useSyncExternalStore ile, sunucu değeriyle.',
          'Rastgele id yerine iki tarafta aynı çıkan bir id.',
        ],
      },
    ],
    tip: (
      <>
        Testler Next’in yaptığını yapıyor: önce sunucuda HTML, sonra tarayıcıda hydration. Lint, id için ipucu veriyor.
      </>
    ),
  }),
];
