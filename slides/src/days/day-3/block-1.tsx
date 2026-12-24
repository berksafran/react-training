import {
  choiceSlide,
  codeSlide,
  compareSlide,
  demoSlide,
  exerciseSlide,
  listSlide,
  predictSlide,
  sectionSlide,
  statementSlide,
  titleSlide,
} from '../../components/layouts';
import type { Slide } from '../../deck/types';
import { HookSlotsDemo } from '../../demos/HookSlotsDemo';
import { ThreeCountersDemo } from '../../demos/ThreeCountersDemo';

const block = 'b1';

export const intro: Slide[] = [
  titleSlide({
    id: 'title',
    block,
    title: 'Açılış',
    day: '3. Gün',
    heading: 'Hooks, State Yönetimi, Effect’ler ve Bileşen Kalıpları',
    sub: 'Değeri nerede saklayacağımıza karar vermek, state’i paylaşmak, effect hatalarını teşhis etmek ve compound bileşen kalıbını tanımak.',
    meta: ['09.00–17.00', '8 birlikte alıştırma', '1 uygulama', 'Gün sonu quiz'],
  }),
  listSlide({
    id: 'agenda',
    block,
    title: 'Bugünün akışı',
    items: [
      <span className="agenda-row">
        <b>09.00</b> Hook temelleri: state, ref ve kurallar
      </span>,
      <span className="agenda-row">
        <b>10.45</b> State yönetimi: yerel state’ten global store’a
      </span>,
      <span className="agenda-row">
        <b>13.30</b> <code>useEffect</code> tuzakları
      </span>,
      <span className="agenda-row">
        <b>15.15</b> Uygulama: compound filtre ve favoriler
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
npm run day3
`,
    annotations: [
      { line: 1, text: 'günün alıştırmaları: day-3/exercises', tone: 'info' },
      { line: 2, text: 'testler izleme modunda, çoğu kırmızı', tone: 'info' },
    ],
  }),
  choiceSlide({
    id: 'warmup-zero',
    block,
    title: 'Isınma: dünden',
    heading: 'count 0 iken ekranda ne görünür?',
    lang: 'tsx',
    size: 'md',
    code: `
function TeamSummary({ count }: { count: number }) {
  return <div>{count && <p>{count} kişi</p>}</div>;
}
`,
    options: ['Hiçbir şey', <code>0</code>, <code>0 kişi</code>, 'Hata verir'],
    answer: 1,
    explain: (
      <p>
        <code>&&</code> ilk falsy değeri olduğu gibi döndürür. <code>false</code> ve <code>null</code> çizilmez, ama{' '}
        <code>0</code> bir sayı: React onu ekrana basar. Çözüm: <code>{'count > 0 && …'}</code>
      </p>
    ),
  }),
  choiceSlide({
    id: 'warmup-keys',
    block,
    title: 'Isınma: dünden',
    heading: 'İşaretli kutu şimdi kimde?',
    lead: 'Ayşe’nin kutusu işaretliyken listenin başına Zeynep eklendi.',
    lang: 'tsx',
    size: 'md',
    code: `
<ul>
  {members.map((member, index) => (
    <li key={index}>
      <input type="checkbox" /> {member.name}
    </li>
  ))}
</ul>
`,
    options: ['Ayşe’de', 'Zeynep’te', 'Hiçbirinde', 'Hepsinde'],
    answer: 1,
    explain: (
      <p>
        React satırları <code>key</code> ile eşler. Eskiden <code>key=0</code> Ayşe’ydi, şimdi Zeynep. İşaretli kutu{' '}
        <code>key=0</code>’daki satırda kaldığı için Zeynep’e geçti. Çözüm: <code>key={'{member.id}'}</code>
      </p>
    ),
  }),
  choiceSlide({
    id: 'warmup-onclick',
    block,
    title: 'Isınma: dünden',
    heading: 'Bu buton ne yapar?',
    lang: 'tsx',
    size: 'md',
    code: `
function FavoriteButton({ onToggle }: { onToggle: () => void }) {
  return <button onClick={onToggle()}>★</button>;
}
`,
    options: [
      'Tıklanınca onToggle çalışır',
      'onToggle render sırasında çalışır, tıklamada bir şey olmaz',
      'TypeScript derlemez',
      'Hem B hem C',
    ],
    answer: 3,
    explain: (
      <p>
        <code>onToggle()</code> fonksiyonu hemen çağırır ve sonucunu (<code>undefined</code>) verir. TypeScript bunu
        yakalar: <code>onClick</code> bir fonksiyon bekliyor. Doğrusu <code>onClick={'{onToggle}'}</code> ya da{' '}
        <code>{'onClick={() => onToggle()}'}</code>
      </p>
    ),
  }),
  choiceSlide({
    id: 'warmup-ref',
    block,
    title: 'Isınma: dünden',
    heading: 'Bu kod neden çalışmaz?',
    lang: 'tsx',
    size: 'md',
    code: `
function SearchBox() {
  const inputRef = useRef<HTMLInputElement>(null);
  inputRef.current.focus();
  return <input ref={inputRef} />;
}
`,
    options: [
      'Render sırasında input henüz DOM’da yok, ref boş',
      'useRef yalnızca sayı tutabilir',
      'ref prop’u input’a verilemez',
      'focus() yalnızca butonlarda çalışır',
    ],
    answer: 0,
    explain: (
      <p>
        Bileşen render olurken input henüz ekranda değil: <code>inputRef.current</code> <code>null</code>. TypeScript de
        “possibly null” der. Ref’i bir olay yöneticisinde okuyun; sayfa açılınca odaklamak için bugün effect’i göreceğiz.
      </p>
    ),
  }),
  choiceSlide({
    id: 'warmup-render',
    block,
    title: 'Isınma: dünden',
    heading: 'App’in state’i değişince hangileri render olur?',
    lang: 'tsx',
    size: 'sm',
    code: `
function App() {
  const [query, setQuery] = useState('');
  return (
    <>
      <Header />
      <SearchBox value={query} onChange={setQuery} />
      <MemberList query={query} />
    </>
  );
}
`,
    options: [
      'Yalnızca SearchBox ve MemberList',
      'Yalnızca App',
      'App, Header, SearchBox ve MemberList',
      'Yalnızca MemberList',
    ],
    answer: 2,
    explain: (
      <p>
        Bir bileşen render olunca altındaki bütün bileşenler de render olur, props’ları değişmemiş olsa bile. Header da render
        olur. Bu kötü değil: DOM’a yalnızca değişen yazılır.
      </p>
    ),
  }),
];

export const block1: Slide[] = [
  sectionSlide({
    id: 'b1-section',
    block,
    title: 'Blok 1',
    time: '09.00–10.30',
    heading: 'Hook temelleri: state, ref ve kurallar',
    points: [
      'Hook nedir, neden kuralları var?',
      'Düz değişken, useRef ve useState',
      'Önceki değere bağlı güncelleme',
      'Mutasyonsuz güncelleme',
      'İlk custom hook: useToggle',
    ],
  }),
  statementSlide({
    id: 'hook-what',
    block,
    title: 'Hook nedir?',
    statement: (
      <>
        Hook, bir bileşenin React’ten bir şey <em>ödünç aldığı</em> fonksiyon: hafıza, ref, effect, Context.
      </>
    ),
    sub: (
      <>
        Bileşen bir fonksiyon: her render’da baştan çalışır ve yerel değişkenleri unutur. <code>useState</code> ile “bunu benim
        için sakla” diyoruz; değer React’in elinde, bileşenin dışında duruyor.
      </>
    ),
  }),
  listSlide({
    id: 'rules-of-hooks',
    block,
    title: 'Rules of Hooks',
    items: [
      <>
        <b>Yalnızca en üst seviyede.</b> <code>if</code>, döngü, <code>return</code> sonrası ya da iç içe fonksiyon içinde değil.
      </>,
      <>
        <b>Yalnızca React fonksiyonlarında.</b> Bir bileşenin ya da adı <code>use</code> ile başlayan başka bir hook’un içinde.
      </>,
      <>
        <b>Kuralı biz değil linter hatırlar.</b> <code>react-hooks/rules-of-hooks</code> dünden beri açık.
      </>,
    ],
    aside: (
      <pre className="tree">{`✗ if (isOpen) useState()
✗ for (…) useEffect()
✗ return erken, sonra useState()
✗ onClick={() => useState()}

✓ bileşenin en üstünde,
  her render'da aynı sırada`}</pre>
    ),
  }),
  demoSlide({
    id: 'hook-slots',
    block,
    title: 'React hook’ları nasıl tanır?',
    lead: 'Her bileşen için numaralı yuvalar: hook’lar sırayla yuvalarına eşlenir.',
    steps: 3,
    render: (step) => <HookSlotsDemo step={step} />,
  }),
  choiceSlide({
    id: 'hunt-hooks',
    block,
    title: 'Bug avı',
    heading: 'Hangi satır kuralı çiğniyor?',
    lang: 'tsx',
    size: 'sm',
    code: `
function MemberDetail({ member }: { member: Member | undefined }) {
  const [tab, setTab] = useState('özet');
  if (!member) {
    return <p>Bir kişi seçin.</p>;
  }
  const [isFavorite, setIsFavorite] = useState(false);
  return <Profile member={member} tab={tab} isFavorite={isFavorite} />;
}
`,
    options: ['2. satır', '3–5. satırlar', '6. satır', 'Hiçbiri, kod doğru'],
    answer: 2,
    explain: (
      <p>
        Erken <code>return</code> varsa 6. satırdaki hook bazı render’larda çağrılmıyor. Düzeltme: iki <code>useState</code>’i de
        erken dönüşten önceye almak.
      </p>
    ),
  }),
  demoSlide({
    id: 'three-counters',
    block,
    title: 'Düz değişken, useRef, useState',
    lead: 'Her tıklamadan önce tahmin: ekrandaki sayı değişecek mi?',
    steps: 1,
    render: () => <ThreeCountersDemo />,
  }),
  listSlide({
    id: 'which-one',
    block,
    title: 'Hangisi ne zaman?',
    items: [
      <span className="recap-row">
        <b>Ekranda görünüyor, değişince çizilmeli</b>
        <span>useState</span>
      </span>,
      <span className="recap-row">
        <b>Ekranda görünmüyor ama render’lar arasında korunmalı</b>
        <span>useRef</span>
      </span>,
      <span className="recap-row">
        <b>Diğer değerlerden hesaplanabiliyor</b>
        <span>düz const, state değil</span>
      </span>,
      <span className="recap-row">
        <b>Hiç değişmiyor</b>
        <span>bileşenin dışında const</span>
      </span>,
    ],
  }),
  predictSlide({
    id: 'predict-batch',
    block,
    title: 'Tahmin',
    heading: '+3’e bir kez basınca sayı kaç olur?',
    lang: 'tsx',
    size: 'md',
    code: `
const [count, setCount] = useState(0);

function addThree() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
`,
    output: ['1'],
    outputLabel: 'Ekranda',
    explain: (
      <p>
        Bu render’da <code>count</code> 0: üç satır da <code>setCount(0 + 1)</code> diyor. State bir değişken değil, o render’ın
        fotoğrafı. React üç güncellemeyi toplar ve bir kez çizer.
      </p>
    ),
  }),
  predictSlide({
    id: 'predict-updater',
    block,
    title: 'Tahmin',
    heading: 'Peki şimdi?',
    lang: 'tsx',
    size: 'md',
    code: `
const [count, setCount] = useState(0);

function addThree() {
  setCount((c) => c + 1);
  setCount((c) => c + 1);
  setCount((c) => c + 1);
}
`,
    output: ['3'],
    outputLabel: 'Ekranda',
    explain: (
      <p>
        Fonksiyon verince React onu sıraya koyar ve her birine bir öncekinin bıraktığı değeri verir: 0 → 1 → 2 → 3. Yeni değer
        eskisine bağlıysa her zaman bu yazım.
      </p>
    ),
  }),
  predictSlide({
    id: 'predict-snapshot',
    block,
    title: 'Tahmin',
    heading: 'Butona hızlıca üç kez basıyoruz. Konsolda ne yazar?',
    lang: 'tsx',
    size: 'md',
    code: `
const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  setTimeout(() => console.log(count), 3000);
}
`,
    output: ['0', '1', '2'],
    explain: (
      <p>
        Her tıklama ayrı bir render’ın fonksiyonunu çağırır ve o render’ın <code>count</code>’unu yakalar. Üç saniye sonra her
        zamanlayıcı kendi fotoğrafını yazar. 1. gündeki <code>setTimeout</code> örneğinin aynısı.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-01',
    block,
    title: 'Birlikte: üç sayaç',
    minutes: 15,
    day: 'day-3',
    mode: 'together',
    tasks: [
      {
        folder: '01-counters',
        open: ['ClickCounter.tsx', 'Stopwatch.tsx', 'Stepper.tsx'],
        todo: [
          'ClickCounter: sayı hep 0. Neden?',
          'Stopwatch: Durdur çalışmıyor. Zamanlayıcının id’si nerede durmalı?',
          'Stepper: +3 yalnızca 1 artırıyor.',
        ],
      },
    ],
    tip: (
      <>
        <code>npm run day3:lint</code> ClickCounter ve Stopwatch’taki sorunu zaten söylüyor.
      </>
    ),
  }),
  predictSlide({
    id: 'predict-mutation',
    block,
    title: 'Tahmin',
    heading: '“Ekle”ye basınca listede yeni yetenek görünür mü?',
    lang: 'tsx',
    size: 'md',
    code: `
const [skills, setSkills] = useState(['React', 'CSS']);

function addSkill(skill: string) {
  skills.push(skill);
  setSkills(skills);
}
`,
    output: ['Hayır, liste değişmez'],
    outputLabel: 'Ekranda',
    explain: (
      <p>
        <code>push</code> aynı diziyi değiştirir. React yeni değeri eskisiyle <code>Object.is</code> ile karşılaştırır: aynı
        dizi, “değişiklik yok”, render yok. Başka bir şey render ettiğinde ise yeni eleman birden belirir.
      </p>
    ),
  }),
  compareSlide({
    id: 'immutable',
    block,
    title: 'Mutasyonsuz güncelleme',
    lead: 'Her zaman yeni bir dizi ya da nesne. Değişmeyen parçalar olduğu gibi taşınır.',
    left: {
      label: 'Yerinde değiştirmek',
      tone: 'bad',
      lang: 'ts',
      code: `
skills.push('Next.js');
skills.splice(index, 1);
member.address.city = 'Ankara';
setMember(member);
`,
    },
    right: {
      label: 'Yeni değer üretmek',
      tone: 'good',
      lang: 'ts',
      code: `
[...skills, 'Next.js']
skills.filter((s) => s !== skill)
{
  ...member,
  address: { ...member.address, city: 'Ankara' },
}
`,
    },
    revealRight: true,
  }),
  exerciseSlide({
    id: 'ex-02',
    block,
    title: 'Birlikte: profil düzenleyici',
    minutes: 12,
    day: 'day-3',
    mode: 'together',
    tasks: [
      {
        folder: '02-immutable-updates',
        open: ['updates.ts'],
        read: ['ProfileEditor.tsx'],
        todo: [
          'addSkill, removeSkill ve moveToCity gelen üyeye dokunmadan yeni bir üye döndürsün.',
          'Zaten olan yetenek ikinci kez eklenmesin.',
        ],
      },
    ],
    tip: <>Testler üyeyi dondurur (Object.freeze): yerinde değiştirmeye çalışan kod hemen hata verir.</>,
  }),
  codeSlide({
    id: 'custom-hook',
    block,
    title: 'İlk custom hook: useToggle',
    lead: 'Tekrar eden state mantığını bir fonksiyona çıkarmak. Adı use ile başlar, içinde başka hook’lar çağırır.',
    lang: 'tsx',
    size: 'sm',
    code: `
function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue((current) => !current);
  return [value, toggle] as const;
}

function MemberDetails({ member }: Props) {
  const [isOpen, toggleOpen] = useToggle();
  // …
}
`,
    focus: ['1-5', '4', '8'],
    annotations: [
      { line: 3, text: 'önceki değerden: iki kez çağrılsa da doğru', tone: 'info', from: 0, to: 0 },
      { line: 4, text: 'as const → readonly [boolean, () => void]', tone: 'type', from: 1, to: 1 },
      { line: 8, text: 'useState gibi istediğimiz adı veriyoruz', tone: 'info', from: 2 },
    ],
  }),
  choiceSlide({
    id: 'hook-shared',
    block,
    title: 'Tahmin',
    heading: 'İki bileşen useToggle’ı çağırıyor. Biri açılınca diğeri de açılır mı?',
    options: [
      'Evet, aynı hook’u kullanıyorlar',
      'Hayır, her çağrının kendi state’i var',
      'Yalnızca aynı dosyadaysa',
      'Hata verir',
    ],
    answer: 1,
    explain: (
      <p>
        Custom hook state paylaşmaz, state <em>mantığını</em> paylaşır. Her çağrı kendi <code>useState</code>’ini, yani kendi
        yuvasını açar. State paylaşmak için ne gerektiğini bir sonraki blokta görüyoruz.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-03',
    block,
    title: 'Birlikte: useToggle',
    minutes: 12,
    day: 'day-3',
    mode: 'together',
    tasks: [
      {
        folder: '03-use-toggle',
        open: ['useToggle.ts', 'MemberDetails.tsx', 'CompactSwitch.tsx'],
        todo: [
          'useToggle’ı yazalım: [değer, tersine çeviren fonksiyon].',
          'Tip testi sabit bir ikili istiyor: as const.',
          'İki bileşen kendi useState’ini bıraksın, hook’u kullansın.',
        ],
      },
    ],
  }),
];
