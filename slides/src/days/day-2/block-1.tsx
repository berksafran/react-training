import {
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
import { RenderFlashDemo } from '../../demos/RenderFlashDemo';
import { SpaFlow } from '../../demos/SpaFlow';
import { VirtualDomDemo } from '../../demos/VirtualDomDemo';

const block = 'b1';

export const intro: Slide[] = [
  titleSlide({
    id: 'title',
    block,
    title: 'Açılış',
    day: '2. Gün',
    heading: 'React’in Çalışma Modeli, Bileşenler ve Tasarım Sistemi',
    sub: 'React’in ne zaman render yaptığını görmek, bileşenleri doğru bölmek ve ekip dizininin ilk ekranını tipli bileşenlerle kurmak.',
    meta: ['09.00–17.00', '10 alıştırma ve 1 lab', 'Gün sonu quiz'],
  }),
  listSlide({
    id: 'agenda',
    block,
    title: 'Bugünün akışı',
    items: [
      <span className="agenda-row">
        <b>09.00</b> SPA nedir? React’in çalışma modeli
      </span>,
      <span className="agenda-row">
        <b>10.45</b> Bileşen tasarımı ve tipli props
      </span>,
      <span className="agenda-row">
        <b>13.30</b> Styling, erişilebilirlik ve <code>ref</code>
      </span>,
      <span className="agenda-row">
        <b>15.15</b> Lab: ekip üyesi listesi
      </span>,
      <span className="agenda-row">
        <b>16.45</b> Gün sonu quiz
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
npm run day2
npm run day2:app
`,
    focus: ['1-2', '3', '4'],
    annotations: [
      { line: 1, text: 'bugünün alıştırmaları ve dünün çözümleri', tone: 'info' },
      { line: 3, text: 'testler, izleme modunda', tone: 'info', from: 1 },
      { line: 4, text: 'hazır React örneği, ayrı bir terminalde', tone: 'info', from: 2 },
    ],
  }),
  listSlide({
    id: 'how-tests-work',
    block,
    title: 'Bugünkü testler bileşeni kullanıcı gibi kullanır',
    reveal: true,
    items: [
      <>
        Bileşen gerçek tarayıcı yerine <b>jsdom</b> içinde çizilir. Ekranı açmanız gerekmez.
      </>,
      <>
        Testler elemanı rolüyle ve adıyla arar: <code>getByRole('button', {'{'} name: 'Kaydet' {'}'})</code>
      </>,
      <>
        Tıklama ve klavye <code>userEvent</code> ile, bir kullanıcının yapacağı sırayla.
      </>,
      <>
        Kırmızı bir testte önce aranan rolü ve adı okuyalım. Eksik olan çoğu zaman bir etiket ya da <code>aria-label</code>.
      </>,
    ],
  }),
];

export const block1: Slide[] = [
  sectionSlide({
    id: 'b1-section',
    block,
    title: 'Blok 1',
    time: '09.00–10.30',
    heading: 'SPA nedir? React’in çalışma modeli',
    points: [
      'Tek sayfalı uygulama ve hazır React örneği',
      'Proje standartları: ESLint ve Prettier',
      'Imperative ve declarative, JSX kuralları',
      'Bileşen ağacı ve tek yönlü veri akışı',
      'Render ne zaman tetiklenir?',
    ],
  }),
  demoSlide({
    id: 'spa',
    block,
    title: 'Tek sayfalı uygulama (SPA)',
    lead: 'Aynı tıklama, iki farklı dünya.',
    steps: 2,
    render: (step) => <SpaFlow step={step} />,
  }),
  codeSlide({
    id: 'example-app',
    block,
    title: 'Repodaki hazır React örneği',
    lead: (
      <>
        <code>day-2/app</code>: dünkü ekip listesinin React ile yazılmış hâli.
      </>
    ),
    lang: 'bash',
    size: 'lg',
    code: `
npm run day2:app
`,
    side: () => (
      <ul className="side-list">
        <li>Aramaya Türkçe bir isim yazalım: liste anında süzülür.</li>
        <li>Bir kişinin adına tıklayalım: adres değişir, sayfa yeniden yüklenmez.</li>
        <li>Tarayıcının geri tuşu çalışır.</li>
        <li>Kompakt görünümü açalım, bir yıldıza tıklayalım.</li>
      </ul>
    ),
    sideWidth: 'wide',
  }),
  compareSlide({
    id: 'standards',
    block,
    title: 'Proje standartları: ESLint ve Prettier',
    lead: 'ESLint hatayı bulur, Prettier biçimi düzeltir. Birbirlerinin işine karışmazlar.',
    left: {
      label: 'ESLint · eslint.config.js',
      tone: 'neutral',
      lang: 'js',
      code: `
import reactHooks from 'eslint-plugin-react-hooks';

export default [
  // …dünkü kurallar
  {
    files: ['day-2/**/*.{ts,tsx}'],
    ...reactHooks.configs.flat['recommended-latest'],
  },
];
`,
    },
    right: {
      label: 'Prettier · .prettierrc.json',
      tone: 'neutral',
      lang: 'json',
      code: `
{
  "singleQuote": true,
  "printWidth": 120,
  "trailingComma": "all"
}
`,
    },
    footer: (
      <p>
        <code>recommended-latest</code>: hook kuralları ve React Compiler kontrolleri. Çalıştırmak için <code>npm run day2:lint</code> ve <code>npm run day2:format</code>.
      </p>
    ),
  }),
  compareSlide({
    id: 'imperative-declarative',
    block,
    title: 'Adım adım anlatmak ve sonucu tarif etmek',
    left: {
      label: 'Imperative: dünkü mini uygulama',
      tone: 'bad',
      lang: 'js',
      size: 'xs',
      code: `
function renderMember(member) {
  const item = document.createElement('li');
  item.className = member.isActive ? 'card' : 'card inactive';

  const name = document.createElement('h2');
  name.textContent = member.name;

  const tag = document.createElement('span');
  tag.className = 'tag';
  tag.textContent = member.department;

  item.append(name, tag);
  return item;
}

list.replaceChildren(...visible.map(renderMember));
`,
    },
    right: {
      label: 'Declarative: React',
      tone: 'good',
      lang: 'tsx',
      size: 'xs',
      code: `
function MemberCard({ member }: { member: Member }) {
  return (
    <li className={member.isActive ? 'card' : 'card inactive'}>
      <h2>{member.name}</h2>
      <span className="tag">{member.department}</span>
    </li>
  );
}

<ul>
  {visible.map((member) => (
    <MemberCard key={member.id} member={member} />
  ))}
</ul>
`,
    },
    revealRight: true,
    footer: (
      <p>
        Solda her değişiklikte liste baştan kuruluyor. Sağda yalnızca sonucu tarif ediyoruz: DOM’u güncel tutmak React’in işi.
      </p>
    ),
  }),
  demoSlide({
    id: 'virtual-dom',
    block,
    title: 'Virtual DOM: React DOM’u nasıl güncel tutuyor?',
    lead: 'Aynı karta yıldız eklenirken kartın tamamı değil, yalnızca bir düğüm değişiyor.',
    steps: 4,
    render: (step) => <VirtualDomDemo step={step} />,
  }),
  codeSlide({
    id: 'jsx-rules',
    block,
    title: 'JSX kuralları',
    lead: 'JSX, HTML değil: derlenince düz JavaScript fonksiyon çağrılarına dönüşür.',
    lang: 'tsx',
    size: 'md',
    code: `
export function MemberRow({ member }: { member: Member }) {
  return (
    <>
      <h2 className="name">{member.name}</h2>
      <p>{member.title} · {member.address?.city ?? 'Şehir yok'}</p>
      <label htmlFor="note">Not</label>
      <input id="note" style={{ maxWidth: 320 }} />
    </>
  );
}
`,
    focus: ['3,9', '4', '4-5', '6-7', '7'],
    annotations: [
      { line: 3, text: 'tek kök döner; <>…</> DOM’a bir şey eklemez', tone: 'info', from: 0, to: 0 },
      { line: 4, text: 'class değil className', tone: 'info', from: 1, to: 1 },
      { line: 5, text: '{ } içinde her JavaScript ifadesi', tone: 'info', from: 2, to: 2 },
      { line: 6, text: 'for değil htmlFor, olaylar camelCase: onClick', tone: 'info', from: 3, to: 3 },
      { line: 7, text: 'style bir nesne; her etiket kapanır: <input />', tone: 'info', from: 4 },
    ],
  }),
  predictSlide({
    id: 'expression-statement',
    block,
    title: 'Bu kod derlenir mi?',
    lang: 'tsx',
    size: 'md',
    outputLabel: 'TypeScript',
    code: `
<p>
  {if (member.isActive) {
    'Aktif'
  } else {
    'Pasif'
  }}
</p>
`,
    output: ['error TS1109: Expression expected.'],
    explain: (
      <>
        <p>
          <code>{'{ }'}</code> içine yalnızca bir değer üreten <b>ifade</b> (expression) yazılır. <code>if</code>, <code>for</code> ve <code>switch</code> birer <b>deyim</b> (statement): değer üretmezler.
        </p>
        <p>
          Yerine: <code>{"{member.isActive ? 'Aktif' : 'Pasif'}"}</code>, ya da değeri <code>return</code>’den önce hesaplayalım.
        </p>
      </>
    ),
  }),
  listSlide({
    id: 'one-way',
    block,
    title: 'Bileşen ağacı ve tek yönlü veri akışı',
    reveal: true,
    items: [
      <>
        Veri yukarıdan aşağıya <b>props</b> ile akar. Çocuk, aldığı props’u değiştiremez.
      </>,
      <>
        Aşağıdan yukarıya yalnızca bir fonksiyon çağrısıyla: <code>onChange(text)</code>
      </>,
      <>Her state’in tek bir sahibi var. Onu değiştirebilen de yalnızca o.</>,
      <>Bir hatanın kaynağını aramak kolaylaşır: değeri kim tutuyorsa sorun oradadır.</>,
    ],
    aside: (
      <pre className="tree">{`App            query
├── SearchBox  ← value, onChange
└── MemberList ← members
    └── MemberCard × n
              ← member`}</pre>
    ),
  }),
  compareSlide({
    id: 'history',
    block,
    title: 'Kısa tarihçe: class component’lerden hook’lara',
    left: {
      label: '2018’e kadar: class component',
      tone: 'neutral',
      lang: 'tsx',
      size: 'xs',
      code: `
class FavoriteButton extends Component<Props, State> {
  state = { isFavorite: false };

  toggle = () => {
    this.setState({ isFavorite: !this.state.isFavorite });
  };

  render() {
    return (
      <button onClick={this.toggle}>
        {this.state.isFavorite ? '★' : '☆'}
      </button>
    );
  }
}
`,
    },
    right: {
      label: '2019’dan beri: fonksiyon ve hook',
      tone: 'good',
      lang: 'tsx',
      size: 'xs',
      code: `
function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button onClick={() => setIsFavorite(!isFavorite)}>
      {isFavorite ? '★' : '☆'}
    </button>
  );
}
`,
    },
    revealRight: true,
    footer: (
      <p>
        Eski projelerde class component’lerle karşılaşacaksınız: çalışırlar, ama yeni kod fonksiyon ve hook ile yazılır.
      </p>
    ),
  }),
  demoSlide({
    id: 'render-triggers',
    block,
    title: 'Render ne zaman tetiklenir?',
    lead: 'Canlı: arama kutusuna yazalım, bir yıldıza tıklayalım, kompakt görünümü açalım.',
    steps: 5,
    render: (step) => <RenderFlashDemo step={step} />,
  }),
  statementSlide({
    id: 'not-bad',
    block,
    title: 'Her re-render kötü değildir',
    statement: (
      <>
        Render <em>ucuzdur</em>. Pahalı olan, ölçmeden yapılan optimizasyondur.
      </>
    ),
    sub: 'Önce doğru çalışan kodu yazıyoruz. Bir yavaşlık hissedersek Profiler ile ölçüyoruz. memo, useMemo ve useCallback 3. günde, ölçerek uygulamak 5. günde.',
  }),
  exerciseSlide({
    id: 'ex-01-02',
    block,
    title: 'Alıştırma: JSX ve render tahmini',
    minutes: 25,
    day: 'day-2',
    tasks: [
      {
        folder: '01-jsx',
        open: ['MemberList.tsx'],
        todo: [
          'Dosyanın başındaki DOM kodunu okuyalım.',
          'Üye kartını ve listesini JSX ile yazalım.',
        ],
      },
      {
        folder: '02-render-predict',
        open: ['README.md'],
        run: ['npm run day2:app'],
        todo: [
          'Dört senaryoda hangi bileşenlerin render olacağını tahmin edelim.',
          'Tahminleri uygulamanın “Render’ları göster” kutusuyla ya da React DevTools’ta kontrol edelim.',
        ],
      },
    ],
    tip: (
      <>
        02 için <code>npm run day2:app</code> açılır; sağ alttaki <b>Render’ları göster</b> kutusu ya da DevTools’ta <b>Highlight updates when components render</b> kullanılır.
      </>
    ),
  }),
];
