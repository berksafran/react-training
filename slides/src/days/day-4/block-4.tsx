import { codeSlide, exerciseSlide, listSlide, sectionSlide, statementSlide } from '../../components/layouts';
import type { Slide } from '../../deck/types';

const block = 'b4';

export const block4: Slide[] = [
  sectionSlide({
    id: 'b4-section',
    block,
    title: 'Blok 4',
    time: '15.15–17.00',
    heading: 'Uygulama: liste, detay ve adres çubuğu',
    points: ['Dünkü ekip dizini, Next.js’te', 'Detay rotası', 'Liste sunucuda', 'Filtreler adreste', 'Bekleme ve hata'],
  }),
  codeSlide({
    id: 'lab-start',
    block,
    title: 'Başlangıç: Next.js’te ama hâlâ bir SPA',
    lead: 'Dünkü ekip dizini Next.js’e kopyalandı. Liste sayfası olduğu gibi taşındı:',
    lang: 'tsx',
    size: 'sm',
    filename: '09-lab/app/members/page.tsx',
    code: `
'use client';

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('');

  useEffect(() => {
    fetch(\`\${API_URL}/api/members\`)
      .then((response) => response.json())
      .then(setMembers);
  }, []);
  // …
`,
    focus: ['1', '5-6', '8-12'],
    annotations: [
      { line: 1, text: 'bütün sayfa tarayıcıda', tone: 'bad', from: 0, to: 0 },
      { line: 5, text: 'filtreler state’te: bağlantı paylaşılamaz', tone: 'bad', from: 1, to: 1 },
      { line: 8, text: 'veri JavaScript’ten sonra: sayfa kaynağı boş', tone: 'bad', from: 2 },
    ],
  }),
  exerciseSlide({
    id: 'ex-lab',
    block,
    title: 'Uygulama: ekip dizini Next.js’te',
    minutes: 75,
    day: 'day-4',
    tasks: [
      {
        folder: '09-lab',
        open: ['app/members/[id]/page.tsx', 'app/members/MemberCard.tsx'],
        run: ['npm run day4 -- cp1', 'npm run day4:lab'],
        todo: ['1. Detay sayfası: bilgiler, projeler, favori butonu, “Ekibe dön”. Karttaki isim oraya bağlansın.'],
      },
      {
        folder: '09-lab',
        open: ['app/members/page.tsx'],
        run: ['npm run day4 -- cp2'],
        todo: ['2. Liste bir Server Component: veri servis katmanından, sunucuda.'],
      },
      {
        folder: '09-lab',
        open: ['app/members/page.tsx', 'app/members/Filters.tsx'],
        run: ['npm run day4 -- cp3'],
        todo: ['3. Arama ve departman adreste: sayfa okur, Filters yazar.'],
      },
      {
        folder: '09-lab',
        open: ['app/members/loading.tsx', 'app/members/error.tsx', 'app/members/[id]/not-found.tsx'],
        run: ['npm run day4 -- cp4'],
        todo: ['4. Bekleme, hata ve bulunamadı ekranları. Dosyaları siz oluşturuyorsunuz.'],
      },
    ],
    tip: (
      <>
        “Konuşun” soruları ve bonuslar README’de. Bekleme ve hata ekranı için lab’i <code>--delay=1500</code> ya da{' '}
        <code>--fail=500</code> ile başlatın.
      </>
    ),
  }),
  listSlide({
    id: 'recap',
    block,
    title: 'Bugün öğrendiklerimiz nerede karşımıza çıkacak?',
    items: [
      <span className="recap-row">
        <b>Suspense ve bekleme ekranları</b>
        <span>5. gün · use() ile Promise okumak</span>
      </span>,
      <span className="recap-row">
        <b>error.tsx ve tekrar dene</b>
        <span>5. gün · ErrorBoundary ile aynı fikir, tarayıcıda</span>
      </span>,
      <span className="recap-row">
        <b>Race condition</b>
        <span>5. gün · tıklama anında oluşan Promise</span>
      </span>,
      <span className="recap-row">
        <b>isLoading ve hata state’leri</b>
        <span>5. gün · Actions, useOptimistic, useActionState</span>
      </span>,
      <span className="recap-row">
        <b>Ne zaman yeniden render?</b>
        <span>5. gün · memoization, Profiler ile ölçerek</span>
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
        <a className="quiz-link" href="#/quiz/day-4/1/0">
          Quiz’i başlat →
        </a>
      </p>
    ),
  }),
];
