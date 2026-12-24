import {
  choiceSlide,
  codeSlide,
  compareSlide,
  demoSlide,
  exerciseSlide,
  listSlide,
  roundSlide,
  sectionSlide,
} from '../../components/layouts';
import type { Slide } from '../../deck/types';
import { PropDrillingDemo } from '../../demos/PropDrillingDemo';
import { ReduxFlowDemo } from '../../demos/ReduxFlowDemo';

const block = 'b2';

export const block2: Slide[] = [
  sectionSlide({
    id: 'b2-section',
    block,
    title: 'Blok 2',
    time: '10.45–12.30',
    heading: 'State yönetimi: yerel state’ten global store’a',
    points: [
      'State nereye konur?',
      'Filtre sonucunu türetmek',
      'Prop drilling ve Context',
      'useReducer',
      'Context’in sınırları',
      'Redux, Redux Toolkit ve Zustand',
    ],
  }),
  roundSlide({
    id: 'where-state',
    block,
    title: 'Bu state nereye?',
    lead: 'Her senaryoda önce tahmin, parmakla oylama.',
    choices: ['Bileşenin kendisi', 'Ortak üst bileşen', 'Context', 'Global store', 'State değil: türet'],
    items: [
      {
        label: 'Kartın “detayları aç” durumu',
        prompt: 'Bir üye kartındaki “Detayları göster” düğmesinin açık ya da kapalı olması.',
        answer: 0,
        why: 'Yalnızca o kartı ilgilendiriyor. State olabildiğince aşağıda: değişince yalnızca o kart render olur.',
      },
      {
        label: 'Arama metni',
        prompt: 'Arama kutusundaki metin. Liste de, “12 kişi” yazan sayaç da ona göre değişiyor.',
        answer: 1,
        why: 'Üç kardeş bileşen aynı değeri kullanıyor: onların en yakın ortak üst bileşeni. Dün ekip dizininde yaptığımız.',
      },
      {
        label: 'Filtrelenmiş liste',
        prompt: 'Arama metnine ve departmana göre süzülmüş üye listesi.',
        answer: 4,
        why: 'Liste ve filtreden her an hesaplanabilir. Ayrı bir state’te tutarsak iki kaynak bir gün birbirinden kopar.',
      },
      {
        label: 'Giriş yapan kullanıcı',
        prompt: 'Giriş yapan kullanıcının adı ve yetkileri. Başlıkta, menüde ve 15 farklı sayfada okunuyor, nadiren değişiyor.',
        answer: 2,
        why: 'Çok yerde okunuyor, seyrek değişiyor: Context’in tam kullanım alanı.',
      },
      {
        label: 'Favori sayısı',
        prompt: 'Başlıkta “3 favori” yazan sayı.',
        answer: 4,
        why: 'Favori listesinin uzunluğu. Ayrı bir sayaç tutmak, listeyle sayının birbirini tutmaması demek.',
      },
      {
        label: 'Formdaki taslak',
        prompt: 'Profil düzenleme formunda henüz kaydedilmemiş metin.',
        answer: 0,
        why: 'Kaydedilene kadar yalnızca formun işi. Global bir yere koymak, formun dışındaki her şeyi gereksiz yere ilgilendirir.',
      },
      {
        label: 'Uygulama genelinde favoriler',
        prompt:
          'Favoriler listede, detayda, başlıkta ve ayrı bir “Favorilerim” sayfasında. Sık değişiyor, sayfa yenilenince kalmalı, ekip devtools ile izlemek istiyor.',
        answer: 3,
        why: 'Context de olur; ama sık değişen, kalıcı ve büyüyen bir paylaşılan state global store’un alanı. Bugün ikisini de göreceğiz.',
      },
    ],
  }),
  choiceSlide({
    id: 'hunt-derived',
    block,
    title: 'Bug avı',
    heading: 'Bu kodun sorunu ne?',
    lang: 'tsx',
    size: 'sm',
    code: `
function MemberSearch({ members }: { members: Member[] }) {
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState<Member[]>([]);

  useEffect(() => {
    setVisible(members.filter((m) => m.name.includes(query)));
  }, [members, query]);

  return <List members={visible} />;
}
`,
    options: [
      'Bağımlılık listesi eksik',
      'visible ayrı bir state olmamalı',
      'filter yerine find kullanılmalı',
      'Sorun yok',
    ],
    answer: 1,
    explain: (
      <p>
        <code>visible</code> her an <code>members</code> ve <code>query</code>’den hesaplanabilir. Effect ile eşitlemek önce boş,
        sonra dolu iki render demek. Hesaplamayı render sırasında yapıyoruz: <code>const visible = members.filter(…)</code>.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-04',
    block,
    title: 'Birlikte: türetilmiş veri',
    minutes: 10,
    day: 'day-3',
    mode: 'together',
    tasks: [
      {
        folder: '04-derive-state',
        open: ['MemberSearch.tsx'],
        todo: ['visible state’ini ve effect’i kaldıralım, listeyi render sırasında hesaplayalım.'],
      },
    ],
    tip: (
      <>
        Testler React’in <code>{'<Profiler>'}</code> bileşeniyle render sayısını ölçüyor: her tuşta tek render bekleniyor.
      </>
    ),
  }),
  demoSlide({
    id: 'drilling-demo',
    block,
    title: 'Prop drilling',
    lead: 'Favoriler App’te. Turuncu kutular onları hiç kullanmıyor, yalnızca aşağı taşıyor.',
    steps: 1,
    render: () => <PropDrillingDemo initial="props" />,
  }),
  codeSlide({
    id: 'context-code',
    block,
    title: 'Context ile favoriler',
    lead: 'Değeri sağlayan bir Provider, okuyan küçük bir hook. Aradakiler hiçbir şey bilmiyor.',
    lang: 'tsx',
    size: 'xs',
    filename: '05-context/FavoritesContext.tsx',
    code: `
const FavoritesContext = createContext<Favorites | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const favorites: Favorites = {
    ids,
    isFavorite: (id) => ids.includes(id),
    toggle: (id) => setIds((current) => toggled(current, id)),
  };
  return <FavoritesContext value={favorites}>{children}</FavoritesContext>;
}

export function useFavorites() {
  const favorites = useContext(FavoritesContext);
  if (!favorites) throw new Error('useFavorites, FavoritesProvider içinde kullanılmalı');
  return favorites;
}
`,
    focus: ['1', '3-11', '10', '13-17'],
    annotations: [
      { line: 1, text: 'varsayılan null: Provider’sız kullanımı yakalamak için', tone: 'info', from: 0, to: 0 },
      { line: 4, text: 'state Provider’ın içinde yaşıyor', tone: 'info', from: 1, to: 1 },
      { line: 10, text: 'React 19: <Context.Provider> değil, <Context>', tone: 'good', from: 2, to: 2 },
      { line: 15, text: 'unutulan Provider sessiz bir hata olmasın', tone: 'good', from: 3 },
    ],
  }),
  demoSlide({
    id: 'context-demo',
    block,
    title: 'Aynı ağaç, Context ile',
    lead: 'Bir yıldıza basalım: şimdi hangi kutular yanıp sönüyor?',
    steps: 1,
    render: () => <PropDrillingDemo initial="context" />,
  }),
  exerciseSlide({
    id: 'ex-05',
    block,
    title: 'Birlikte: prop drilling’den Context’e',
    minutes: 20,
    day: 'day-3',
    mode: 'together',
    tasks: [
      {
        folder: '05-context',
        open: ['FavoritesContext.tsx', 'App.tsx', 'FavoriteCount.tsx', 'MemberCard.tsx'],
        read: ['Layout.tsx', 'Header.tsx', 'MemberList.tsx'],
        todo: [
          'FavoritesProvider ve useFavorites’i yazalım.',
          'App uygulamayı Provider ile sarsın.',
          'FavoriteCount ve MemberCard favorileri Context’ten okusun, aradakilerden props’lar silinsin.',
        ],
      },
    ],
    tip: <>Tip testi (context.test-d.ts) aradaki bileşenlerde favori props’u kalmamasını istiyor.</>,
  }),
  codeSlide({
    id: 'reducer',
    block,
    title: 'useReducer: işlemleri tek yerde toplamak',
    lang: 'ts',
    size: 'xs',
    filename: '06-reducer/favoritesReducer.ts',
    code: `
type FavoritesAction =
  | { type: 'toggle'; id: string }
  | { type: 'clear' }
  | { type: 'favorite-all'; ids: string[] };

function favoritesReducer(state: string[], action: FavoritesAction): string[] {
  switch (action.type) {
    case 'toggle':
      return state.includes(action.id) ? state.filter((id) => id !== action.id) : [...state, action.id];
    case 'clear':
      return [];
    case 'favorite-all':
      return [...state, ...action.ids.filter((id) => !state.includes(id))];
    default: {
      const unhandled: never = action;
      throw new Error(\`Bilinmeyen eylem: \${JSON.stringify(unhandled)}\`);
    }
  }
}
`,
    focus: ['1-4', '6-19', '14-17'],
    annotations: [
      { line: 1, text: '1. günün discriminated union’ı', tone: 'type', from: 0, to: 0 },
      { line: 6, text: 'eski state + eylem → yeni state, React yok', tone: 'info', from: 1, to: 1 },
      { line: 15, text: 'yeni eylem unutulursa derlenmez', tone: 'good', from: 2, to: 2 },
    ],
  }),
  choiceSlide({
    id: 'state-or-reducer',
    block,
    title: 'Tahmin',
    heading: 'Hangisi useReducer’a geçmek için iyi bir işaret?',
    options: [
      'Bileşende tek bir boolean var',
      'Aynı state’i değiştiren birçok işlem ve birbirine bağlı kurallar var',
      'State bir sayı',
      'Bileşen 50 satırdan uzun',
    ],
    answer: 1,
    explain: (
      <p>
        Birkaç farklı işlem aynı state’i değiştiriyorsa (ekle, çıkar, temizle, hepsini seç) kurallar tek bir saf fonksiyonda
        toplanınca okunur ve test edilir. Tek bir değer için <code>useState</code> yeterli.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-06',
    block,
    title: 'Birlikte: favoritesReducer',
    minutes: 12,
    day: 'day-3',
    mode: 'together',
    tasks: [
      {
        folder: '06-reducer',
        open: ['favoritesReducer.ts', 'FavoritesBoard.tsx'],
        todo: [
          'Üç eylemi yazalım, gelen diziye dokunmadan.',
          'switch’in sonuna never kontrolü.',
          'FavoritesBoard’daki useState ve üç fonksiyon yerine useReducer.',
        ],
      },
    ],
  }),
  demoSlide({
    id: 'context-limit',
    block,
    title: 'Context’in sınırı',
    lead: 'Arama metnini de aynı Context’e koyduk. Kutuya bir şey yazalım.',
    steps: 1,
    render: () => <PropDrillingDemo initial="context-query" />,
  }),
  listSlide({
    id: 'context-limit-fixes',
    block,
    title: 'Sık değişen veri ve Context',
    items: [
      <>
        <b>Sık değişeni yerelde tutmak.</b> Arama metni yalnızca listeyi ilgilendiriyorsa Context’e hiç girmesin.
      </>,
      <>
        <b>Context’i bölmek.</b> Favoriler bir Context, arama başka bir Context: biri değişince diğerini okuyanlar render
        olmaz.
      </>,
      <>
        <b>Seçici okuyabilen bir store.</b> Zustand ve Redux, bileşenin yalnızca kullandığı parçayı dinlemesine izin verir.
      </>,
      <>
        <b>Önce ölçmek.</b> Gereksiz render her zaman bir sorun değil. Profiler ile ölçmek 5. günde.
      </>,
    ],
  }),
  demoSlide({
    id: 'redux-flow',
    block,
    title: 'Redux: tek yönlü veri akışı',
    lead: '06’daki useReducer’ı bütün uygulamaya yaymak gibi: tek store, eylemler, saf bir reducer.',
    steps: 5,
    render: (step) => <ReduxFlowDemo step={step} />,
  }),
  compareSlide({
    id: 'redux-classic',
    block,
    title: 'Klasik Redux: her şey elle',
    left: {
      label: 'Eylemler ve reducer',
      tone: 'neutral',
      lang: 'ts',
      size: 'xs',
      code: `
const TOGGLE = 'favorites/toggle';
const CLEAR = 'favorites/clear';

const toggle = (id: string) => ({ type: TOGGLE, payload: id });
const clear = () => ({ type: CLEAR });

function favorites(state: string[] = [], action: AnyAction) {
  switch (action.type) {
    case TOGGLE:
      return state.includes(action.payload)
        ? state.filter((id) => id !== action.payload)
        : [...state, action.payload];
    case CLEAR:
      return [];
    default:
      return state;
  }
}
`,
      annotations: [
        { line: 1, text: 'tip sabitleri elle', tone: 'bad' },
        { line: 5, text: 'her eylem için bir üretici', tone: 'bad' },
        { line: 12, text: 'mutasyonsuz kopya elle', tone: 'bad' },
      ],
    },
    right: {
      label: 'Store ve bileşen',
      tone: 'neutral',
      lang: 'tsx',
      size: 'xs',
      code: `
const store = createStore(combineReducers({ favorites }));

// main.tsx: Context gibi bir Provider
<Provider store={store}>
  <App />
</Provider>

// bileşende
const count = useSelector((s: RootState) => s.favorites.length);
const dispatch = useDispatch();
dispatch(toggle('m01'));
`,
      annotations: [{ line: 8, text: 'yalnızca seçilen sayı değişince render', tone: 'good' }],
    },
  }),
  compareSlide({
    id: 'rtk-zustand',
    block,
    title: 'Redux Toolkit ve Zustand: aynı favoriler',
    left: {
      label: 'Redux Toolkit',
      tone: 'neutral',
      lang: 'ts',
      size: 'xs',
      code: `
const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: [] as string[],
  reducers: {
    toggle: (state, action: PayloadAction<string>) => {
      const i = state.indexOf(action.payload);
      if (i === -1) state.push(action.payload);
      else state.splice(i, 1);
    },
    clear: () => [],
  },
});
export const store = configureStore({ reducer: { favorites: favoritesSlice.reducer } });

// bileşende
const count = useSelector((s: RootState) => s.favorites.length);
const dispatch = useDispatch();
dispatch(favoritesSlice.actions.toggle('m01'));
`,
    },
    right: {
      label: 'Zustand',
      tone: 'neutral',
      lang: 'ts',
      size: 'xs',
      code: `
type FavoritesStore = {
  ids: string[];
  toggle: (id: string) => void;
  clear: () => void;
};

export const useFavorites = create<FavoritesStore>()((set) => ({
  ids: [],
  toggle: (id) =>
    set((s) => ({
      ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id],
    })),
  clear: () => set({ ids: [] }),
}));

// bileşende: Provider yok
const count = useFavorites((s) => s.ids.length);
const toggle = useFavorites((s) => s.toggle);
toggle('m01');
`,
    },
  }),
  roundSlide({
    id: 'which-tool',
    block,
    title: 'Hangisi?',
    choices: ['useState', 'Context', 'Zustand', 'Redux Toolkit'],
    items: [
      {
        label: 'Tek formun aç/kapa durumu',
        prompt: 'Bir modalın açık ya da kapalı olması. Yalnızca onu açan sayfa biliyor.',
        answer: 0,
        why: 'Paylaşılmayan state için kütüphane gerekmez. Çoğu state bu gruptadır.',
      },
      {
        label: 'Tema',
        prompt: 'Açık / koyu tema. Her bileşen okuyabilmeli, yılda bir değişiyor.',
        answer: 1,
        why: 'Seyrek değişen, her yerde okunan bir değer: Context ve ek bağımlılık yok.',
      },
      {
        label: 'Küçük ekip, paylaşılan favoriler',
        prompt: 'Birkaç ekranda paylaşılan, sık değişen favoriler. Ekip küçük, az kod istiyor.',
        answer: 2,
        why: 'Provider yok, birkaç satır, seçici okuma. Küçük ve orta uygulamalar için iyi bir varsayılan.',
      },
      {
        label: 'Büyük ekip, karmaşık kurallar',
        prompt: 'On geliştirici, onlarca ekran, karmaşık iş kuralları. Herkes aynı kalıbı izlesin, her eylem devtools’ta görünsün.',
        answer: 3,
        why: 'Katı yapı (slice, action, reducer) büyük ekipte bir avantaj: her değişiklik aynı yoldan geçer ve izlenir.',
      },
    ],
  }),
];
