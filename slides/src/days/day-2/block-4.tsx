import { codeSlide, exerciseSlide, listSlide, sectionSlide, statementSlide } from '../../components/layouts';
import type { Slide } from '../../deck/types';

const block = 'b4';

export const block4: Slide[] = [
  sectionSlide({
    id: 'b4-section',
    block,
    title: 'Blok 4',
    time: '15.15–17.00',
    heading: 'Uygulama: ekip üyesi listesi',
    points: [
      'Profil kartları ve departman etiketleri',
      'Arama, departman filtresi ve boş liste',
      'Seçim ve klavyeyle gezinme',
      'Favoriler ve favori sayısı',
      'SCSS Modules, MotifUI Chip ve @layer',
    ],
  }),
  listSlide({
    id: 'lab-goal',
    block,
    title: 'Lab: ekip dizini',
    lead: (
      <>
        <code>npm run day2:lab</code> ile tarayıcıda açalım. İstenen her davranış <code>TeamDirectory.test.tsx</code> dosyasında.
      </>
    ),
    reveal: true,
    items: [
      <>Her kişi için bir kart: baş harfler, ad, unvan ve MotifUI ile departman etiketi.</>,
      <>İsme göre arama (Türkçe harflerle) ve departman filtresi. Kimse kalmazsa boş durum ve “Filtreleri temizle”.</>,
      <>Kişinin adına tıklayınca, ya da Enter’a basınca, sağ panelde ayrıntılar.</>,
      <>Favoriler ve başlıkta favori sayısı. Hiç favori yokken sayı görünmesin.</>,
      <>Konsolda tek bir key uyarısı bile olmasın.</>,
    ],
    notes:
      'Önce testi okumalarını iste: hangi rolleri ve adları aradığı, bileşen yapısını da büyük ölçüde belirliyor. Düzen stilleri (TeamDirectory.module.scss) hazır, kartın stili onlara ait.',
  }),
  codeSlide({
    id: 'lab-state',
    block,
    title: 'Hangi state nerede yaşar?',
    lead: 'Önce bu soruyu cevaplayalım, sonra bileşenleri yazalım.',
    lang: 'tsx',
    size: 'sm',
    filename: '10-lab/TeamDirectory.tsx',
    code: `
export function TeamDirectory({ members }: { members: Member[] }) {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState<Department | 'Tümü'>('Tümü');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  // …
}
`,
    focus: ['2-3', '4', '5'],
    annotations: [
      { line: 2, text: 'filtreler: liste ve boş durum okur', tone: 'info', from: 0, to: 0 },
      { line: 4, text: 'kart seçer, panel gösterir', tone: 'info', from: 1, to: 1 },
      { line: 5, text: 'kartta değil burada: başlık sayıyı gösteriyor', tone: 'good', from: 2 },
    ],
    notes:
      'Favori sabah kartın içindeydi, lab’de yukarı çıkıyor: başlığın favori sayısını bilmesi gerekiyor, filtre değişince kart ekrandan kalkıp geri gelse de favori kaybolmamalı. Kart bu kez yalnızca isFavorite ve onToggleFavorite props’u alıyor. Seçili kişi için selectedId tutmak, Member nesnesinin kendisini tutmaktan daha güvenli: kaynak veri değişirse eski kopya ekranda kalmaz.',
  }),
  codeSlide({
    id: 'lab-derived',
    block,
    title: 'Hesaplanabilen şey state olmaz',
    lang: 'tsx',
    size: 'sm',
    code: `
const needle = query.trim().toLocaleLowerCase('tr');

const visible = members.filter(
  (member) =>
    (department === 'Tümü' || member.department === department) &&
    member.name.toLocaleLowerCase('tr').includes(needle),
);

const selected = members.find((member) => member.id === selectedId);
`,
    focus: ['1-7', '9'],
    annotations: [
      { line: 3, text: 'her render’da yeniden hesaplanır: ayrı state değil', tone: 'good', from: 0, to: 0 },
      { line: 9, text: 'id’den bulunur', tone: 'good', from: 1 },
    ],
    notes:
      'Filtrelenmiş listeyi ayrı bir state’te tutup useEffect ile senkronlamak en sık görülen hatalardan: iki kaynak birbirinden kopar. Yarın “You Might Not Need an Effect” başlığında ayrıntılı. 20 kişilik bir listeyi her render’da süzmek mikrosaniyeler sürer.',
  }),
  exerciseSlide({
    id: 'ex-lab',
    block,
    title: 'Lab: ekip dizini',
    minutes: 75,
    day: 'day-2',
    tasks: [
      {
        folder: '10-lab',
        open: ['TeamDirectory.tsx', 'MemberCard.tsx', 'MemberCard.module.scss', 'EmptyState.tsx', 'MemberDetail.tsx'],
        run: ['npm run day2 -- 10', 'npm run day2:lab'],
        todo: [
          'TeamDirectory.tsx’ten başlayıp filtreleri ve üye kartlarını bağlayalım.',
          'Favorileri, boş durumu ve seçili üyenin detay panelini ekleyelim.',
          'Ayrıntılı görev listesini day-2/README.md’den takip edelim.',
        ],
      },
      {
        folder: '11-bonus',
        open: ['SkeletonList.tsx', 'InitialsAvatar.tsx', 'ThemeSwitch.tsx'],
        todo: [
          'Yükleme için iskelet liste ekleyelim.',
          'Departman renginde avatar ve papyrus tema seçeneği ekleyelim.',
        ],
      },
    ],
    tip: <>Testler ve lab ayrı terminallerde. Lab: <code>localhost:5173</code></>,
    notes:
      'İlk 10 dakika: testi okuyup state’leri kâğıda yazmaları. 16.35’te bitmeyenler için çözümü birlikte gözden geçir (10-lab/solution, gün sonunda main’e gelecek). 16.45’te quiz.',
  }),
  codeSlide({
    id: 'bonus-skeleton',
    block,
    title: 'Bonus: iskelet liste',
    lead: 'Veri gelene kadar gerçek kartların boyutunda gri şekiller: içerik gelince sayfa zıplamaz.',
    lang: 'tsx',
    size: 'sm',
    filename: '11-bonus/SkeletonList.tsx',
    code: `
export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <ul aria-busy="true" aria-label="Ekip yükleniyor">
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className={styles.card}>
          <span className={styles.avatar} />
          <span className={styles.line} />
        </li>
      ))}
    </ul>
  );
}

// MotifUI ile: <Skeleton animation="wave" />
`,
    focus: ['3', '5', '14'],
    annotations: [
      { line: 3, text: 'ekran okuyucuya “yükleniyor”', tone: 'info', from: 0, to: 0 },
      { line: 5, text: 'index key burada sorun değil: liste hiç değişmiyor', tone: 'good', from: 1, to: 1 },
      { line: 14, text: 'şekil ve animasyon hazır', tone: 'info', from: 2 },
    ],
    notes:
      'Animasyon için prefers-reduced-motion’a saygı: hareketten rahatsız olan kullanıcılar işletim sisteminde bunu kapatabiliyor. Önce kendi bileşenini, sonra MotifUI’ninkini yazıp karşılaştırsınlar: ne kadar kod kazandılar, neyi kontrol edemez oldular?',
  }),
  codeSlide({
    id: 'bonus-avatar',
    block,
    title: 'Bonus: rengini departmandan alan avatar',
    lang: 'tsx',
    size: 'sm',
    filename: '11-bonus/InitialsAvatar.tsx',
    code: `
const DEPARTMENT_COLORS = {
  Frontend: 'var(--theme-color-semantic-primary-primary-500)',
  Backend: 'var(--theme-color-semantic-secondary-secondary-500)',
  Mobil: 'var(--theme-color-semantic-info-info-500)',
  Tasarım: 'var(--theme-color-semantic-accent-accent-500)',
  Ürün: 'var(--theme-color-semantic-success-success-500)',
} as const satisfies Record<Department, \`var(--theme-\${string})\`>;

<span role="img" aria-label={name} style={{ backgroundColor: DEPARTMENT_COLORS[department] }}>
  {initials(name)}
</span>
`,
    focus: ['1-7', '7', '9-11'],
    annotations: [
      { line: 2, text: 'renk kodu değil, token', tone: 'good', from: 0, to: 0 },
      { line: 7, text: 'template literal tipi: yalnızca tema token’ları', tone: 'type', from: 1, to: 1 },
      { line: 9, text: 'ekran okuyucu baş harfleri değil adı okur', tone: 'info', from: 2 },
    ],
    notes:
      'Template literal tipi dünkü konuların bir adım ötesi: değerin bir kalıba uymasını şart koşuyor. "#ff0000" yazan derleme hatası alır. Papyrus bonusuyla birlikte denediklerinde avatar renkleri de değişecek.',
  }),
  codeSlide({
    id: 'bonus-theme',
    block,
    title: 'Bonus: papyrus teması',
    lang: 'tsx',
    size: 'sm',
    filename: '11-bonus/ThemeSwitch.tsx',
    code: `
import papyrusTheme from '@motif-ui/react/themes/papyrus.css?url';

export function ThemeSwitch() {
  const [theme, setTheme] = useState<'default' | 'papyrus'>('default');

  return (
    <div role="group" aria-label="Tema">
      {theme === 'papyrus' && <link rel="stylesheet" href={papyrusTheme} />}
      <button aria-pressed={theme === 'default'} onClick={() => setTheme('default')}>Varsayılan</button>
      <button aria-pressed={theme === 'papyrus'} onClick={() => setTheme('papyrus')}>Papyrus</button>
    </div>
  );
}
`,
    focus: ['1', '8'],
    annotations: [
      { line: 1, text: '?url: dosyanın içeriği değil, adresi', tone: 'info', from: 0, to: 0 },
      { line: 8, text: 'aynı token’ları yeniden tanımlar, sonra geldiği için kazanır', tone: 'info', from: 1 },
    ],
    notes:
      'Soru: kendi SCSS kartınızın rengi de değişti mi? Renkleri token’dan aldıysanız evet, sabit renk yazdıysanız hayır. Bu bonusun asıl dersi bu.',
  }),
  listSlide({
    id: 'recap',
    block,
    title: 'Bugün öğrendiklerimiz nerede karşımıza çıkacak?',
    items: [
      <span className="recap-row">
        <b>Render tetikleyicileri</b>
        <span>3. gün · Context’in sınırları · 5. gün · Profiler</span>
      </span>,
      <span className="recap-row">
        <b>State’in yeri</b>
        <span>3. gün · state’i yukarı taşımak, prop drilling</span>
      </span>,
      <span className="recap-row">
        <b>useState</b>
        <span>3. gün · önceki değere bağlı güncelleme</span>
      </span>,
      <span className="recap-row">
        <b>ref ve useId</b>
        <span>4. gün · erişilebilir form alanları</span>
      </span>,
      <span className="recap-row">
        <b>MotifUI, token ve @layer</b>
        <span>5. gün · final workshop</span>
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
        <a className="quiz-link" href="#/quiz/day-2/1/0">
          Quiz’i başlat →
        </a>
      </p>
    ),
    notes: 'Quiz ekranı: #/quiz/day-2. Aynı tuşlarla ilerler: → cevabı açar, bir daha → sonraki soru.',
  }),
];
