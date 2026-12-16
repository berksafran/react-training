import { Pill, codeSlide, compareSlide, demoSlide, exerciseSlide, listSlide, predictSlide, sectionSlide, statementSlide, titleSlide } from '../../components/layouts';
import type { Slide } from '../../deck/types';
import { MemoryDiagram } from '../../demos/MemoryDiagram';
import { EventLoopDemo, eventLoopSteps } from '../../demos/EventLoopDemo';

const block = 'b1';

export const intro: Slide[] = [
  titleSlide({
    id: 'title',
    block,
    title: 'Açılış',
    day: '1. Gün',
    heading: 'Modern JavaScript, Fonksiyonel Programlama ve Strict TypeScript',
    sub: 'Veri işleme, referans davranışı, asenkron işlemler ve tip güvenliği için ortak bir temel.',
    meta: ['09.00–17.00', '11 alıştırma ve 1 lab', 'Gün sonu quiz'],
    notes:
      'Kendini tanıt, eğitimin 5 gün sürdüğünü ve her günün bir öncekinin üzerine kurulduğunu söyle. Bugün React yok: React’in üstünde durduğu dili sağlamlaştırıyoruz.',
  }),
  listSlide({
    id: 'agenda',
    block,
    title: 'Bugünün akışı',
    items: [
      <span className="agenda-row"><b>09.00</b> Modern JavaScript, referanslar ve closure’lar</span>,
      <span className="agenda-row"><b>10.45</b> Fonksiyonel veri işleme ve async JavaScript</span>,
      <span className="agenda-row"><b>13.30</b> Strict TypeScript ve güvenli tip daraltma</span>,
      <span className="agenda-row"><b>15.15</b> Lab: eski bir veri modülünü dönüştürme</span>,
      <span className="agenda-row"><b>16.45</b> Gün sonu quiz</span>,
    ],
    notes: 'Molalar: 10.30, 12.30 (öğle), 15.00. Her blok kısa anlatım ve hemen ardından alıştırma şeklinde ilerliyor.',
  }),
  codeSlide({
    id: 'install',
    block,
    title: 'Repoyu indirip paketleri kuralım',
    lead: (
      <>
        Daha önce klonladıysanız repo klasöründe <code>git pull</code> ve <code>npm install</code> yeterli.
      </>
    ),
    lang: 'bash',
    size: 'lg',
    code: `
node -v
git clone https://github.com/berksafran/react-training.git
cd react-training
npm install
`,
    focus: ['1', '2-3', '4'],
    annotations: [
      { line: 1, text: 'v22.13 veya üzeri olmalı', tone: 'info' },
      { line: 3, text: 'repoyu indirip klasörüne girer', tone: 'info', from: 1 },
      { line: 4, text: 'tüm paketleri kurar, birkaç dakika sürebilir', tone: 'info', from: 2 },
    ],
    notes:
      'Node eskiyse: nvm kullananlar repo klasöründe nvm install ve nvm use. Kurum ağında npm install takılırsa sorun genelde proxy ya da registry ayarıdır: npm config get registry ile bakılır. Kurulumu biten bir sonraki slayttaki doctor ile kontrol etsin.',
  }),
  codeSlide({
    id: 'setup',
    block,
    title: 'Kurulum kontrolü',
    lead: 'Repo klasöründe, sırayla:',
    lang: 'bash',
    size: 'lg',
    code: `
npm run doctor
npm run day1
npm run api
`,
    focus: ['1', '2', '3'],
    annotations: [
      { line: 1, text: 'Node, bağımlılıklar, portlar ve API kontrolü', tone: 'info' },
      { line: 2, text: 'Testleri izleme modunda başlatır', tone: 'info', from: 1 },
      { line: 3, text: 'Mock API: localhost:4000', tone: 'info', from: 2 },
    ],
    notes:
      'Herkes doctor’ı çalıştırsın, ✗ gören el kaldırsın. Sorunlu olanlarla mola arasında ilgilen, grubu bekletme. day1 komutu ilk anda kırmızılarla dolu bir ekran gösterecek: bu beklenen durum.',
  }),
  listSlide({
    id: 'how-exercises-work',
    block,
    title: 'Alıştırmalar nasıl çalışır',
    reveal: true,
    items: [
      <>Her klasörde bir dosya ve onun testi var: <code>day-1/exercises/01-references/</code></>,
      <><code>npm run day1</code> testleri izler: dosyayı kaydettiğiniz an yeniden çalışır.</>,
      <>Hedef kırmızıdan yeşile. Test adları Türkçe: ne beklendiğini onlardan okuyoruz.</>,
      <>Çözümler gün sonunda <code>git pull</code> ile her alıştırmanın <code>solution/</code> klasörüne gelir.</>,
    ],
    notes:
      'Sadece bir klasörü çalıştırmak için: npm run day1 -- 01. Çözüm klasörü ayrı olduğu için git pull çakışma çıkarmaz. Kimse kendi dosyasını kaybetmez.',
  }),
];

