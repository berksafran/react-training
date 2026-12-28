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
import { DeferredDemo, TransitionSearchDemo } from '../../demos/DeferredDemo';
import { OptimisticDemo } from '../../demos/OptimisticDemo';
import { TransitionFormDemo } from '../../demos/TransitionFormDemo';
import { TransitionTabsDemo } from '../../demos/TransitionTabsDemo';

const block = 'b2';

export const block2: Slide[] = [
  sectionSlide({
    id: 'b2-section',
    block,
    title: 'Blok 2',
    time: '10.45–12.30',
    heading: 'React 19 (1): bekleme ve akıcılık',
    points: [
      'Acil olan ve bekleyebilen',
      'useDeferredValue',
      'useTransition ve Actions',
      'useOptimistic',
      'useActionState',
    ],
  }),
  statementSlide({
    id: 'urgent',
    block,
    title: 'Her güncelleme aynı derecede acil değil',
    statement: 'Harfin input’ta görünmesi acil. Yirmi kartın süzülmesi biraz bekleyebilir.',
    sub: 'React 18’den beri bir render’ı yarıda kesebiliyor. Hangi güncellemenin bekleyebileceğini ona biz söylüyoruz.',
  }),
  demoSlide({
    id: 'deferred-demo',
    block,
    title: 'Canlı: yavaş bir liste',
    lead: 'Her satır bir milisaniye sürüyor. Önce soldaki sürümde hızlıca “ilker” yazın, sonra sağdakinde.',
    steps: 1,
    render: () => <DeferredDemo />,
    code: [
      {
        label: '<SlowList query={query} />',
        tone: 'bad',
        code: `
const [query, setQuery] = useState('');

<input value={query} onChange={(e) => setQuery(e.target.value)} />
<SlowList query={query} />
`,
        annotations: [{ line: 4, text: 'input listeyi bekler', tone: 'bad' }],
      },
      {
        label: '<SlowList query={deferredQuery} />',
        tone: 'good',
        code: `
const [query, setQuery] = useState('');
const deferredQuery = useDeferredValue(query);
const isStale = query !== deferredQuery;

<input value={query} onChange={(e) => setQuery(e.target.value)} />
<div className={isStale ? 'stale' : undefined}>
  <SlowList query={deferredQuery} />
</div>

const SlowList = memo(function SlowList({ query }) {
  …
});
`,
        annotations: [
          { line: 2, text: 'önce eski değer, yenisi arkadan', tone: 'info' },
          { line: 3, text: 'liste geride mi?', tone: 'info' },
          { line: 10, text: 'memo şart', tone: 'good' },
        ],
      },
    ],
  }),
  codeSlide({
    id: 'use-deferred-value',
    block,
    title: 'useDeferredValue',
    lang: 'tsx',
    size: 'md',
    code: `
const [query, setQuery] = useState('');
const deferredQuery = useDeferredValue(query);
const isStale = query !== deferredQuery;

<input value={query} onChange={(e) => setQuery(e.target.value)} />
<div aria-busy={isStale} className={isStale ? 'stale' : undefined}>
  <SlowList query={deferredQuery} />
</div>
`,
    focus: ['2', '3,6', '7'],
    annotations: [
      { line: 2, text: 'önce eski değerle render, yenisi arkadan ve kesilebilir', tone: 'info', from: 0, to: 0 },
      { line: 3, text: 'liste geride mi? soluk göster', tone: 'info', from: 1, to: 1 },
      { line: 7, text: 'SlowList memo’lu olmalı: yoksa acil render da onu çizer', tone: 'bad', from: 2 },
    ],
  }),
  compareSlide({
    id: 'debounce-vs-deferred',
    block,
    title: 'Debounce mu, useDeferredValue mu?',
    left: {
      label: 'Debounce (3. gün)',
      tone: 'neutral',
      lang: 'ts',
      size: 'sm',
      code: `
const debounced = useDebounce(query, 300);
// her zaman 300 ms bekler
// ağa giden istekleri azaltır
`,
    },
    right: {
      label: 'useDeferredValue',
      tone: 'neutral',
      lang: 'ts',
      size: 'sm',
      code: `
const deferred = useDeferredValue(query);
// sabit bir bekleme yok, makinenin hızına uyar
// render’ı keser, istekleri azaltmaz
`,
    },
    footer: (
      <p>
        Her tuşta sunucuya istek gidiyorsa debounce. Liste tarayıcıda süzülüyor ve render yavaşsa{' '}
        <code>useDeferredValue</code>.
      </p>
    ),
  }),
  codeSlide({
    id: 'use-transition',
    block,
    title: 'useTransition: bu güncelleme bekleyebilir',
    lang: 'tsx',
    size: 'md',
    code: `
const [isPending, startTransition] = useTransition();

function selectTab(next: Tab) {
  startTransition(() => {
    setTab(next);
  });
}

<div className={isPending ? 'pending' : undefined}>{content}</div>
`,
    focus: ['4-6', '1,9'],
    annotations: [
      { line: 5, text: 'acil değil: araya giren tıklama önce işlenir', tone: 'info', from: 0, to: 0 },
      { line: 1, text: 'yeni sekme hazırlanırken eski ekran durur', tone: 'good', from: 1 },
    ],
  }),
  demoSlide({
    id: 'transition-search-demo',
    block,
    title: 'Canlı: aynı liste, bu kez useTransition',
    lead: 'State ikiye bölündü: input’un değeri acil, listenin filtresi bekleyebilir. Yine hızlıca “ilker” yazın.',
    steps: 1,
    render: () => <TransitionSearchDemo />,
    code: [
      {
        label: 'setFilter(value)',
        tone: 'bad',
        code: `
const [query, setQuery] = useState('');
const [filter, setFilter] = useState('');

function handleChange(e: ChangeEvent<HTMLInputElement>) {
  setQuery(e.target.value);
  setFilter(e.target.value);
}

<input value={query} onChange={handleChange} />
<SlowList query={filter} />
`,
        annotations: [{ line: 6, text: 'acil: input bunu bekler', tone: 'bad' }],
      },
      {
        label: 'startTransition(() => setFilter(value))',
        tone: 'good',
        code: `
const [query, setQuery] = useState('');
const [filter, setFilter] = useState('');
const [isPending, startTransition] = useTransition();

function handleChange(e: ChangeEvent<HTMLInputElement>) {
  setQuery(e.target.value);
  startTransition(() => setFilter(e.target.value));
}

<input value={query} onChange={handleChange} />
<div className={isPending ? 'stale' : undefined}>
  <SlowList query={filter} />
</div>
`,
        annotations: [
          { line: 6, text: 'acil', tone: 'info' },
          { line: 7, text: 'bekleyebilir', tone: 'good' },
          { line: 11, text: 'liste hazırlanırken soluk', tone: 'info' },
        ],
      },
    ],
  }),
  demoSlide({
    id: 'transition-tabs-demo',
    block,
    title: 'Canlı: sekme değişince ekran boşalmasın',
    lead: 'Gönderiler ve Fotoğraflar sunucudan geliyor (Suspense). Sekmeler arasında birkaç kez gezin.',
    steps: 1,
    render: () => <TransitionTabsDemo />,
    code: [
      {
        label: 'setTab(next)',
        tone: 'bad',
        code: `
const [tab, setTab] = useState(initialTab);

function selectTab(id: TabId) {
  setTab({ id, data: fetchTab(id) });
}

<Suspense fallback={<Spinner />}>
  <Panel tab={tab} />
</Suspense>

function Panel({ tab }: { tab: Tab }) {
  const items = use(tab.data);
  return <List items={items} />;
}
`,
        annotations: [
          { line: 4, text: 'acil güncelleme', tone: 'info' },
          { line: 7, text: 'eski içerik gider, spinner gelir', tone: 'bad' },
          { line: 12, text: 'veri gelene kadar askıda', tone: 'info' },
        ],
      },
      {
        label: 'startTransition(() => setTab(next))',
        tone: 'good',
        code: `
const [tab, setTab] = useState(initialTab);
const [isPending, startTransition] = useTransition();

function selectTab(id: TabId) {
  startTransition(() => {
    setTab({ id, data: fetchTab(id) });
  });
}

<div className={isPending ? 'pending' : undefined}>
  <Suspense fallback={<Spinner />}>
    <Panel tab={tab} />
  </Suspense>
</div>
`,
        annotations: [
          { line: 5, text: 'hazır değilse eski ekran kalsın', tone: 'good' },
          { line: 10, text: 'beklerken soluk', tone: 'info' },
        ],
      },
    ],
  }),
  codeSlide({
    id: 'actions',
    block,
    title: 'React 19: transition async olabilir',
    lead: 'İçinde await olan transition’a Action denir.',
    lang: 'tsx',
    size: 'sm',
    code: `
const [isPending, startTransition] = useTransition();

function handleSave() {
  startTransition(async () => {
    const error = await saveProfile(name);
    if (error) {
      setError(error);
      return;
    }
    startTransition(() => setSaved(true));
  });
}

<button disabled={isPending} onClick={handleSave}>
  {isPending ? 'Kaydediliyor…' : 'Kaydet'}
</button>
`,
    focus: ['4-5', '1,14-16', '10'],
    annotations: [
      { line: 4, text: 'async fonksiyon: istek bitene kadar transition sürer', tone: 'info', from: 0, to: 0 },
      { line: 14, text: 'isPending istek boyunca true: ayrı bir isLoading state’i yok', tone: 'good', from: 1, to: 1 },
      { line: 10, text: 'await’ten sonraki güncelleme yeniden startTransition içine', tone: 'info', from: 2 },
    ],
  }),
  demoSlide({
    id: 'transition-form-demo',
    block,
    title: 'Canlı: davet iki kez gitmesin',
    lead: 'Sunucu her isteğe 1,5 saniyede cevap veriyor. “Davet gönder”e art arda iki kez basın.',
    steps: 1,
    render: () => <TransitionFormDemo />,
    code: [
      {
        label: 'Bekleme durumu yok',
        tone: 'bad',
        code: `
async function handleSubmit() {
  try {
    await sendInvite(email);
    setSent((list) => [...list, email]);
    setError(null);
  } catch {
    setError('Davet gönderilemedi.');
  }
}

<button onClick={handleSubmit}>Davet gönder</button>
`,
        annotations: [{ line: 11, text: 'beklerken de tıklanabilir', tone: 'bad' }],
      },
      {
        label: 'startTransition(async () => …)',
        tone: 'good',
        code: `
const [isPending, startTransition] = useTransition();

function handleSubmit() {
  startTransition(async () => {
    try {
      await sendInvite(email);
      startTransition(() => {
        setSent((list) => [...list, email]);
        setError(null);
      });
    } catch {
      startTransition(() => setError('Davet gönderilemedi.'));
    }
  });
}
<button disabled={isPending} onClick={handleSubmit}>
  {isPending ? 'Gönderiliyor…' : 'Davet gönder'}
</button>
`,
        annotations: [
          { line: 4, text: 'istek bitene kadar isPending true', tone: 'good' },
          { line: 7, text: 'await’ten sonra yeniden sar', tone: 'info' },
        ],
      },
    ],
  }),
  demoSlide({
    id: 'optimistic-demo',
    block,
    title: 'Canlı: yıldız ne zaman dolmalı?',
    lead: 'Sunucu her isteğe 1,5 saniyede cevap veriyor.',
    steps: 1,
    render: () => <OptimisticDemo />,
    code: [
      {
        label: 'Sunucuyu bekle',
        tone: 'bad',
        code: `
const [saved, setSaved] = useState(false);
const [waiting, setWaiting] = useState(false);

async function toggle() {
  setWaiting(true);
  try {
    await save(!saved);
    setSaved(!saved);
  } finally {
    setWaiting(false);
  }
}

<button onClick={toggle}>{saved ? '★' : '☆'}</button>
`,
        annotations: [{ line: 8, text: 'yıldız ancak cevaptan sonra dolar', tone: 'bad' }],
      },
      {
        label: 'useOptimistic',
        tone: 'good',
        code: `
const [saved, setSaved] = useState(false);
const [shown, setShown] = useOptimistic(saved);

function toggle() {
  const next = !shown;
  startTransition(async () => {
    setShown(next);
    try {
      await save(next);
      startTransition(() => setSaved(next));
    } catch {
      setError('Kaydedilemedi.');
    }
  });
}

<button onClick={toggle}>{shown ? '★' : '☆'}</button>
`,
        annotations: [
          { line: 7, text: 'hemen dolar', tone: 'good' },
          { line: 12, text: 'hata: shown kendiliğinden saved’e döner', tone: 'info' },
        ],
      },
    ],
  }),
  codeSlide({
    id: 'use-optimistic',
    block,
    title: 'useOptimistic',
    lang: 'tsx',
    size: 'sm',
    code: `
const [isFavorite, setIsFavorite] = useState(initialFavorite);
const [optimisticFavorite, setOptimisticFavorite] = useOptimistic(isFavorite);

function toggle() {
  const next = !optimisticFavorite;
  startTransition(async () => {
    setOptimisticFavorite(next);
    try {
      await save(next);
      startTransition(() => setIsFavorite(next));
    } catch {
      setError('Kaydedilemedi, tekrar deneyin.');
    }
  });
}
`,
    focus: ['1-2', '7', '10', '12'],
    annotations: [
      { line: 2, text: 'işlem sürerken ekranda bu değer görünür', tone: 'info', from: 0, to: 0 },
      { line: 7, text: 'hemen dolar', tone: 'good', from: 1, to: 1 },
      { line: 10, text: 'sunucu onaylayınca gerçek state', tone: 'good', from: 2, to: 2 },
      { line: 12, text: 'hata: işlem bitince iyimser değer kendiliğinden isFavorite’e döner', tone: 'info', from: 3 },
    ],
  }),
  exerciseSlide({
    id: 'ex-04-05',
    block,
    title: 'Alıştırma: akıcı arama ve iyimser favori',
    minutes: 30,
    day: 'day-5',
    tasks: [
      {
        folder: '04-deferred-value',
        open: ['MemberSearch.tsx'],
        read: ['SlowList.tsx'],
        todo: ['Input hemen güncellensin, liste arkadan gelsin.', 'Liste geride kalınca aria-busy ve soluk görünüm.'],
      },
      {
        folder: '05-optimistic',
        open: ['FavoriteButton.tsx'],
        todo: ['Yıldız tıklandığı anda dolsun.', 'Sunucu hata verirse eski hâline dönsün ve uyarı görünsün.'],
      },
    ],
    tip: <>Testler sahte bir sunucu kullanıyor: cevabın ne zaman geleceğine test karar veriyor.</>,
  }),
  codeSlide({
    id: 'use-action-state',
    block,
    title: 'useActionState: sonuç bir sonraki durum',
    lang: 'tsx',
    size: 'xs',
    code: `
type InviteState = { sent: number; error: string | null };

const [state, sendAction, isPending] = useActionState(
  async (previous: InviteState): Promise<InviteState> => {
    try {
      await sendInvite(email);
      return { sent: previous.sent + 1, error: null };
    } catch {
      return { ...previous, error: 'Davet gönderilemedi.' };
    }
  },
  { sent: 0, error: null },
);

<button disabled={isPending} onClick={() => startTransition(() => sendAction())}>
  {isPending ? 'Gönderiliyor…' : 'Davet gönder'}
</button>
`,
    focus: ['3-4', '7,9', '15'],
    annotations: [
      {
        line: 4,
        text: 'işlem bir önceki durumu alır, yenisini döndürür: useReducer gibi, ama async',
        tone: 'info',
        from: 0,
        to: 0,
      },
      { line: 7, text: 'sayı ve hata tek bir sonuçta: birbirini tutmayan iki state yok', tone: 'good', from: 1, to: 1 },
      { line: 15, text: 'form dışında: transition içinde çağır; isPending hazır', tone: 'info', from: 2 },
    ],
  }),
  roundSlide({
    id: 'which-hook',
    block,
    title: 'Hangi araç?',
    lead: 'Parmakla: 1, 2, 3 ya da 4.',
    choices: ['useDeferredValue', 'useTransition', 'useOptimistic', 'useActionState'],
    items: [
      {
        label: 'Beğeni düğmesi',
        prompt: 'Bir yoruma “beğen”. Sunucu neredeyse hiç hata vermiyor, kullanıcı anında görmek istiyor.',
        answer: 2,
        why: 'Sonuç tahmin edilebilir: hemen göster, hata olursa React geri alır.',
      },
      {
        label: 'Prop olarak gelen arama',
        prompt: 'Yavaş bir grafik bileşeni, filtreyi üst bileşenden prop olarak alıyor.',
        answer: 0,
        why: 'Setter elimizde değil, değer dışarıdan geliyor: gecikmeli bir kopyasını kullan.',
      },
      {
        label: 'Yavaş sekme',
        prompt: 'Raporlar sekmesine geçmek yarım saniye sürüyor, bu arada diğer sekmelere tıklanabilmeli.',
        answer: 1,
        why: 'setTab bizim elimizde: startTransition ile sar, isPending ile eski ekranı soluk göster.',
      },
      {
        label: '“Tekrar gönder” sayacı',
        prompt: 'Doğrulama e-postasını tekrar gönderen düğme. Kaç kez gönderildiği ve son hata gösteriliyor.',
        answer: 3,
        why: 'Her sonuç bir önceki durumdan hesaplanıyor; bekleme durumu da hazır geliyor.',
      },
    ],
  }),
  choiceSlide({
    id: 'optimistic-wrong',
    block,
    title: 'Tahmin',
    heading: 'Hangisinde iyimser güncelleme yanlış olur?',
    options: ['Favoriye eklemek', 'Bir yorumu beğenmek', 'Para transferi', 'Okundu işaretlemek'],
    answer: 2,
    explain: (
      <p>
        Sonucu tahmin edilemeyen ya da geri alınması kullanıcıyı yanıltacak işlemde önce sunucunun cevabı beklenir.
        “Para gönderildi” yazıp sonra geri almak kabul edilemez.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-06',
    block,
    title: 'Alıştırma: davet düğmesi',
    minutes: 15,
    day: 'day-5',
    tasks: [
      {
        folder: '06-action-state',
        open: ['InviteButton.tsx'],
        todo: [
          'İki state ve elle tutulan bekleme durumu yerine tek bir useActionState.',
          'Beklerken düğme devre dışı ve “Gönderiliyor…”.',
          'Başarıda sayı, hatada uyarı.',
        ],
      },
    ],
  }),
];
