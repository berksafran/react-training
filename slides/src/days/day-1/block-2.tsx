import { codeSlide, compareSlide, demoSlide, exerciseSlide, predictSlide, sectionSlide } from '../../components/layouts';
import type { Slide } from '../../deck/types';
import { AsyncWaterfall } from '../../demos/AsyncWaterfall';
import { MemoryDiagram } from '../../demos/MemoryDiagram';
import { MINI_APP_STEPS, MiniAppPreview } from '../../demos/MiniAppPreview';
import { ReduceTable } from '../../demos/ReduceTable';

const block = 'b2';

const SORT_CODE = `
const team = ['Zeynep', 'Ayşe', 'Mehmet'];
const sorted = team.sort();
console.log(team === sorted);

const team2 = ['Zeynep', 'Ayşe', 'Mehmet'];
const sorted2 = team2.toSorted();
`;

const unsorted = (): [string, string][] => [
  ['0', "'Zeynep'"],
  ['1', "'Ayşe'"],
  ['2', "'Mehmet'"],
];
const sortedEntries = (): [string, string][] => [
  ['0', "'Ayşe'"],
  ['1', "'Mehmet'"],
  ['2', "'Zeynep'"],
];

export const block2: Slide[] = [
  sectionSlide({
    id: 'b2-section',
    block,
    title: 'Blok 2',
    time: '10.45–12.30',
    heading: 'Fonksiyonel veri işleme ve async JavaScript',
    points: [
      'Saf fonksiyonlar ve mutasyonsuz güncelleme',
      'map, filter, find, some, every, reduce',
      'sort ile toSorted: yerinde mi, kopya mı?',
      'Promise, async/await, fetch ve hata yönetimi',
      'Mini uygulama: filtrelenebilir ekip listesi',
    ],
  }),
  compareSlide({
    id: 'pure',
    block,
    title: 'Saf fonksiyon: aynı girdi, aynı çıktı, yan etki yok',
    left: {
      label: 'Yan etkili',
      tone: 'bad',
      lang: 'js',
      size: 'md',
      code: `
let total = 0;

function addSkills(member) {
  total += member.skills.length;
  member.counted = true;
  return total;
}
`,
      annotations: [
        { line: 4, text: 'dışarıyı değiştirir', tone: 'bad' },
        { line: 5, text: 'girdiyi değiştirir', tone: 'bad' },
      ],
    },
    right: {
      label: 'Saf',
      tone: 'good',
      lang: 'js',
      size: 'md',
      code: `
function countSkills(members) {
  return members.reduce(
    (sum, m) => sum + m.skills.length,
    0,
  );
}
`,
    },
    footer: <p>Saf fonksiyon test edilebilir, tekrar kullanılabilir ve React’in render modeline uyar.</p>,
    notes: 'Soldaki fonksiyonu iki kez çağırırsan farklı sonuç alırsın. Sağdakini bin kez çağır, hep aynı.',
  }),
  codeSlide({
    id: 'nested-update',
    block,
    title: 'İç içe veriyi mutasyonsuz güncellemek',
    lead: 'Değiştirdiğimiz yola giden her seviyeyi kopyalıyoruz. Diğerleri aynı referansla kalır.',
    lang: 'js',
    size: 'lg',
    code: `
const member = {
  name: 'Ayşe',
  address: { city: 'İstanbul', district: 'Kadıköy' },
};

member.address.city = 'Ankara';

const moved = {
  ...member,
  address: { ...member.address, city: 'Ankara' },
};
`,
    focus: ['1-4,6', '1-4,8-11'],
    annotations: [
      { line: 6, text: 'mutasyon: orijinal değişti', tone: 'bad', from: 0, to: 0 },
      { line: 9, text: 'yeni üye', tone: 'good', from: 1 },
      { line: 10, text: "yeni adres, district: 'Kadıköy' korunur", tone: 'good', from: 1 },
    ],
    notes: 'skills dizisine dokunmadık: moved.skills === member.skills. Bu bilinçli: değişmeyen veri paylaşılır, bellek ve karşılaştırma ucuz kalır.',
  }),
  codeSlide({
    id: 'array-methods',
    block,
    title: 'Dizi metotları: ekip listesi üzerinde',
    lang: 'ts',
    size: 'md',
    code: `
const members = [
  { id: 'm01', name: 'Ayşe', department: 'Frontend', isActive: true },
  { id: 'm02', name: 'Mehmet', department: 'Backend', isActive: false },
  { id: 'm03', name: 'Zeynep', department: 'Mobil', isActive: true },
];

const active = members.filter((m) => m.isActive);
const names = active.map((m) => m.name);
const zeynep = members.find((m) => m.id === 'm03');
const hasMobile = members.some((m) => m.department === 'Mobil');
const allActive = members.every((m) => m.isActive);
`,
    focus: ['1-5,7', '7-8', '9', '10', '11'],
    annotations: [
      { line: 7, text: 'Ayşe ve Zeynep’in nesneleri: koşulu sağlayanlar', from: 0 },
      { line: 8, text: "['Ayşe', 'Zeynep']: her elemanı dönüştürür", from: 1 },
      { line: 9, text: 'Zeynep’in nesnesi; yoksa undefined', from: 2 },
      { line: 10, text: 'true: en az biri', from: 3 },
      { line: 11, text: 'false: Mehmet aktif değil', from: 4 },
    ],
    notes: 'Hepsi yeni değer döndürür, hiçbiri members’ı değiştirmez. find’ın undefined dönebildiğini TS bloğunda tip olarak göreceğiz.',
  }),
  demoSlide({
    id: 'reduce',
    block,
    title: 'reduce: bir listeden tek bir değer',
    lead: 'Her turda bir önceki sonucu (acc) alır, yenisini döndürür.',
    steps: 5,
    render: (step) => <ReduceTable step={step} />,
    notes: 'Burada acc’i de mutasyonsuz büyütüyoruz: her turda yeni nesne. Alıştırma 04’te countByDepartment birebir bu.',
  }),
  demoSlide({
    id: 'sort-vs-tosorted',
    block,
    title: 'sort yerinde değiştirir, toSorted kopya döndürür',
    steps: 4,
    render: (step) => (
      <MemoryDiagram
        step={step}
        code={SORT_CODE}
        frames={[
          {
            focus: '1',
            vars: [{ name: 'team', value: { ref: 'arr1' }, fresh: true }],
            objects: [{ id: 'arr1', kind: 'array', entries: unsorted(), x: 300, y: 40, fresh: true }],
          },
          {
            focus: '2',
            vars: [
              { name: 'team', value: { ref: 'arr1' } },
              { name: 'sorted', value: { ref: 'arr1' }, fresh: true },
            ],
            objects: [{ id: 'arr1', kind: 'array', entries: sortedEntries(), x: 300, y: 40, changed: ['0', '1', '2'] }],
            caption: 'sort aynı diziyi sıraladı ve aynı diziyi döndürdü.',
          },
          {
            focus: '3',
            vars: [
              { name: 'team', value: { ref: 'arr1' } },
              { name: 'sorted', value: { ref: 'arr1' } },
            ],
            objects: [{ id: 'arr1', kind: 'array', entries: sortedEntries(), x: 300, y: 40 }],
            caption: 'true: team artık sıralı. Orijinal sıra kayboldu.',
          },
          {
            focus: '5-6',
            vars: [
              { name: 'team', value: { ref: 'arr1' } },
              { name: 'sorted', value: { ref: 'arr1' } },
              { name: 'team2', value: { ref: 'arr2' }, fresh: true },
              { name: 'sorted2', value: { ref: 'arr3' }, fresh: true },
            ],
            objects: [
              { id: 'arr1', kind: 'array', entries: sortedEntries(), x: 300, y: 40 },
              { id: 'arr2', kind: 'array', entries: unsorted(), x: 300, y: 300, fresh: true },
              { id: 'arr3', kind: 'array', entries: sortedEntries(), x: 560, y: 300, fresh: true },
            ],
            caption: 'toSorted yeni bir dizi döndürür: team2 olduğu gibi kaldı.',
          },
        ]}
      />
    ),
    notes: 'React state’inde sort çağırmak klasik hata: liste sıralanır ama referans aynı kaldığı için React fark etmez.',
  }),
  codeSlide({
    id: 'copying-methods',
    block,
    title: 'Yerinde değiştirenler ve kopyalayanlar',
    lang: 'ts',
    size: 'sm',
    code: `
const members = ['Zeynep', 'Ayşe', 'Mehmet', 'Can'];
const byName = (a, b) => a.localeCompare(b, 'tr');
const updated = 'Deniz';

members.sort(byName);
members.toSorted(byName);

members.splice(2, 1);
members.toSpliced(2, 1);

members[3] = updated;
members.with(3, updated);

members.reverse();
members.toReversed();
`,
    annotations: [
      { line: 5, text: 'yerinde', tone: 'bad' },
      { line: 6, text: 'yeni dizi', tone: 'good' },
      { line: 8, text: 'yerinde', tone: 'bad' },
      { line: 9, text: 'yeni dizi', tone: 'good' },
      { line: 11, text: 'yerinde', tone: 'bad' },
      { line: 12, text: 'yeni dizi', tone: 'good' },
      { line: 14, text: 'yerinde', tone: 'bad' },
      { line: 15, text: 'yeni dizi', tone: 'good' },
    ],
    notes: 'ES2023 ile geldiler, Node 20+ ve tüm güncel tarayıcılarda var. Kural: React state’inde hep sağ sütun.',
  }),
  predictSlide({
    id: 'turkish-strings',
    block,
    title: 'Türkçe metinde arama ve sıralama',
    lang: 'js',
    size: 'sm',
    code: `
console.log('İLKER'.toLowerCase());
console.log('İLKER'.toLocaleLowerCase('tr'));
console.log('IRMAK'.toLowerCase());
console.log('IRMAK'.toLocaleLowerCase('tr'));

const names = ['Zeynep', 'Çağla', 'Ayşe'];
const byName = (a, b) => a.localeCompare(b, 'tr');
console.log(names.toSorted());
console.log(names.toSorted(byName));
`,
    output: ["'i̇lker'  ← i + birleşik nokta", "'ilker'", "'irmak'  ← yanlış", "'ırmak'", "[ 'Ayşe', 'Zeynep', 'Çağla' ]", "[ 'Ayşe', 'Çağla', 'Zeynep' ]"],
    explain: (
      <p>
        Varsayılan dönüşüm İngilizce kurallarla çalışır. Kullanıcıya dönük her arama ve sıralamada dili belirtiyoruz: <code>toLocaleLowerCase('tr')</code>, <code>localeCompare(b, 'tr')</code>.
      </p>
    ),
    notes: '"ilker" araması "İLKER"i bulamıyorsa sebep bu. Alıştırma 04’te searchMembers ve sortByName testleri Türkçe harflerle yazıldı.',
  }),
  compareSlide({
    id: 'async-await',
    block,
    title: 'Promise zinciri ve async/await',
    left: {
      label: '.then zinciri',
      tone: 'neutral',
      lang: 'js',
      size: 'md',
      code: `
function getMember(id) {
  return fetch(\`/api/members/\${id}\`)
    .then((res) => res.json());
}
`,
    },
    right: {
      label: 'async / await',
      tone: 'good',
      lang: 'js',
      size: 'md',
      code: `
async function getMember(id) {
  const res = await fetch(\`/api/members/\${id}\`);
  return res.json();
}
`,
    },
    footer: <p>İkisi aynı şeyi yapar. async fonksiyon her zaman bir Promise döndürür. await yalnızca o Promise’i beklerken fonksiyonu duraklatır.</p>,
  }),
  predictSlide({
    id: 'fetch-404',
    block,
    title: 'fetch 404’te hata fırlatır mı?',
    lang: 'js',
    size: 'md',
    code: `
try {
  const res = await fetch('/api/members/yok');
  console.log('status:', res.status);
  console.log('ok:', res.ok);
} catch (error) {
  console.log('catch çalıştı');
}
`,
    output: ['status: 404', 'ok: false'],
    explain: (
      <p>
        <code>fetch</code> yalnızca <strong>ağ hatasında</strong> reject olur. 404 ve 500 de birer yanıttır: durumu siz kontrol etmelisiniz.
      </p>
    ),
    notes: 'Odadaki çoğunluk "catch çalıştı" der. Bu en yaygın fetch hatası.',
  }),
  codeSlide({
    id: 'fetch-json',
    block,
    title: 'Tek bir yerde: fetchJson',
    lang: 'js',
    size: 'md',
    code: `
export class HttpError extends Error {
  constructor(status, url) {
    super(\`HTTP \${status}: \${url}\`);
    this.status = status;
  }
}

export async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new HttpError(res.status, url);
  return res.json();
}
`,
    focus: ['8-12', '10', '1-6'],
    annotations: [
      { line: 10, text: 'durumu kontrol et, anlamlı hata fırlat', tone: 'good', from: 1, to: 1 },
      { line: 4, text: 'çağıran taraf status’a göre karar verebilir', tone: 'info', from: 2 },
    ],
    notes: 'Çağıran kod try/catch ile error instanceof HttpError ve error.status === 404 ayrımını yapabilir. Alıştırma 05’te getMemberSafe bu ayrımı yapıyor.',
  }),
  demoSlide({
    id: 'async-waterfall',
    block,
    title: 'Birbirine bağlı olmayan istekler birbirini beklemesin',
    steps: 3,
    render: (step) => <AsyncWaterfall step={step} />,
    notes: 'Animasyon gerçek zamanlı: her istek 600 ms. Alıştırma 05’teki test, paralel olmayan çözümü süreyi ölçerek yakalıyor.',
  }),
  predictSlide({
    id: 'promise-all-fail',
    block,
    title: 'Promise.all’da bir istek başarısız olursa?',
    lang: 'js',
    code: `
import { fetchJson } from './api-client.js';

const results = await Promise.all([
  fetchJson('/api/members/m01'),
  fetchJson('/api/members/yok'),
  fetchJson('/api/departments'),
]);
console.log(results.length);
`,
    output: ['HttpError: HTTP 404: /api/members/yok', '(console.log hiç çalışmaz)'],
    explain: (
      <p>
        <code>Promise.all</code> ilk hatada reject olur, başarılı sonuçlar da kaybolur. Her sonucu ayrı ayrı istiyorsak <code>Promise.allSettled</code> kullanıyoruz.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-04-05',
    block,
    title: 'Alıştırma: ekip verisi ve API',
    minutes: 35,
    day: 'day-1',
    tasks: [
      {
        folder: '04-array-methods',
        open: ['team-utils.js'],
        todo: [
          'team.json verisini filtreleyelim ve içinde arama yapalım.',
          'Üyeleri sayalım ve Türkçe alfabe sırasına göre sıralayalım.',
          'Girdi dizisini değiştirmeyelim.',
        ],
      },
      {
        folder: '05-async',
        open: ['api-client.js'],
        todo: [
          'fetchJson ve getMember fonksiyonlarını yazalım.',
          'getMemberProfile içindeki iki isteği paralel başlatalım.',
          'getMemberSafe hata fırlatmadan sonucu döndürsün.',
        ],
      },
    ],
    tip: <>API’yi tarayıcıda denemek için <code>npm run api</code> → <code>localhost:4000/api/members?delay=1500</code></>,
    notes: 'Testler API’nin kendi kopyasını başlatıyor, npm run api açık olmasa da çalışır. 05’te paralellik testi süre ölçüyor: sıralı yazılan çözüm kırmızı kalır.',
  }),
  demoSlide({
    id: 'mini-app',
    block,
    title: 'getVisibleMembers çalışınca ekranda ne göreceğiz?',
    lead: 'Mantık saf fonksiyonda, DOM’u ise main.js elle güncelliyor. Yarın React bu ikinci kısmı devralacak.',
    steps: MINI_APP_STEPS,
    render: (step) => <MiniAppPreview step={step} />,
    notes: 'Her adım formun bir durumunu ve ekranda görülmesi gereken sonucu gösteriyor. Katılımcılar fonksiyonu bitirince localhost:5173’te aynısını görmeli. main.js’in geri kalanını kısaca kaydır: renderMember, hata durumu, yükleniyor durumu. Ne kadar kodun sadece DOM’u senkron tutmaya gittiğine dikkat çek.',
  }),
  exerciseSlide({
    id: 'ex-06',
    block,
    title: 'Alıştırma: mini uygulama',
    minutes: 20,
    day: 'day-1',
    tasks: [
      {
        folder: '06-mini-app',
        open: ['visible-members.js'],
        read: ['main.js'],
        run: ['npm run day1 -- 06', 'npm run day1:app'],
        todo: [
          'Departmana ve aktiflik seçimine göre üyeleri filtreleyelim.',
          'Ad ve unvanda Türkçe büyük-küçük harf kurallarına göre arayalım.',
          'Üyeleri ada göre, seçilen yönde sıralayalım.',
          'Sonucu localhost:5173’te deneyelim.',
        ],
      },
    ],
    tip: <>Uygulamadaki "Sunucu hatası simüle et" kutusuyla hata durumunu da görelim.</>,
    notes: 'Uygulama localhost:5173’te açılır. API, Vite sunucusunun içinde çalışıyor; ayrı terminal gerekmez.',
  }),
];
