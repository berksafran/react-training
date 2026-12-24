import {
  compareSlide,
  demoSlide,
  exerciseSlide,
  listSlide,
  sectionSlide,
  statementSlide,
} from '../../components/layouts';
import type { Slide } from '../../deck/types';
import { ReduxDevToolsDemo } from '../../demos/ReduxDevToolsDemo';

const block = 'b4';

export const block4: Slide[] = [
  sectionSlide({
    id: 'b4-section',
    block,
    title: 'Blok 4',
    time: '15.15–17.00',
    heading: 'Uygulama: compound filtre ve favoriler',
    points: ['Compound component kalıbı', 'HOC’a kısa bakış', 'Dört kontrol noktası', 'Gün sonu quiz'],
  }),
  compareSlide({
    id: 'compound-why',
    block,
    title: 'Bir sekme bileşeni nasıl kullanılmalı?',
    left: {
      label: 'Her şey props’ta',
      tone: 'bad',
      lang: 'tsx',
      size: 'sm',
      code: `
<Tabs
  items={[
    { value: 'Tümü', label: 'Tümü', content: <List /> },
    { value: 'Frontend', label: 'Frontend', content: <List /> },
  ]}
  value={department}
  onChange={setDepartment}
  renderLabel={(item) => <b>{item.label}</b>}
  showBadge
  badgePosition="right"
/>
`,
    },
    right: {
      label: 'Compound: parçalar birlikte çalışıyor',
      tone: 'good',
      lang: 'tsx',
      size: 'sm',
      code: `
<Tabs value={department} onValueChange={setDepartment}>
  <Tabs.List label="Departman">
    <Tabs.Tab value="Tümü">Tümü</Tabs.Tab>
    <Tabs.Tab value="Frontend">
      <b>Frontend</b> <Badge>6</Badge>
    </Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value={department}>
    <List />
  </Tabs.Panel>
</Tabs>
`,
    },
    revealRight: true,
  }),
  compareSlide({
    id: 'compound-how',
    block,
    title: 'Parçalar nasıl haberleşir?',
    lead: 'En küçük örnek, aç/kapa: ana bileşen state’i tutar, parçalar Context’ten okur.',
    left: {
      label: 'Ana bileşen: state ve Context',
      tone: 'neutral',
      lang: 'tsx',
      size: 'xs',
      code: `
const DisclosureContext = createContext({
  open: false,
  toggle: () => {},
});

function Disclosure({ children }: Props) {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(!open);
  return (
    <DisclosureContext value={{ open, toggle }}>
      {children}
    </DisclosureContext>
  );
}
`,
    },
    right: {
      label: 'Parçalar: yalnızca okur',
      tone: 'good',
      lang: 'tsx',
      size: 'xs',
      code: `
function Button({ children }: Props) {
  const { toggle } = useContext(DisclosureContext);
  return <button onClick={toggle}>{children}</button>;
}

function Panel({ children }: Props) {
  const { open } = useContext(DisclosureContext);
  return open ? <div>{children}</div> : null;
}

Disclosure.Button = Button;
Disclosure.Panel = Panel;
`,
    },
    revealRight: true,
    footer: (
      <p className="lead">
        Kullanım: <code>&lt;Disclosure&gt;</code> içine <code>&lt;Disclosure.Button&gt;</code> ve{' '}
        <code>&lt;Disclosure.Panel&gt;</code>. İkisi birbirini tanımıyor, yalnızca Context’i okuyor.
      </p>
    ),
  }),
  compareSlide({
    id: 'hoc',
    block,
    title: 'Kısa bir bakış: HOC',
    lead: 'Hook’lardan önce mantığı paylaşmanın yolu: bileşeni saran bir fonksiyon.',
    left: {
      label: 'Higher-order component',
      tone: 'neutral',
      lang: 'tsx',
      size: 'sm',
      code: `
function withFavorites<P>(Component: ComponentType<P & Favorites>) {
  return function WithFavorites(props: P) {
    const favorites = useFavorites();
    return <Component {...props} {...favorites} />;
  };
}

export default withFavorites(MemberCard);
`,
    },
    right: {
      label: 'Bugün: hook',
      tone: 'good',
      lang: 'tsx',
      size: 'sm',
      code: `
function MemberCard({ member }: Props) {
  const { isFavorite, toggle } = useFavorites();
  // …
}
`,
    },
  }),
  exerciseSlide({
    id: 'ex-lab',
    block,
    title: 'Uygulama: ekip dizini',
    minutes: 65,
    day: 'day-3',
    tasks: [
      {
        folder: '09-lab',
        open: ['Tabs.tsx'],
        run: ['npm run day3 -- cp1', 'npm run day3:lab'],
        todo: ['1. Compound <Tabs>: Context, roller, seçili sekme.'],
      },
      {
        folder: '09-lab',
        open: ['TeamDirectory.tsx'],
        run: ['npm run day3 -- cp2'],
        todo: ['2. Departman <select>’i yerine sekmeler: “Tümü” ve her departman.'],
      },
      {
        folder: '09-lab',
        open: ['useDebounce.ts', 'TeamDirectory.tsx'],
        run: ['npm run day3 -- cp3'],
        todo: ['3. Arama 300 ms gecikmeyle süzsün, input anında güncellensin.'],
      },
      {
        folder: '09-lab',
        open: ['FavoritesContext.tsx', 'MemberCard.tsx', 'MemberDetail.tsx'],
        run: ['npm run day3 -- cp4'],
        todo: ['4. Favoriler Context’te: kart, detay paneli ve başlık aynı favorileri göstersin.'],
      },
    ],
    tip: (
      <>
        Her kontrol noktasının “Konuşun” sorusu ve bonuslar <code>day-3/README.md</code>’de.
      </>
    ),
  }),
  listSlide({
    id: 'recap',
    block,
    title: 'Bugün öğrendiklerimiz nerede karşımıza çıkacak?',
    items: [
      <span className="recap-row">
        <b>Türetilmiş veri, effect’siz hesaplama</b>
        <span>4. gün · sunucu verisi ve filtreler</span>
      </span>,
      <span className="recap-row">
        <b>Context ve Provider</b>
        <span>4. gün · Server ve Client Component sınırı</span>
      </span>,
      <span className="recap-row">
        <b>useDebounce, AbortController</b>
        <span>4. gün · race condition’sız arama</span>
      </span>,
      <span className="recap-row">
        <b>Memoization, useEffectEvent ve React 19</b>
        <span>5. gün · Profiler ile ölçerek</span>
      </span>,
    ],
  }),
  statementSlide({
    id: 'quiz',
    block,
    title: 'Gün sonu quiz',
    statement: 'Gün sonu quiz',
    sub: '12 soru. Her soruda önce tahmin, sonra açıklama.',
    aside: (
      <p className="statement-aside">
        <a className="quiz-link" href="#/quiz/day-3/1/0">
          Quiz’i başlat →
        </a>
      </p>
    ),
  }),
  demoSlide({
    id: 'redux-devtools',
    block,
    title: 'Bonus: Redux DevTools',
    lead: 'Store’a giden her eylem kayda geçer. Kayıt geri sarılabilir.',
    steps: 1,
    render: () => <ReduxDevToolsDemo />,
  }),
];
