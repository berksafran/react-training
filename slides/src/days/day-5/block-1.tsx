import {
  choiceSlide,
  codeSlide,
  compareSlide,
  demoSlide,
  exerciseSlide,
  listSlide,
  predictSlide,
  roundSlide,
  sectionSlide,
  statementSlide,
  titleSlide,
} from '../../components/layouts';
import type { Slide } from '../../deck/types';
import { MemoDemo } from '../../demos/MemoDemo';

const block = 'b1';

export const intro: Slide[] = [
  titleSlide({
    id: 'title',
    block,
    title: 'Açılış',
    day: '5. Gün',
    heading: 'Performans ve React 19',
    sub: 'Yavaşlığı tahminle değil ölçerek bulmak, gereken yerde memoize etmek ve React 19’un beklemeyi, hataları ve ekranlar arası geçişi daha az kodla çözen araçlarını kullanmak.',
    meta: ['09.00–17.00', '9 alıştırma', '1 uygulama', 'İlk testiniz', 'Gün sonu quiz'],
  }),
  listSlide({
    id: 'agenda',
    block,
    title: 'Bugünün akışı',
    items: [
      <span className="agenda-row">
        <b>09.00</b> Memoization: önce ölç
      </span>,
      <span className="agenda-row">
        <b>10.45</b> React 19 (1): bekleme ve akıcılık
      </span>,
      <span className="agenda-row">
        <b>13.30</b> React 19 (2): daha az kod
      </span>,
      <span className="agenda-row">
        <b>15.15</b> Uygulama: yavaş ekip dizinini hızlandırmak
      </span>,
      <span className="agenda-row">
        <b>16.15</b> İlk testiniz, quiz ve kapanış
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
npm install
npm run day5
npm run day5:lab
`,
    annotations: [
      { line: 1, text: 'günün alıştırmaları: day-5/exercises', tone: 'info' },
      { line: 2, text: 'bir paket eklendi: React Compiler alıştırması için', tone: 'info' },
      { line: 3, text: 'testler izleme modunda, çoğu kırmızı', tone: 'info' },
      { line: 4, text: 'ikinci terminalde, öğleden sonra: yavaş ekip dizini, localhost:5173', tone: 'info' },
    ],
  }),
  choiceSlide({
    id: 'warmup-server',
    block,
    title: 'Isınma: dünden',
    heading: 'app/members/page.tsx neden hata veriyor?',
    lang: 'tsx',
    size: 'sm',
    code: `
export default function MembersPage() {
  const [query, setQuery] = useState('');
  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;
}
`,
    options: [
      'page.tsx’ten default export yapılamaz',
      'Server Component’te state ve olay yok: bu parça bir Client Component olmalı',
      'useState yalnızca layout’ta çalışır',
      'input’un name’i eksik',
    ],
    answer: 1,
    explain: (
      <p>
        App Router’da her bileşen varsayılan olarak sunucuda çalışır. State ve <code>onChange</code> tarayıcı ister: bu
        kısım <code>'use client'</code> ile işaretli ayrı bir dosyaya taşınır, sayfa Server Component kalır.
      </p>
    ),
  }),
  choiceSlide({
    id: 'warmup-url',
    block,
    title: 'Isınma: dünden',
    heading: 'Filtreyi state yerine adreste tutmanın kazancı ne?',
    options: [
      'Sayfa daha hızlı çizilir',
      'Bağlantı paylaşılabilir, geri tuşu ve yenileme filtreyi korur',
      'Daha az kod yazılır',
      'Hydration hatası olmaz',
    ],
    answer: 1,
    explain: (
      <p>
        Adres, sayfanın paylaşılabilir hâlidir. Sunucu da filtreyi adresten okuyup listeyi hazır gönderebilir. Bugün
        aynı listeyi tarayıcıda, yazarken takılmayacak şekilde süzeceğiz.
      </p>
    ),
  }),
  choiceSlide({
    id: 'warmup-race',
    block,
    title: 'Isınma: dünden',
    heading: 'Hızlıca iki kişiye tıklanıyor. Panelde neden ilk kişi kalıyor?',
    lang: 'tsx',
    size: 'sm',
    code: `
useEffect(() => {
  fetchMember(memberId).then(setMember);
}, [memberId]);
`,
    options: [
      'fetch önbelleğe alıyor',
      'İlk cevap sonra geldi ve ikincinin üstüne yazdı: race condition',
      'memberId değişince effect çalışmıyor',
      'setMember asenkron',
    ],
    answer: 1,
    explain: (
      <p>
        Cevaplar ağdan karışık sırayla dönebilir. Dün çözüm: cleanup’ta <code>ignore = true</code>. Bugün öğleden sonra
        aynı sorunu React 19’un <code>use()</code>’u ile, hiç effect yazmadan çözeceğiz.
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
    heading: 'Memoization: önce ölç',
    points: ['Render ne zaman pahalı?', 'Profiler ile ölçmek', 'memo ve useCallback', 'useMemo', 'React Compiler'],
  }),
  statementSlide({
    id: 'measure-first',
    block,
    title: 'Önce ölç',
    statement: 'Önce ölç, sonra hızlandır.',
    sub: 'Çoğu render milisaniyenin altında biter. Memoization ücretsiz değil: kodu uzatır, her render’da karşılaştırma yapar ve yanlış kullanılınca hiçbir şey kazandırmaz.',
  }),
  listSlide({
    id: 'when-expensive',
    block,
    title: 'Render ne zaman pahalı olur?',
    reveal: true,
    items: [
      <span>
        <b>Çok bileşen:</b> yüzlerce kart, uzun bir tablo, her satırda menüler ve rozetler.
      </span>,
      <span>
        <b>Ağır hesap:</b> her render’da sıralama, gruplama, grafik verisi üretme.
      </span>,
      <span>
        <b>Sık tetiklenen render:</b> her tuş, her kaydırma, her saniye çalışan bir zamanlayıcı.
      </span>,
      <span>
        <b>Ölçü:</b> tuş ile ekran arasında 100 ms’yi geçen her gecikme hissedilir. Altı genelde dert değil.
      </span>,
    ],
  }),
  listSlide({
    id: 'profiler',
    block,
    title: 'React DevTools Profiler',
    reveal: true,
    items: [
      <span>
        <b>Görmek:</b> Components sekmesi, ⚙ → “Highlight updates when components render”. Render olan bileşenin
        çerçevesi yanar.
      </span>,
      <span>
        <b>Kaydetmek:</b> Profiler sekmesi → ● kaydet → etkileşimi yap → durdur.
      </span>,
      <span>
        <b>Okumak:</b> flamegraph’ta gri bileşen render olmadı; renkli olanın genişliği süresi. Sarı, uzun demek.
      </span>,
      <span>
        <b>Nedenini sormak:</b> ⚙ → “Record why each component rendered”. Bileşene tıklayınca “Props changed: onToggle”
        gibi bir cevap verir.
      </span>,
    ],
  }),
  choiceSlide({
    id: 'predict-rows',
    block,
    title: 'Tahmin',
    heading: 'Not kutusuna bir harf yazılıyor. Kaç MemberRow render olur?',
    lang: 'tsx',
    size: 'sm',
    code: `
function Directory({ members }: { members: Member[] }) {
  const [note, setNote] = useState('');
  return (
    <>
      <textarea value={note} onChange={(e) => setNote(e.target.value)} />
      {members.map((member) => (
        <MemberRow key={member.id} member={member} />
      ))}
    </>
  );
}
// members: 20 kişi
`,
    options: ['0', '1', '20', '21'],
    answer: 2,
    explain: (
      <p>
        <code>Directory</code>’nin state’i değişti: kendisi ve altındaki her bileşen render olur. Satırların props’u
        değişmedi, ama React bunu varsayılan olarak kontrol etmez.
      </p>
    ),
  }),
  codeSlide({
    id: 'memo',
    block,
    title: 'memo: props değişmediyse atla',
    lang: 'tsx',
    size: 'md',
    code: `
import { memo } from 'react';

export const MemberRow = memo(function MemberRow({
  member,
  isFavorite,
  onToggle,
}: MemberRowProps) {
  return (
    <li>
      {member.name}
      <button onClick={() => onToggle(member.id)}>{isFavorite ? '★' : '☆'}</button>
    </li>
  );
});
`,
    focus: ['3', '3-7'],
    annotations: [
      { line: 3, text: 'her prop’u bir öncekiyle Object.is ile karşılaştırır', tone: 'info', from: 0, to: 0 },
      { line: 7, text: 'hepsi aynıysa render atlanır, eski sonuç kullanılır', tone: 'good', from: 1 },
    ],
  }),
  predictSlide({
    id: 'reference',
    block,
    title: 'Referans eşitliği',
    heading: 'Konsolda ne yazar?',
    lang: 'ts',
    size: 'md',
    code: `
const a = { gap: 8 };
const b = { gap: 8 };
console.log(a === b);

const f = () => {};
console.log(f === f);
console.log((() => {}) === (() => {}));
`,
    output: ['false', 'true', 'false'],
    explain: (
      <p>
        Nesne ve fonksiyonlar içeriğe göre değil, adrese göre karşılaştırılır. Bileşenin içinde yazılan her{' '}
        <code>{'{ }'}</code>, <code>{'[ ]'}</code> ve <code>{'() => {}'}</code> her render’da yeni bir adres demek.
      </p>
    ),
  }),
  choiceSlide({
    id: 'memo-broken',
    block,
    title: 'Tahmin',
    heading: 'MemberRow memo’lu. Not yazınca satırlar yine render oluyor. Neden?',
    lang: 'tsx',
    size: 'sm',
    code: `
{members.map((member) => (
  <MemberRow
    key={member.id}
    member={member}
    isFavorite={favoriteIds.includes(member.id)}
    onToggle={(id) => toggleFavorite(id)}
  />
))}
`,
    options: [
      'memo yalnızca class bileşenlerde çalışır',
      'onToggle her render’da yeni bir fonksiyon: props değişmiş sayılır',
      'key yanlış',
      'isFavorite her render’da hesaplanıyor',
    ],
    answer: 1,
    explain: (
      <p>
        <code>isFavorite</code> bir boolean: değeri aynıysa eşit. <code>onToggle</code> ise her render’da yeni bir ok
        fonksiyonu. Tek bir prop değişince memo bütün kontrolü kaybeder.
      </p>
    ),
  }),
  demoSlide({
    id: 'memo-demo',
    block,
    title: 'Canlı: memo ve useCallback',
    lead: 'Not kutusuna yazın, sonra yıldızlara basın. Çerçevesi yanan kart render oldu.',
    steps: 1,
    render: () => <MemoDemo />,
    code: [
      {
        label: 'İki düğme de kapalı',
        tone: 'bad',
        code: `
function Directory() {
  const [note, setNote] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const onToggle = (id: string) => setFavorites((ids) => toggle(ids, id));

  return members.map((member) => (
    <Card
      key={member.id}
      {...member}
      isFavorite={favorites.includes(member.id)}
      onToggle={onToggle}
    />
  ));
}
`,
        annotations: [
          { line: 5, text: 'her render’da yeni fonksiyon', tone: 'bad' },
          { line: 8, text: 'memo’suz: her render’da çizilir', tone: 'bad' },
        ],
      },
      {
        label: 'memo + useCallback',
        tone: 'good',
        code: `
const MemoCard = memo(Card);

function Directory() {
  const [note, setNote] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const onToggle = useCallback((id: string) => setFavorites((ids) => toggle(ids, id)), []);

  return members.map((member) => (
    <MemoCard
      key={member.id}
      {...member}
      isFavorite={favorites.includes(member.id)}
      onToggle={onToggle}
    />
  ));
}
`,
        annotations: [
          { line: 1, text: 'props aynıysa render’ı atla', tone: 'good' },
          { line: 7, text: 'hep aynı fonksiyon', tone: 'good' },
        ],
      },
    ],
  }),
  compareSlide({
    id: 'use-callback',
    block,
    title: 'useCallback: aynı fonksiyonu sakla',
    left: {
      label: 'Her render’da yeni fonksiyon',
      tone: 'bad',
      lang: 'tsx',
      size: 'xs',
      code: `
const toggleFavorite = (id: string) => {
  setFavoriteIds(
    favoriteIds.includes(id)
      ? favoriteIds.filter((other) => other !== id)
      : [...favoriteIds, id],
  );
};
`,
    },
    right: {
      label: 'Bağımlılık değişmedikçe aynı fonksiyon',
      tone: 'good',
      lang: 'tsx',
      size: 'xs',
      code: `
const toggleFavorite = useCallback((id: string) => {
  setFavoriteIds((ids) =>
    ids.includes(id)
      ? ids.filter((other) => other !== id)
      : [...ids, id],
  );
}, []);
`,
    },
    revealRight: true,
    footer: (
      <p>
        Önceki değerden hesaplayan güncelleme (<code>{'ids => …'}</code>) sayesinde fonksiyon <code>favoriteIds</code>’e
        bakmıyor: bağımlılık listesi boş kalıyor, fonksiyon hiç değişmiyor.
      </p>
    ),
  }),
  codeSlide({
    id: 'use-memo',
    block,
    title: 'useMemo: hesabı ve sonucunu sakla',
    lang: 'tsx',
    size: 'md',
    code: `
function TeamStats({ members }: { members: Member[] }) {
  const [isCompact, setIsCompact] = useState(false);

  const stats = useMemo(() => computeStats(members), [members]);
  const rows = useMemo(() => Object.entries(stats.byDepartment), [stats]);

  return <DepartmentChart rows={rows} compact={isCompact} />;
}
`,
    focus: ['4', '5', '7'],
    annotations: [
      { line: 4, text: 'pahalı hesap yalnızca members değişince', tone: 'good', from: 0, to: 0 },
      {
        line: 5,
        text: 'ucuz ama her seferinde yeni bir dizi: memo’lu grafiğe aynı dizi gitsin',
        tone: 'info',
        from: 1,
        to: 1,
      },
      { line: 7, text: 'isCompact değişince hesap yok; grafik yalnızca compact için çizilir', tone: 'good', from: 2 },
    ],
  }),
  roundSlide({
    id: 'memo-or-not',
    block,
    title: 'Memoize etmeli mi?',
    lead: 'Parmakla: 1 Gerekli, 2 Gereksiz.',
    choices: ['Gerekli', 'Gereksiz'],
    items: [
      {
        label: 'Sayıyı ikiyle çarpmak',
        prompt: (
          <>
            <code>const double = useMemo(() =&gt; count * 2, [count]);</code>
          </>
        ),
        answer: 1,
        why: 'Hesap bir çarpma. useMemo’nun kendisi, bağımlılık karşılaştırmasıyla, bundan pahalı.',
      },
      {
        label: 'Yirmi pahalı kart',
        prompt: 'Not yazınca yirmi kartın hepsi yeniden çiziliyor, Profiler her tuşta 120 ms gösteriyor.',
        answer: 0,
        why: 'Ölçtük ve hissediliyor: kartlara memo, onlara giden fonksiyonlara useCallback.',
      },
      {
        label: 'Düz bir button’a onClick',
        prompt: (
          <>
            <code>{'<button onClick={useCallback(() => save(), [])}>'}</code>
          </>
        ),
        answer: 1,
        why: 'button memo’lu bir bileşen değil: aynı fonksiyonu almasının hiçbir faydası yok.',
      },
      {
        label: 'Her tuşta bin satırı sıralamak',
        prompt: 'Arama kutusunun yanındaki tablo, her render’da bin satırı sıralıyor.',
        answer: 0,
        why: 'Ağır hesap, sık render: useMemo ile yalnızca satırlar ya da sıralama değişince.',
      },
      {
        label: 'children alan memo’lu Layout',
        prompt: (
          <>
            <code>{'const Layout = memo(…)'}</code> ve kullanımı <code>{'<Layout><Page /></Layout>'}</code>
          </>
        ),
        answer: 1,
        why: '<Page /> her render’da yeni bir element: children hep değişmiş sayılır, memo her seferinde boşa karşılaştırır.',
      },
    ],
  }),
  exerciseSlide({
    id: 'ex-01-02',
    block,
    title: 'Alıştırma: ölçerek memoize etmek',
    minutes: 25,
    day: 'day-5',
    tasks: [
      {
        folder: '01-memo',
        open: ['Directory.tsx', 'MemberRow.tsx'],
        todo: [
          'Not yazınca satırlar yeniden render olmasın.',
          'Önce yalnızca memo: testler neden hâlâ kırmızı?',
          'Yıldıza basınca yalnızca o satır render olsun.',
        ],
      },
      {
        folder: '02-use-memo',
        open: ['TeamStats.tsx'],
        read: ['stats.ts', 'DepartmentChart.tsx'],
        todo: [
          'Görünümü değiştirince istatistik yeniden hesaplanmasın.',
          'Grafiğe giden satırlar da aynı dizi kalsın.',
        ],
      },
    ],
    tip: <>Testler render’ları sayıyor: hangi sayının beklendiğini test adından okuyun.</>,
  }),
  statementSlide({
    id: 'compiler',
    block,
    title: 'React Compiler',
    statement: 'Bu işi derleyici yapsa?',
    sub: 'React Compiler, bileşenleri derlerken memoization’ı kendisi ekler: memo, useMemo ve useCallback yazmanıza gerek kalmaz. Next.js 16’da bir ayar, Vite’ta bir Babel eklentisi.',
  }),
  compareSlide({
    id: 'compiler-output',
    block,
    title: 'Derleyici ne üretir?',
    left: {
      label: 'Sizin yazdığınız',
      tone: 'neutral',
      lang: 'tsx',
      size: 'xs',
      code: `
function Directory({ members }) {
  const [note, setNote] = useState('');
  const toggle = (id) => setFavorites(…);

  return (
    <>
      <textarea value={note} … />
      <MemberList
        members={members}
        onToggle={toggle}
      />
    </>
  );
}
`,
    },
    right: {
      label: 'Derlenmiş hâli (sadeleştirilmiş)',
      tone: 'good',
      lang: 'tsx',
      size: 'xs',
      code: `
function Directory({ members }) {
  const $ = _c(4);
  const [note, setNote] = useState('');
  let toggle;
  if ($[0] === undefined) {
    toggle = (id) => setFavorites(…);
    $[0] = toggle;
  } else toggle = $[0];

  let list;
  if ($[1] !== members) {
    list = <MemberList members={members}
             onToggle={toggle} />;
    $[1] = members; $[2] = list;
  } else list = $[2];
  …
`,
    },
    footer: (
      <p>
        Her bileşene küçük bir önbellek (<code>$</code>) eklenir. Girdiler aynıysa eski fonksiyon ve eski JSX
        kullanılır: React aynı elemanı görünce o alt ağacı atlar.
      </p>
    ),
  }),
  listSlide({
    id: 'compiler-rules',
    block,
    title: 'Derleyici kurallara uyan kodu derler',
    reveal: true,
    items: [
      <span>
        <b>Render saf olmalı:</b> aynı props ve state, aynı sonuç. Dışarıdaki bir değişkeni değiştirmek yok.
      </span>,
      <span>
        <b>Props ve state değiştirilmez:</b> <code>members.sort()</code> yerine <code>[...members].sort()</code>.
      </span>,
      <span>
        <b>Render sırasında ref okunmaz, yazılmaz:</b> <code>renders.current += 1</code> gibi bir sayaç derlemeyi
        durdurur.
      </span>,
      <span>
        <b>Lint söyler:</b> <code>eslint-plugin-react-hooks</code>’un yeni kuralları derleyicinin kurallarıdır. Lint
        hatası olan bileşen derlenmez, hızlanmaz.
      </span>,
    ],
  }),
  codeSlide({
    id: 'compiler-setup',
    block,
    title: 'Açmak',
    lang: 'ts',
    size: 'md',
    code: `
// next.config.ts
const nextConfig: NextConfig = {
  reactCompiler: true,
};

// vite.config.ts (@vitejs/plugin-react 5)
react({ babel: { plugins: ['babel-plugin-react-compiler'] } })
`,
    focus: ['1-4', '6-7'],
    annotations: [
      { line: 3, text: 'Next.js 16: tek satır, paket: babel-plugin-react-compiler', tone: 'info', from: 0, to: 0 },
      {
        line: 7,
        text: 'Vite: Babel eklentisi olarak; eklentinin 6. sürümünde Babel ayrıca eklenir',
        tone: 'info',
        from: 1,
      },
    ],
  }),
  exerciseSlide({
    id: 'ex-03',
    block,
    title: 'Birlikte: memo’ları silmek',
    minutes: 15,
    day: 'day-5',
    mode: 'together',
    tasks: [
      {
        folder: '03-compiler',
        open: ['Directory.tsx', 'MemberRow.tsx'],
        todo: [
          'Bu klasör React Compiler ile derleniyor. memo ve useCallback’i silin.',
          'Not yazınca satırlar yine render oluyor. Derleyici neden vazgeçti?',
          'Kuralı çiğneyen kodu kaldırın.',
        ],
      },
    ],
    tip: (
      <>
        <code>npm run day5:lint</code> derleyicinin hangi satırda vazgeçtiğini söylüyor.
      </>
    ),
  }),
];
