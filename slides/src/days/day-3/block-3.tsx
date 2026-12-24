import {
  choiceSlide,
  codeSlide,
  compareSlide,
  demoSlide,
  exerciseSlide,
  roundSlide,
  sectionSlide,
  statementSlide,
} from '../../components/layouts';
import type { Slide } from '../../deck/types';
import { DebounceTimelineDemo } from '../../demos/DebounceTimelineDemo';
import { EffectTimelineDemo } from '../../demos/EffectTimelineDemo';

const block = 'b3';

export const block3: Slide[] = [
  sectionSlide({
    id: 'b3-section',
    block,
    title: 'Blok 3',
    time: '13.30–15.00',
    heading: 'useEffect tuzakları',
    points: [
      'Effect ne içindir?',
      'Effect gerekir mi?',
      'Üç klasik hata: canlı bozup düzeltme',
      'useDebounce',
      'Bonus: useEffectEvent',
    ],
  }),
  statementSlide({
    id: 'effect-what',
    block,
    title: 'Effect ne içindir?',
    statement: (
      <>
        Effect, bileşeni React’in <em>dışındaki</em> bir sistemle eşitlemek içindir.
      </>
    ),
    sub: 'Sayfa başlığı, zamanlayıcı, WebSocket bağlantısı, tarayıcı olayları, bir sunucu isteği. Ekranda ne çizileceğini hesaplamak effect’in işi değil.',
  }),
  demoSlide({
    id: 'effect-timeline',
    block,
    title: 'Effect ne zaman çalışır?',
    lead: 'Her düğmeden önce tahmin: günlüğe ne düşecek?',
    steps: 1,
    render: () => <EffectTimelineDemo />,
  }),
  codeSlide({
    id: 'effect-anatomy',
    block,
    title: 'Bir effect’in parçaları',
    lang: 'tsx',
    size: 'md',
    code: `
useEffect(() => {
  const connection = connect(roomId);
  return () => connection.disconnect();
}, [roomId]);

useEffect(() => { … });
useEffect(() => { … }, []);
useEffect(() => { … }, [roomId]);
`,
    focus: ['1-4', '3', '4', '6', '7', '8'],
    annotations: [
      { line: 2, text: 'kurulum: render ekrana yansıdıktan sonra', tone: 'info', from: 0, to: 0 },
      { line: 3, text: 'cleanup: yeniden çalışmadan önce ve kalkarken', tone: 'info', from: 1, to: 1 },
      { line: 4, text: 'effect’in okuduğu her reaktif değer burada', tone: 'info', from: 2, to: 2 },
      { line: 6, text: 'her render’dan sonra', tone: 'bad', from: 3, to: 3 },
      { line: 7, text: 'yalnızca ilk çizimde', tone: 'info', from: 4, to: 4 },
      { line: 8, text: 'roomId değiştikçe', tone: 'good', from: 5 },
    ],
  }),
  roundSlide({
    id: 'effect-or-not',
    block,
    title: 'Effect gerekir mi?',
    lead: 'Başparmak yukarı: gerekir. Aşağı: gerekmez.',
    choices: ['Effect gerekir', 'Effect gerekmez'],
    items: [
      {
        label: 'Sekme başlığı',
        prompt: 'Sekme başlığında favori sayısını göstermek.',
        answer: 0,
        why: (
          <>
            <code>document.title</code> React’in dışında: onu state ile eşitlemek effect’in tam işi.
          </>
        ),
      },
      {
        label: 'Tam ad',
        prompt: 'Ad ve soyad props’tan tam adı oluşturmak.',
        answer: 1,
        why: 'Render sırasında hesaplanır. Effect ile yazmak bir render gecikmeli, iki render’lık bir sonuç verir.',
      },
      {
        label: 'Kaydet isteği',
        prompt: '“Kaydet” butonuna basınca formu sunucuya göndermek.',
        answer: 1,
        why: 'Bunu kullanıcının bir eylemi tetikliyor: event handler’ın işi. Effect, “ekranda olduğu için” çalışması gereken kod içindir.',
      },
      {
        label: 'Canlı bağlantı',
        prompt: 'Bileşen ekranda olduğu sürece bir bildirim kanalına bağlı kalmak.',
        answer: 0,
        why: 'Dış bir sistemle eşitleme: bağlan, ve bileşen kalkınca cleanup ile ayrıl.',
      },
      {
        label: 'Filtreli liste',
        prompt: 'Liste ya da arama değişince süzülmüş listeyi bir state’e yazmak.',
        answer: 1,
        why: 'Sabahki 04-derive-state: türetilmiş veri.',
      },
      {
        label: 'Pencere genişliği',
        prompt: 'Pencere genişliğini dinleyip dar ekranda kompakt görünüme geçmek.',
        answer: 0,
        why: (
          <>
            <code>resize</code> olayına abone olmak bir dış sistem. Cleanup’ta aboneliği kaldırmayı unutmayalım.
          </>
        ),
      },
    ],
  }),
  choiceSlide({
    id: 'break-loop',
    block,
    title: 'Canlı bozma 1',
    heading: 'Bu bileşen ekrana gelince ne olur?',
    lang: 'tsx',
    size: 'md',
    code: `
function VisitCounter() {
  const [visits, setVisits] = useState(0);

  useEffect(() => {
    setVisits(visits + 1);
  }, [visits]);

  return <p>{visits} ziyaret</p>;
}
`,
    options: ['1 ziyaret yazar', '0 ziyaret yazar', 'Sonsuz döngüye girer', 'Derlenmez'],
    answer: 2,
    explain: (
      <p>
        Effect <code>visits</code>’i değiştiriyor, <code>visits</code> değişince effect yeniden çalışıyor. Bağımlılıktaki bir
        state’i effect içinde koşulsuz güncellemek döngüdür. Çoğu zaman çözüm effect’i tamamen kaldırmak.
      </p>
    ),
  }),
  choiceSlide({
    id: 'break-object',
    block,
    title: 'Canlı bozma 2',
    heading: 'Bu effect ne sıklıkla çalışır?',
    lang: 'tsx',
    size: 'md',
    code: `
function TeamList({ department }: { department: string }) {
  const filters = { department, active: true };

  useEffect(() => {
    trackView(filters);
  }, [filters]);
  // …
}
`,
    options: ['Yalnızca ilk çizimde', 'department değişince', 'Her render’da', 'Hiç'],
    answer: 2,
    explain: (
      <p>
        <code>filters</code> her render’da yeni bir nesne: içi aynı olsa da referans farklı. Effect her seferinde “değişti” der.
        Çözüm: nesneyi effect’in içinde oluşturup bağımlılığa <code>department</code>’ı yazmak.
      </p>
    ),
  }),
  compareSlide({
    id: 'break-cleanup',
    block,
    title: 'Canlı bozma 3: cleanup',
    lead: 'Saat sayfasından çıkınca zamanlayıcı ne oluyor?',
    left: {
      label: 'Cleanup yok',
      tone: 'bad',
      lang: 'tsx',
      code: `
useEffect(() => {
  setInterval(() => setNow(new Date()), 1000);
}, []);
`,
    },
    right: {
      label: 'Cleanup ile',
      tone: 'good',
      lang: 'tsx',
      code: `
useEffect(() => {
  const id = setInterval(() => setNow(new Date()), 1000);
  return () => clearInterval(id);
}, []);
`,
    },
    revealRight: true,
  }),
  exerciseSlide({
    id: 'ex-07',
    block,
    title: 'Birlikte: effect hataları',
    minutes: 15,
    day: 'day-3',
    mode: 'together',
    tasks: [
      {
        folder: '07-effect-bugs',
        open: ['FavoritesTitle.tsx', 'Clock.tsx', 'FullName.tsx'],
        todo: [
          'FavoritesTitle: sayı değişince başlık değişmiyor.',
          'Clock: bileşen kalkınca zamanlayıcı duruyor mu?',
          'FullName: effect’e gerek var mı?',
        ],
      },
    ],
    tip: (
      <>
        Dördüncü bileşen (<code>SearchLogger.tsx</code>) bonus: vakit kalırsa <code>useEffectEvent</code> ile birlikte çözeriz.
      </>
    ),
  }),
  demoSlide({
    id: 'debounce-demo',
    block,
    title: 'Debounce: kullanıcı yazmayı bırakınca',
    lead: 'Hızlıca bir isim yazalım ve istek sayılarına bakalım.',
    steps: 1,
    render: () => <DebounceTimelineDemo />,
  }),
  codeSlide({
    id: 'use-debounce',
    block,
    title: 'useDebounce',
    lang: 'ts',
    size: 'md',
    filename: '08-use-debounce/useDebounce.ts',
    code: `
function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}

const debouncedQuery = useDebounce(query, 300);
`,
    focus: ['1', '4-7', '6', '12'],
    annotations: [
      { line: 1, text: 'generic: metin verince metin, sayı verince sayı', tone: 'type', from: 0, to: 0 },
      { line: 5, text: 'zamanlayıcı bir dış sistem', tone: 'info', from: 1, to: 1 },
      { line: 6, text: 'yeni tuş gelince eski zamanlayıcı iptal', tone: 'good', from: 2, to: 2 },
      { line: 12, text: 'input query’yi, liste debouncedQuery’yi kullanır', tone: 'info', from: 3 },
    ],
  }),
  exerciseSlide({
    id: 'ex-08',
    block,
    title: 'Birlikte: useDebounce',
    minutes: 10,
    day: 'day-3',
    mode: 'together',
    tasks: [
      {
        folder: '08-use-debounce',
        open: ['useDebounce.ts', 'DebouncedSearch.tsx'],
        run: ['npm run day3 -- 08'],
        todo: ['useDebounce’u generic yazalım, cleanup ile.', 'DebouncedSearch her harfte değil, 300 ms durunca arasın.'],
      },
    ],
    tip: (
      <>
        08’in testleri sahte zamanlayıcı kullanıyor: 300 ms’nin geçtiğine test karar veriyor. Vakit kalırsa bonus: 07’deki{' '}
        <code>SearchLogger.tsx</code>.
      </>
    ),
  }),
  compareSlide({
    id: 'effect-event',
    block,
    title: 'Bonus: useEffectEvent',
    lead: 'Effect bir değeri okuyor, ama o değer değişti diye yeniden çalışmamalı.',
    left: {
      label: 'Departman değişince de kayıt düşüyor',
      tone: 'bad',
      lang: 'tsx',
      size: 'sm',
      code: `
useEffect(() => {
  onSearch(query, department);
}, [query, department, onSearch]);
`,
    },
    right: {
      label: 'Yalnızca arama değişince',
      tone: 'good',
      lang: 'tsx',
      size: 'sm',
      code: `
const logSearch = useEffectEvent((searched: string) =>
  onSearch(searched, department),
);

useEffect(() => {
  logSearch(query);
}, [query]);
`,
    },
    revealRight: true,
    footer: (
      <p className="lead">
        Effect event’i reaktif değildir: her zaman güncel <code>department</code>’ı görür, ama effect’i tetiklemez.
      </p>
    ),
  }),
];