export const block1: Slide[] = [
  sectionSlide({
    id: 'b1-section',
    block,
    title: 'Blok 1',
    time: '09.00–10.30',
    heading: 'Modern JavaScript, referanslar ve closure’lar',
    points: ['Değişken disiplini: const, let ve var', 'Primitive değerler ve referanslar', 'Closure’lar', 'Modern sözdizimi: destructuring, spread, ?. ve ??'],
  }),
  compareSlide({
    id: 'var-scope',
    block,
    title: 'var’ın kapsamı fonksiyondur, bloğu tanımaz',
    left: {
      label: 'var',
      tone: 'bad',
      lang: 'js',
      code: `
const members = ['Ayşe', 'Mehmet', 'Zeynep'];

var name = 'Ekip Dizini';
for (var i = 0; i < members.length; i++) {
  var name = members[i];
}
console.log(name);
console.log(i);
`,
      annotations: [
        { line: 7, text: "'Zeynep': üzerine yazıldı", tone: 'bad' },
        { line: 8, text: '3: döngüden sızdı', tone: 'bad' },
      ],
    },
    right: {
      label: 'let ve const',
      tone: 'good',
      lang: 'js',
      code: `
const members = ['Ayşe', 'Mehmet', 'Zeynep'];

const name = 'Ekip Dizini';
for (let i = 0; i < members.length; i++) {
  const name = members[i];
}
console.log(name);
console.log(i);
`,
      annotations: [
        { line: 7, text: "'Ekip Dizini'", tone: 'good' },
        { line: 8, text: 'ReferenceError: i is not defined', tone: 'good' },
      ],
    },
    footer: (
      <p>
        <code>let</code> ve <code>const</code> yalnızca tanımlandıkları <code>{'{ }'}</code> bloğunun içinde yaşar. <code>for (let i …)</code> ile tanımlanan <code>i</code> döngüye aittir: döngü bitince ortadan kalkar, dışarıdan okumaya çalışmak <code>ReferenceError</code> verir. <code>var</code> ise bloğu tanımaz, bütün fonksiyona aittir. Bu yüzden döngüden sonra da yaşamaya devam eder.
      </p>
    ),
    notes:
      'Soldaki ikinci var name aynı değişkeni yeniden bildiriyor, hata da vermiyor. Sağda döngü içindeki const name ayrı bir değişken. let/const blok kapsamlıdır: { } dışına çıkmaz.',
  }),
  predictSlide({
    id: 'hoisting-function',
    block,
    title: 'Hoisting: fonksiyonu tanımından önce çağırmak',
    lang: 'js',
    size: 'md',
    code: `
greet('Ayşe');

function greet(name) {
  console.log(\`Merhaba, \${name}\`);
}
`,
    output: ['Merhaba, Ayşe'],
    explain: (
      <>
        <p>
          Fonksiyon bildirimi gövdesiyle birlikte kapsamın başına taşınır. Bu yüzden dosyanın altında tanımlanan bir fonksiyonu üstte çağırabiliriz.
        </p>
        <p>
          Faydalı bir kullanım: dosyanın ana akışı üstte, onu destekleyen yardımcı fonksiyonlar altta.
        </p>
      </>
    ),
    notes:
      'Önce odaya sor: hata verir mi? Çoğu kişi ReferenceError bekler. Bu hoisting’in işe yarayan yüzü. Sıradaki slayt aynı şeyin değişkenlerdeki hâli: orada sonuç bu kadar iyi değil.',
  }),
  predictSlide({
    id: 'hoisting',
    block,
    title: 'Hoisting: değişkeni tanımından önce okumak',
    lang: 'js',
    size: 'md',
    code: `
console.log(team);
var team = 'Frontend';

console.log(project);
let project = 'Ekip Dizini';
`,
    output: ['undefined', "ReferenceError: Cannot access 'project' before initialization"],
    explain: (
      <>
        <p>
          <code>var</code> bildirimi fonksiyonun başına taşınır ama değeri taşınmaz: sessizce <code>undefined</code> okursunuz.
        </p>
        <p>
          <code>let</code> ve <code>const</code> tanımlandıkları satıra kadar erişilemez. Hata, sorunu hemen gösterir.
        </p>
      </>
    ),
    notes: 'Önce odaya sor: ilk satır ne yazar? Fonksiyon örneğinden sonra çoğu kişi Frontend der. Değişkende yalnızca bildirim taşınır, değer taşınmaz; var’ın sessizce undefined vermesi asıl tehlike.',
  }),
  demoSlide({
    id: 'var-loop',
    block,
    title: 'Döngüde setTimeout: var',
    heading: 'Döngüde setTimeout: konsola ne yazılır?',
    steps: eventLoopSteps('var'),
    render: (step) => <EventLoopDemo mode="var" step={step} />,
    notes:
      '1) Kodu göster, tahmin iste: cevabı açmadan önce birkaç kişiye sor. 2) Çıktı: 3, 3, 3. 3–7) Neden: sağdaki panel çalışma zamanının içi. Her tur setTimeout callback’i kuyruğa bırakıyor, döngü bitince stack boşalıyor, event loop callback’leri ancak o zaman stack’e alıyor. O anda tek i’nin değeri 3. Vurgu: callback değeri değil değişkeni okur, ve okuduğu an döngüden sonradır.',
  }),
  demoSlide({
    id: 'let-loop',
    block,
    title: 'Döngüde setTimeout: let',
    heading: 'Aynı döngü, let ile: konsola ne yazılır?',
    steps: eventLoopSteps('let'),
    render: (step) => <EventLoopDemo mode="let" step={step} />,
    notes:
      '1) Yine tahmin iste: zamanlama hiç değişmedi, callback’ler yine döngüden sonra çalışacak. 2) Çıktı: 0, 1, 2. 3–5) Kuyruk ve event loop aynı. Değişen tek şey bellek: her turun kendi i’si var. Alıştırma 02’nin son sorusu bu hatayı düzeltmek.',
  }),
  statementSlide({
    id: 'const-rule',
    block,
    title: 'Değişken kuralı',
    statement: (
      <>
        Varsayılan <code>const</code>.
        <br />
        Yeniden atama gerekiyorsa <code>let</code>.
        <br />
        <code>var</code> hiç.
      </>
    ),
    sub: 'Bir değişkeni const görünce okuyan kişi bilir: bu isim başka bir şeye bağlanmayacak. Kodu okumak kolaylaşır.',
    notes: 'Bu kural 2. gün ESLint ile zorunlu hale gelecek (no-var, prefer-const). Lab sonunda kuralları göstereceğiz.',
  }),
  predictSlide({
    id: 'const-not-frozen',
    block,
    title: 'const ile tanımlanan dizi değişebilir mi?',
    lang: 'js',
    size: 'md',
    code: `
const team = ['Ayşe'];
team.push('Mehmet');
console.log(team);

team = ['Zeynep'];
`,
    output: ["[ 'Ayşe', 'Mehmet' ]", 'TypeError: Assignment to constant variable.'],
    explain: (
      <p>
        <code>const</code> yalnızca <em>yeniden atamayı</em> engeller. Dizinin içi hâlâ değiştirilebilir. Değişmezlik bir disiplin: onu fonksiyonlarımızla sağlayacağız.
      </p>
    ),
  }),
  predictSlide({
    id: 'primitive-vs-reference',
    block,
    title: 'Kopyalanan değer mi, adres mi?',
    lang: 'js',
    size: 'md',
    code: `
let a = 5;
let b = a;
b = 6;
console.log(a);

const ayse = { name: 'Ayşe' };
const copy = ayse;
copy.name = 'Zeynep';
console.log(ayse.name);
`,
    output: ['5', 'Zeynep'],
    explain: (
      <p>
        Sayı, string, boolean gibi <strong>primitive</strong> değerler kopyalanır. Nesne ve diziler ise <strong>referansla</strong> taşınır: <code>copy</code> yeni bir nesne değil, aynı nesnenin adresi.
      </p>
    ),
    notes: 'Sonraki slaytta aynı kodun bellekte neye karşılık geldiğini adım adım çizeceğiz.',
  }),
  demoSlide({
    id: 'memory-basic',
    block,
    title: 'Bellekte ne oluyor?',
    steps: 6,
    render: (step) => (
      <MemoryDiagram
        step={step}
        code={`
const a = { name: 'Ayşe' };
const b = a;
b.name = 'Zeynep';
const c = { ...a };
c.name = 'Mert';
console.log(a === b, a === c);
`}
        frames={[
          {
            focus: '1',
            vars: [{ name: 'a', value: { ref: 'o1' }, fresh: true }],
            objects: [{ id: 'o1', entries: [['name', "'Ayşe'"]], x: 300, y: 70, fresh: true }],
            caption: 'a, bellekteki bir nesnenin adresini tutar.',
          },
          {
            focus: '2',
            vars: [
              { name: 'a', value: { ref: 'o1' } },
              { name: 'b', value: { ref: 'o1' }, fresh: true },
            ],
            objects: [{ id: 'o1', entries: [['name', "'Ayşe'"]], x: 300, y: 70 }],
            caption: 'b = a yeni nesne üretmez: aynı adres kopyalanır.',
          },
          {
            focus: '3',
            vars: [
              { name: 'a', value: { ref: 'o1' } },
              { name: 'b', value: { ref: 'o1' } },
            ],
            objects: [{ id: 'o1', entries: [['name', "'Zeynep'"]], x: 300, y: 70, changed: ['name'] }],
            caption: 'b üzerinden yapılan değişiklik a’dan da görünür: ikisi aynı nesne.',
          },
          {
            focus: '4',
            vars: [
              { name: 'a', value: { ref: 'o1' } },
              { name: 'b', value: { ref: 'o1' } },
              { name: 'c', value: { ref: 'o2' }, fresh: true },
            ],
            objects: [
              { id: 'o1', entries: [['name', "'Zeynep'"]], x: 300, y: 70 },
              { id: 'o2', entries: [['name', "'Zeynep'"]], x: 300, y: 290, fresh: true },
            ],
            caption: 'Spread ({ ...a }) yeni bir nesne oluşturur.',
          },
          {
            focus: '5',
            vars: [
              { name: 'a', value: { ref: 'o1' } },
              { name: 'b', value: { ref: 'o1' } },
              { name: 'c', value: { ref: 'o2' } },
            ],
            objects: [
              { id: 'o1', entries: [['name', "'Zeynep'"]], x: 300, y: 70 },
              { id: 'o2', entries: [['name', "'Mert'"]], x: 300, y: 290, changed: ['name'] },
            ],
            caption: 'Kopya değişti, orijinal yerinde duruyor.',
          },
          {
            focus: '6',
            vars: [
              { name: 'a', value: { ref: 'o1' } },
              { name: 'b', value: { ref: 'o1' } },
              { name: 'c', value: { ref: 'o2' } },
            ],
            objects: [
              { id: 'o1', entries: [['name', "'Zeynep'"]], x: 300, y: 70 },
              { id: 'o2', entries: [['name', "'Mert'"]], x: 300, y: 290 },
            ],
            caption: 'a === b → true (aynı adres)   ·   a === c → false (farklı adres)',
          },
        ]}
      />
    ),
    notes: 'Okları göster: === nesnelerde içeriğe değil, okun gittiği yere bakar. React’in değişikliği algılama biçimi tam olarak bu.',
  }),
  predictSlide({
    id: 'reference-equality',
    block,
    title: 'Referans eşitliği',
    lang: 'js',
    size: 'md',
    code: `
console.log('Ayşe' === 'Ayşe');
console.log({ name: 'Ayşe' } === { name: 'Ayşe' });
console.log([1, 2] === [1, 2]);

const a = { name: 'Ayşe' };
const b = a;
console.log(a === b);
`,
    output: ['true', 'false', 'false', 'true'],
    explain: <p>Aynı içerikli iki nesne bile, iki ayrı adres demektir.</p>,
  }),
  demoSlide({
    id: 'memory-shallow',
    block,
    title: 'Sığ kopya: spread yalnızca ilk seviyeyi kopyalar',
    steps: 5,
    render: (step) => {
      const base = { id: 'o1', x: 300, y: 50 };
      const skills = (entries: [string, string][], changed?: string[]) => ({
        id: 'a1',
        kind: 'array' as const,
        entries,
        x: 560,
        y: 170,
        changed,
      });
      return (
        <MemoryDiagram
          step={step}
          code={`
const ayse = {
  name: 'Ayşe',
  skills: ['React'],
};
const copy = { ...ayse };
copy.name = 'Ayşe K.';
copy.skills.push('Go');
console.log(ayse.skills);
`}
          frames={[
            {
              focus: '1-4',
              vars: [{ name: 'ayse', value: { ref: 'o1' }, fresh: true }],
              objects: [
                { ...base, entries: [['name', "'Ayşe'"], ['skills', { ref: 'a1' }]], fresh: true },
                skills([['0', "'React'"]]),
              ],
              caption: 'skills alanı da bir referans: ayrı bir diziyi gösteriyor.',
            },
            {
              focus: '5',
              vars: [
                { name: 'ayse', value: { ref: 'o1' } },
                { name: 'copy', value: { ref: 'o2' }, fresh: true },
              ],
              objects: [
                { ...base, entries: [['name', "'Ayşe'"], ['skills', { ref: 'a1' }]] },
                { id: 'o2', x: 300, y: 320, entries: [['name', "'Ayşe'"], ['skills', { ref: 'a1' }]], fresh: true },
                skills([['0', "'React'"]]),
              ],
              caption: 'Yeni nesne oluştu, ama skills alanına adres kopyalandı: dizi paylaşılıyor.',
            },
            {
              focus: '6',
              vars: [
                { name: 'ayse', value: { ref: 'o1' } },
                { name: 'copy', value: { ref: 'o2' } },
              ],
              objects: [
                { ...base, entries: [['name', "'Ayşe'"], ['skills', { ref: 'a1' }]] },
                { id: 'o2', x: 300, y: 320, entries: [['name', "'Ayşe K.'"], ['skills', { ref: 'a1' }]], changed: ['name'] },
                skills([['0', "'React'"]]),
              ],
              caption: 'İlk seviye alan güvende: yalnızca kopya değişti.',
            },
            {
              focus: '7',
              vars: [
                { name: 'ayse', value: { ref: 'o1' } },
                { name: 'copy', value: { ref: 'o2' } },
              ],
              objects: [
                { ...base, entries: [['name', "'Ayşe'"], ['skills', { ref: 'a1' }]] },
                { id: 'o2', x: 300, y: 320, entries: [['name', "'Ayşe K.'"], ['skills', { ref: 'a1' }]] },
                skills([['0', "'React'"], ['1', "'Go'"]], ['1']),
              ],
              caption: 'Paylaşılan diziye eklendi…',
            },
            {
              focus: '8',
              vars: [
                { name: 'ayse', value: { ref: 'o1' } },
                { name: 'copy', value: { ref: 'o2' } },
              ],
              objects: [
                { ...base, entries: [['name', "'Ayşe'"], ['skills', { ref: 'a1' }]] },
                { id: 'o2', x: 300, y: 320, entries: [['name', "'Ayşe K.'"], ['skills', { ref: 'a1' }]] },
                skills([['0', "'React'"], ['1', "'Go'"]]),
              ],
              caption: "…orijinal de etkilendi: ayse.skills → ['React', 'Go']",
            },
          ]}
        />
      );
    },
    notes:
      'Çözüm: değiştirdiğin her seviyeyi kopyala: { ...ayse, skills: [...ayse.skills, "Go"] }. Tamamen bağımsız bir kopya gerekiyorsa structuredClone (bonus alıştırma).',
  }),
  statementSlide({
    id: 'react-bridge',
    block,
    title: 'Bu neden React için önemli?',
    statement: 'React bir şeyin değiştiğini referansa bakarak anlar.',
    sub: 'Aynı nesneyi değiştirirseniz React değişikliği görmez ve ekran güncellenmez. Yeni nesne üretirseniz görür. Bugün mutasyonsuz yazmayı alışkanlık hâline getiriyoruz.',
    aside: (
      <p className="statement-aside">
        <Pill tone="bad">members.push(yeni)</Pill> <span>→</span> <Pill tone="good">[...members, yeni]</Pill>
      </p>
    ),
    notes: '3. günde useState ile birebir bu hatayı canlı göreceğiz. Şimdilik kuralı bilmek yeterli.',
  }),
  codeSlide({
    id: 'closure',
    block,
    title: 'Closure: fonksiyon doğduğu yeri hatırlar',
    lead: 'Bir fonksiyon, oluşturulduğu yerdeki değişkenleri yanında götürür. O yer ortadan kalksa bile onlara erişmeye devam eder.',
    lang: 'js',
    code: `
function createCounter(start = 0) {
  let count = start;
  return {
    increment: () => { count += 1; },
    value: () => count,
  };
}

const counter = createCounter(5);
counter.increment();
counter.value();
counter.count;
`,
    focus: ['1-7', '2', '4-5', '9', '10-11', '12'],
    annotations: [
      { line: 2, text: 'yerel değişken', tone: 'info', from: 1, to: 1 },
      { line: 4, text: 'ikisi de count’u kullanıyor', tone: 'info', from: 2, to: 2 },
      { line: 9, text: 'createCounter bitti', tone: 'info', from: 3, to: 3 },
      { line: 11, text: '6', from: 4 },
      { line: 12, text: 'undefined', tone: 'good', from: 5 },
    ],
    side: (step) => <ClosureSide step={step} />,
    notes: 'createCounter bittiği halde count yaşamaya devam ediyor, çünkü döndürülen fonksiyonlar onu referans alıyor. Bu, gizli state’in en basit hali.',
  }),
  predictSlide({
    id: 'closure-snapshot',
    block,
    title: 'Callback hangi değeri görür?',
    lang: 'js',
    size: 'md',
    code: `
let count = 0;

function logLater(value) {
  setTimeout(() => console.log('yazılan:', value), 1000);
}

count++;
logLater(count);
count++;
count++;
console.log('şu an:', count);
`,
    output: ['şu an: 3', 'yazılan: 1'],
    explain: (
      <>
        <p>
          Callback, <code>value</code> parametresini yakaladı: çağrıldığı andaki <strong>1</strong>.
        </p>
        <p>
          3. günde aynı durum React’te <em>stale closure</em> olarak karşımıza çıkacak: her render kendi state değerini yakalar.
        </p>
      </>
    ),
    notes: 'İki soru: hangi satır önce yazılır, yazılan değer ne? setTimeout senkron kodun bitmesini bekler.',
  }),
  compareSlide({
    id: 'arrow-template',
    block,
    title: 'Arrow function ve template literal',
    left: {
      label: 'Eski yazım',
      tone: 'neutral',
      lang: 'js',
      size: 'md',
      code: `
function label(member) {
  return member.name + ' — ' + member.title;
}
`,
    },
    right: {
      label: 'Modern yazım',
      tone: 'good',
      lang: 'js',
      size: 'md',
      code: `
const label = (member) =>
  \`\${member.name} — \${member.title}\`;
`,
    },
    footer: (
      <p>
        Tek ifadeli arrow function değeri doğrudan döndürür. Nesne döndürecekseniz parantez gerekir: <code>{'() => ({ ok: true })'}</code>
      </p>
    ),
  }),
  codeSlide({
    id: 'destructuring',
    block,
    title: 'Destructuring',
    lang: 'js',
    size: 'lg',
    code: `
const member = { name: 'Ayşe', address: null };
const members = ['Ayşe', 'Mehmet', 'Zeynep'];

const { name, title = 'Unvan yok' } = member;
const { city } = member.address ?? {};

const [lead, ...others] = members;

function formatMember({ name, department }) {
  return \`\${name} (\${department})\`;
}
`,
    focus: ['1,4', '1,5', '2,7', '9-11'],
    annotations: [
      { line: 4, text: "title alanı yok → 'Unvan yok'", tone: 'info', from: 0, to: 0 },
      { line: 5, text: 'address null → city: undefined', tone: 'info', from: 1, to: 1 },
      { line: 7, text: "lead: 'Ayşe' · others: ['Mehmet', 'Zeynep']", tone: 'info', from: 2, to: 2 },
      { line: 9, text: 'parametrede destructuring', tone: 'info', from: 3 },
    ],
    notes: 'Parametrede destructuring, 2. gündeki props kullanımının birebir aynısı: function Card({ name, title }) { ... }',
  }),
  codeSlide({
    id: 'spread-rest',
    block,
    title: 'Spread ve rest',
    lang: 'js',
    size: 'lg',
    code: `
const defaults = { pageSize: 20, theme: 'light' };
const settings = { ...defaults, theme: 'dark' };

const frontend = ['Ayşe', 'Ece'];
const backend = ['Burak', 'Deniz'];
const everyone = [...frontend, ...backend];

function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
sum(1, 2, 3);
`,
    focus: ['1-2', '4-6', '8-11'],
    annotations: [
      { line: 2, text: "{ pageSize: 20, theme: 'dark' }", from: 0, to: 0 },
      { line: 6, text: "['Ayşe', 'Ece', 'Burak', 'Deniz']", tone: 'good', from: 1, to: 1 },
      { line: 8, text: 'rest: kalan argümanlar dizi olur', tone: 'info', from: 2 },
      { line: 11, text: 'numbers = [1, 2, 3] → 6', tone: 'info', from: 2 },
    ],
    notes: 'Spread’de sıra önemli: sonra yazılan kazanır. Aynı üç nokta, sağda açar (spread), solda/parametrede toplar (rest).',
  }),
  codeSlide({
    id: 'modules',
    block,
    title: 'ES Modules',
    lead: 'Named export’ta isim her yerde aynı kalır, editör otomatik import edebilir.',
    lang: 'js',
    size: 'lg',
    filename: 'team-utils.js  →  main.js',
    code: `
export function sortByName(members) { /* ... */ }
export const DEFAULT_PAGE_SIZE = 20;

import { sortByName, DEFAULT_PAGE_SIZE } from './team-utils.js';
`,
    focus: ['1-2', '4'],
    notes:
      'Default export’u import eden herkes istediği ismi verebilir, bu da arama ve refactor’u zorlaştırır. Next.js sayfaları default export ister: 4. günde göreceğiz.',
  }),
  codeSlide({
    id: 'optional-chaining',
    block,
    title: 'Optional chaining ve nullish coalescing',
    lang: 'js',
    size: 'lg',
    code: `
const member = { name: 'Ayşe' };
const members = [];
const formatter = undefined;

const city = member.address?.city ?? 'Bilinmiyor';

const firstName = members[0]?.name;

const label = formatter?.(member);
`,
    focus: ['1,5', '2,7', '3,9'],
    annotations: [
      { line: 5, text: "address yok → 'Bilinmiyor', hata yok", tone: 'info', from: 0, to: 0 },
      { line: 7, text: 'liste boş → undefined', tone: 'info', from: 1, to: 1 },
      { line: 9, text: 'fonksiyon yok → çağrılmaz, undefined', tone: 'info', from: 2 },
    ],
  }),
  predictSlide({
    id: 'nullish-vs-or',
    block,
    title: '?? ile ||: hangisi ne döndürür?',
    lang: 'js',
    size: 'md',
    code: `
const settings = { pageSize: 0, nickname: '' };

console.log(settings.pageSize || 20);
console.log(settings.pageSize ?? 20);
console.log(settings.nickname || 'Ayşe');
console.log(settings.nickname ?? 'Ayşe');
`,
    output: ['20', '0', 'Ayşe', "''"],
    explain: (
      <p>
        <code>||</code> tüm falsy değerlerde (0, '', false, NaN) devreye girer. <code>??</code> yalnızca <code>null</code> ve <code>undefined</code>’da. Hangisinin doğru olduğu duruma göre değişir: alıştırma 03’te ikisi de var.
      </p>
    ),
  }),
  predictSlide({
    id: 'short-circuit',
    block,
    title: 'Short-circuit: && ne döndürür?',
    lang: 'js',
    size: 'md',
    code: `
const isAdmin = true;
const count = 0;

console.log(isAdmin && 'Yönetim paneli');
console.log(count && \`\${count} sonuç\`);
console.log(count > 0 && \`\${count} sonuç\`);
`,
    output: ["'Yönetim paneli'", '0', 'false'],
    explain: (
      <p>
        <code>&&</code> ilk falsy değeri olduğu gibi döndürür. React’te <code>{'{count && <Liste />}'}</code> ekrana <strong>0</strong> basar. Yarın canlı göreceğiz.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-01-03',
    block,
    title: 'Alıştırma: referanslar, closure’lar, modern sözdizimi',
    minutes: 25,
    day: 'day-1',
    tasks: [
      {
        folder: '01-references',
        open: ['references.js'],
        todo: [
          'Her fonksiyonda yeni bir nesne döndürelim.',
          'Girdi nesnesini değiştirmeyelim.',
        ],
      },
      {
        folder: '02-closures',
        open: ['closures.js'],
        todo: [
          'Sayaç, ID üreteci ve once fonksiyonunu closure ile yazalım.',
          'Döngüdeki var kaynaklı hatayı düzeltelim.',
        ],
      },
      {
        folder: '03-modern-syntax',
        open: ['syntax.js'],
        todo: [
          '?. ile iç içe alanları güvenle okuyalım, ?? ile varsayılan değer verelim.',
          '|| ile ?? farkını gösterelim.',
          'Destructuring, spread ve rest kullanan fonksiyonları tamamlayalım.',
        ],
      },
    ],
    notes:
      'İlk testte "Cannot assign to read only property" hatası gelecek: bu kasıtlı. Test girdiyi Object.freeze ile donduruyor, mutasyon anında yakalanıyor. 10.20’de durumu sor, 10.30’da molaya çık.',
  }),
];

const CLOSURE_REASONS = [
  'createCounter bir sayaç fabrikası. Her çağrıldığında yeni bir sayaç kurar ve geriye iki fonksiyon döndürür.',
  'count, fonksiyonun içinde tanımlı yerel bir değişken. Normalde bir fonksiyon bitince yerel değişkenleri de silinir.',
  'increment ve value, count’u kullanıyor. Bir fonksiyon, doğduğu yerdeki değişkenleri yanında götürür. Bu bağlantının adı closure.',
  'createCounter(5) çalıştı ve bitti. Ama count silinmedi: increment ve value hâlâ ona bağlı, bu yüzden JavaScript onu saklıyor.',
  'increment, count’u 6 yaptı. value aynı count’u okuyor ve 6 döndürüyor. İki fonksiyon değerin kopyasını değil, değişkenin kendisini paylaşıyor.',
  'count, döndürülen nesnenin bir alanı değil. Yalnızca closure’ın içinde yaşıyor: dışarıdan okunamaz, değiştirilemez. Ona yalnızca increment ve value ile ulaşılır.',
];

/** Plain-language narration for the closure slide, plus the variable the closure keeps alive. */
function ClosureSide({ step }: { step: number }) {
  const value = step >= 4 ? 6 : 5;
  return (
    <div className="closure-side">
      <p key={step} className="loop-reason">
        {CLOSURE_REASONS[Math.min(step, CLOSURE_REASONS.length - 1)]}
      </p>
      {step >= 3 && (
        <div className={`closure-bag${step >= 5 ? ' is-locked' : ''}`}>
          <p className="closure-bag-label">counter’ın taşıdığı değişken</p>
          <p className="closure-bag-row">
            <span className="closure-bag-name">count</span>
            <span key={value} className="closure-bag-value">
              {value}
            </span>
          </p>
          <p className="closure-bag-keys">
            {step >= 5 ? 'dışarıdan kapalı: yalnızca increment ve value erişebilir' : 'increment ve value bu değişkene bağlı'}
          </p>
        </div>
      )}
    </div>
  );
}
