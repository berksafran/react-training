import {
  choiceSlide,
  codeSlide,
  compareSlide,
  demoSlide,
  exerciseSlide,
  roundSlide,
  sectionSlide,
} from '../../components/layouts';
import type { Slide } from '../../deck/types';
import { ActivityDemo } from '../../demos/ActivityDemo';

const block = 'b3';

export const block3: Slide[] = [
  sectionSlide({
    id: 'b3-section',
    block,
    title: 'Blok 3',
    time: '13.30–15.00',
    heading: 'React 19 (2): daha az kod',
    points: ['use() ve Suspense', 'ref bir prop', 'Bileşende <title>', 'useEffectEvent', '<Activity>'],
  }),
  compareSlide({
    id: 'use-before-after',
    block,
    title: 'Veriyi beklemek: önce ve sonra',
    left: {
      label: 'Effect, iki state ve bir bayrak',
      tone: 'bad',
      lang: 'tsx',
      size: 'xs',
      code: `
function MemberPanel({ memberId }) {
  const [member, setMember] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let ignore = false;
    fetchMember(memberId)
      .then((m) => !ignore && setMember(m))
      .catch(() => !ignore && setFailed(true));
    return () => { ignore = true; };
  }, [memberId]);

  if (failed) return <p>Üye yüklenemedi.</p>;
  if (!member) return <p>Yükleniyor…</p>;
  return <h2>{member.name}</h2>;
}
`,
    },
    right: {
      label: 'use() okur, gerisini sınırlar üstlenir',
      tone: 'good',
      lang: 'tsx',
      size: 'xs',
      code: `
function MemberPanel({ memberPromise }) {
  const member = use(memberPromise);
  return <h2>{member.name}</h2>;
}

// Bir üstte:
<ErrorBoundary fallback={<p>Üye yüklenemedi.</p>}>
  <Suspense fallback={<p>Yükleniyor…</p>}>
    <MemberPanel memberPromise={promise} />
  </Suspense>
</ErrorBoundary>
`,
    },
    revealRight: true,
    footer: (
      <p>
        Promise bekliyorsa en yakın <code>Suspense</code> yedeğini gösterir, reddedilirse en yakın{' '}
        <code>ErrorBoundary</code>. Bileşen yalnızca “veri geldi” hâlini anlatır.
      </p>
    ),
  }),
  choiceSlide({
    id: 'use-pitfall',
    block,
    title: 'Tahmin',
    heading: 'Bu kodun sorunu ne?',
    lang: 'tsx',
    size: 'md',
    code: `
function MemberPanel({ id }: { id: string }) {
  const member = use(fetchMember(id));
  return <h2>{member.name}</h2>;
}
`,
    options: [
      'use() yalnızca Server Component’te çalışır',
      'Her render’da yeni bir Promise: panel hiç bitmeyen bir beklemeye girer',
      'Suspense olmadığı için derleme hatası',
      'Sorun yok',
    ],
    answer: 1,
    explain: (
      <p>
        Promise render’ın dışında oluşmalı: tıklama anında, bir üst bileşende ya da Next’te bir Server Component’te.
        Render’da oluşturulan Promise her denemede yenisiyle değişir, React hiçbirinin bitmesini göremez.
      </p>
    ),
  }),
  codeSlide({
    id: 'use-context',
    block,
    title: 'use() bir koşulun arkasında çağrılabilir',
    lang: 'tsx',
    size: 'md',
    code: `
function Price({ amount, showCurrency }: PriceProps) {
  if (!showCurrency) return <span>{amount}</span>;

  const { currency } = use(SettingsContext);
  return <span>{amount} {currency}</span>;
}
`,
    focus: ['2', '4'],
    annotations: [
      { line: 2, text: 'erken return', tone: 'info', from: 0, to: 0 },
      { line: 4, text: 'useContext burada çağrılamaz, use çağrılabilir', tone: 'good', from: 1 },
    ],
  }),
  exerciseSlide({
    id: 'ex-07',
    block,
    title: 'Alıştırma: use() ile üye paneli',
    minutes: 20,
    day: 'day-5',
    tasks: [
      {
        folder: '07-use',
        open: ['MemberPanel.tsx', 'MemberPage.tsx'],
        read: ['ErrorBoundary.tsx'],
        todo: [
          'Panel Promise’i use() ile okusun: state ve effect gitsin.',
          'MemberPage beklerken “Yükleniyor…”, hatada “Üye yüklenemedi.” göstersin.',
          'Başka bir üye seçilince panel yeni Promise’i beklesin.',
        ],
      },
    ],
  }),
  compareSlide({
    id: 'ref-prop',
    block,
    title: 'ref artık sıradan bir prop',
    left: {
      label: 'React 18: forwardRef',
      tone: 'bad',
      lang: 'tsx',
      size: 'xs',
      code: `
export const SearchField = forwardRef<
  HTMLInputElement,
  SearchFieldProps
>(function SearchField({ label, ...props }, ref) {
  return (
    <label>
      {label}
      <input ref={ref} {...props} />
    </label>
  );
});
`,
    },
    right: {
      label: 'React 19: props’tan al',
      tone: 'good',
      lang: 'tsx',
      size: 'xs',
      code: `
type SearchFieldProps =
  ComponentPropsWithRef<'input'> & { label: string };

export function SearchField({
  label,
  ref,
  ...props
}: SearchFieldProps) {
  return (
    <label>
      {label}
      <input ref={ref} {...props} />
    </label>
  );
}
`,
    },
    footer: (
      <p>
        Motif UI gibi kütüphanelerde ve eski kodda <code>forwardRef</code> görmeye devam edeceksiniz; çalışmaya devam
        ediyor, ileride kaldırılacak.
      </p>
    ),
  }),
  codeSlide({
    id: 'ref-cleanup',
    block,
    title: 'Callback ref temizlik döndürebilir',
    lang: 'tsx',
    size: 'md',
    code: `
const measure = (node: HTMLDivElement) => {
  const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
  observer.observe(node);
  return () => observer.disconnect();
};

<div ref={measure}>{children}</div>
`,
    focus: ['1-3', '4'],
    annotations: [
      { line: 1, text: 'eleman DOM’a girince çağrılır', tone: 'info', from: 0, to: 0 },
      { line: 4, text: 'eleman kalkınca React bunu çağırır: effect’teki cleanup gibi', tone: 'good', from: 1 },
    ],
  }),
  codeSlide({
    id: 'title-meta',
    block,
    title: '<title> ve <meta> bileşenin içinde',
    lang: 'tsx',
    size: 'md',
    code: `
function ProfileHead({ member }: { member: Member }) {
  return (
    <>
      <title>{\`\${member.name} · Ekip Dizini\`}</title>
      <meta name="description" content={member.title} />
    </>
  );
}
`,
    focus: ['4-5'],
    annotations: [{ line: 4, text: 'React bunları <head>’e taşır, bileşen kalkınca kaldırır', tone: 'good' }],
  }),
  compareSlide({
    id: 'effect-event',
    block,
    title: 'useEffectEvent: 3. günün bonusu, tamamı',
    lead: 'Effect bir değeri okumalı, ama o değer değişti diye yeniden kurulmamalı.',
    left: {
      label: 'Tema değişince bağlantı kopup yeniden kuruluyor',
      tone: 'bad',
      lang: 'tsx',
      size: 'xs',
      code: `
useEffect(() => {
  const connection = connect(roomId);
  connection.on('message', (message) => {
    showToast(message, theme);
  });
  return () => connection.close();
}, [roomId, theme]);
`,
    },
    right: {
      label: 'Yalnızca oda değişince',
      tone: 'good',
      lang: 'tsx',
      size: 'xs',
      code: `
const onMessage = useEffectEvent((message: string) => {
  showToast(message, theme);
});

useEffect(() => {
  const connection = connect(roomId);
  connection.on('message', onMessage);
  return () => connection.close();
}, [roomId]);
`,
    },
    revealRight: true,
    footer: (
      <p>
        <code>onMessage</code> her çağrıldığında en son <code>theme</code>’i görür ama bağımlılık listesine girmez.
        Yalnızca effect’in içinden çağrılır; bir düğmenin <code>onClick</code>’ine verilmez.
      </p>
    ),
  }),
  demoSlide({
    id: 'activity-demo',
    block,
    title: 'Canlı: <Activity>',
    lead: 'Notlar sekmesine bir şey yazın, Profil’e geçip geri dönün. Önce soldaki, sonra sağdaki sürümde.',
    steps: 1,
    render: () => <ActivityDemo />,
    code: [
      {
        label: "{tab === 'notes' && <NotesPanel />}",
        tone: 'bad',
        code: `
{tab === 'profile' && <ProfilePanel />}
{tab === 'notes' && <NotesPanel />}

function NotesPanel() {
  const [draft, setDraft] = useState('');
  useEffect(() => {
    log('effect kuruldu');
    return () => log('effect temizlendi');
  }, []);
  return <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />;
}
`,
        annotations: [
          { line: 2, text: 'gizlenince kaldırılır', tone: 'bad' },
          { line: 5, text: 'draft kaybolur', tone: 'bad' },
        ],
      },
      {
        label: '<Activity mode={…}>',
        tone: 'good',
        code: `
<Activity mode={tab === 'profile' ? 'visible' : 'hidden'}>
  <ProfilePanel />
</Activity>
<Activity mode={tab === 'notes' ? 'visible' : 'hidden'}>
  <NotesPanel />
</Activity>
`,
        annotations: [
          { line: 4, text: 'gizlenince uyur: state kalır', tone: 'good' },
          { line: 5, text: 'effect yine temizlenir', tone: 'info' },
        ],
      },
    ],
  }),
  codeSlide({
    id: 'activity',
    block,
    title: '<Activity>: gizle ama unutma',
    lang: 'tsx',
    size: 'md',
    code: `
<Activity mode={tab === 'profile' ? 'visible' : 'hidden'}>
  <ProfilePanel member={member} />
</Activity>
<Activity mode={tab === 'notes' ? 'visible' : 'hidden'}>
  <NotesPanel memberId={member.id} />
</Activity>
`,
    focus: ['1', '4'],
    annotations: [
      { line: 1, text: 'hidden: ekrandan kalkar (display: none), state korunur', tone: 'good', from: 0, to: 0 },
      { line: 4, text: 'gizlenince effect’ler temizlenir, görününce yeniden kurulur', tone: 'info', from: 1 },
    ],
  }),
  exerciseSlide({
    id: 'ex-08',
    block,
    title: 'Alıştırma: React 19 ile daha az kod',
    minutes: 20,
    day: 'day-5',
    tasks: [
      {
        folder: '08-less-code',
        open: ['SearchField.tsx', 'WidthLabel.tsx'],
        todo: ['forwardRef’i kaldırın: ref bir prop.', 'Ref callback’i gözlemciyi temizleyerek dönsün.'],
      },
      {
        folder: '08-less-code',
        open: ['ProfileHead.tsx', 'ProfileTabs.tsx'],
        run: [],
        todo: ['Effect yerine <title> ve <meta>.', 'Sekmeler <Activity> ile: gizlenen sekmedeki not kaybolmasın.'],
      },
    ],
  }),
  roundSlide({
    id: 'react19-round',
    block,
    title: 'Eski kod, React 19 karşılığı',
    lead: 'Parmakla: 1, 2, 3 ya da 4.',
    choices: ['use()', 'ref prop', '<title>', '<Activity>'],
    items: [
      {
        label: 'document.title effect’te',
        prompt: <code>{'useEffect(() => { document.title = name; }, [name]);'}</code>,
        answer: 2,
        why: 'Başlık bileşenin içinde yazılır, React <head>’e taşır.',
      },
      {
        label: 'Sekme değişince taslak gidiyor',
        prompt: <code>{"{tab === 'draft' && <DraftEditor />}"}</code>,
        answer: 3,
        why: 'Koşullu render bileşeni kaldırır. Activity gizler, state kalır.',
      },
      {
        label: 'forwardRef',
        prompt: <code>{'const Input = forwardRef((props, ref) => …)'}</code>,
        answer: 1,
        why: 'ref props’tan alınır, sarmalayıcıya gerek yok.',
      },
      {
        label: 'Effect’te fetch ve isLoading',
        prompt: <code>{'useEffect(() => { fetchMember(id).then(setMember); }, [id]);'}</code>,
        answer: 0,
        why: 'Promise dışarıda oluşur, bileşen use() ile okur; bekleme Suspense’in, hata ErrorBoundary’nin.',
      },
    ],
  }),
];
