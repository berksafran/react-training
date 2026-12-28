import {
  codeSlide,
  exerciseSlide,
  listSlide,
  roundSlide,
  sectionSlide,
  statementSlide,
} from '../../components/layouts';
import type { Slide } from '../../deck/types';

const block = 'b4';

export const block4: Slide[] = [
  sectionSlide({
    id: 'b4-section',
    block,
    title: 'Blok 4',
    time: '15.15–17.00',
    heading: 'Uygulama, test kültürü ve kapanış',
    points: ['Yavaş ekip dizini', 'Dört şikâyet, dört kontrol noktası', 'İlk testiniz', 'Quiz', 'Haftanın özeti'],
  }),
  listSlide({
    id: 'lab-complaints',
    block,
    title: 'Ekip dizini: kullanıcılardan gelen şikâyetler',
    lead: 'Üçüncü günün ekip dizini büyüdü: kartlar pahalı, favoriler ve ayrıntılar sunucudan geliyor.',
    reveal: true,
    items: [
      <span>
        <b>“Bir kişiyi seçince bütün sayfa takılıyor.”</b> Profiler: yirmi kartın hepsi yeniden çiziliyor.
      </span>,
      <span>
        <b>“Arama kutusuna yazarken harfler geç çıkıyor.”</b> Her harf, yirmi pahalı kartı bekliyor.
      </span>,
      <span>
        <b>“Yıldıza basınca bir saniye bir şey olmuyor, bazen hiç dolmuyor.”</b> Sunucu bekleniyor, hata yutuluyor.
      </span>,
      <span>
        <b>“Hızlıca iki kişiye tıklayınca yanlış kişi kalıyor.”</b> Effect’te fetch, sırasız gelen cevaplar.
      </span>,
    ],
  }),
  exerciseSlide({
    id: 'ex-lab',
    block,
    title: 'Uygulama: yavaş ekip dizinini hızlandırmak',
    minutes: 55,
    day: 'day-5',
    tasks: [
      {
        folder: '09-lab',
        open: ['MemberCard.tsx', 'TeamDirectory.tsx'],
        run: ['npm run day5 -- cp1', 'npm run day5:lab'],
        todo: ['1. Seçim ve arama yalnızca gereken kartları çizsin: memo ve sabit bir onSelect.'],
      },
      {
        folder: '09-lab',
        open: ['TeamDirectory.tsx'],
        run: ['npm run day5 -- cp2'],
        todo: ['2. Input hemen, liste arkadan: useDeferredValue ve soluk görünüm.'],
      },
      {
        folder: '09-lab',
        open: ['FavoritesContext.tsx'],
        run: ['npm run day5 -- cp3'],
        todo: ['3. Yıldız anında dolsun, hata olunca geri dönsün ve uyarı çıksın: useOptimistic.'],
      },
      {
        folder: '09-lab',
        open: ['MemberDetail.tsx', 'TeamDirectory.tsx'],
        run: ['npm run day5 -- cp4'],
        todo: ['4. Ayrıntı paneli use() ile: Promise tıklama anında, bekleme ve hata sınırlarda.'],
      },
    ],
    tip: (
      <>“Konuşun” soruları ve bonuslar README’de. Her kontrol noktasından sonra Profiler’da aynı kaydı tekrar alın.</>
    ),
  }),
  statementSlide({
    id: 'tests-intro',
    block,
    title: 'Test kültürü',
    statement: 'Bütün hafta testleri yeşile çevirdiniz. Şimdi bir tanesini siz yazın.',
    sub: 'Test, bileşenin ne yaptığını kullanıcının gözünden anlatan koddur: “şunu yazınca şunu görürüm”.',
  }),
  codeSlide({
    id: 'test-anatomy',
    block,
    title: 'Bir testin üç adımı',
    lang: 'tsx',
    size: 'md',
    code: `
it('isim yazınca listeyi süzer', async () => {
  render(<TeamFilter members={team} />);

  await userEvent.type(screen.getByLabelText('İsimle ara'), 'ilker');

  expect(screen.getAllByRole('listitem')).toHaveLength(1);
  expect(screen.getByText('İlker Öztürk')).toBeInTheDocument();
});
`,
    focus: ['1', '2', '4', '6-7'],
    annotations: [
      { line: 1, text: 'adı davranışı anlatır: rapor bu cümleyi gösterir', tone: 'info', from: 0, to: 0 },
      { line: 2, text: '1. ekrana koy', tone: 'info', from: 1, to: 1 },
      { line: 4, text: '2. kullanıcı gibi davran: yaz, tıkla', tone: 'info', from: 2, to: 2 },
      { line: 6, text: '3. ekranda görmeyi beklediğini sor', tone: 'good', from: 3 },
    ],
  }),
  roundSlide({
    id: 'which-query',
    block,
    title: 'Hangi sorguyla bulursun?',
    lead: 'Kullanıcının gördüğünden başla. Parmakla: 1, 2, 3 ya da 4.',
    choices: ['getByRole', 'getByLabelText', 'getByText', 'queryBy…'],
    items: [
      {
        label: '“Aramayı temizle” düğmesi',
        prompt: 'Boş durumda çıkan “Aramayı temizle” düğmesi.',
        answer: 0,
        why: "getByRole('button', { name: 'Aramayı temizle' }): hem bulur hem gerçekten bir düğme olduğunu doğrular.",
      },
      {
        label: 'Arama kutusu',
        prompt: '“İsimle ara” etiketli input.',
        answer: 1,
        why: 'Etiketiyle bulmak, etiketin input’a gerçekten bağlı olduğunu da test eder. getByRole("searchbox") da olur.',
      },
      {
        label: 'Boş durum mesajı',
        prompt: '“Aramanızla eşleşen kimse yok.” paragrafı.',
        answer: 2,
        why: 'Rolü olmayan düz metin: getByText.',
      },
      {
        label: 'Kaybolması gereken liste',
        prompt: 'Kimse eşleşmeyince listenin ekranda olmadığını doğrulamak.',
        answer: 3,
        why: "getBy bulamayınca hata fırlatır. queryByRole('list') null döner: expect(…).not.toBeInTheDocument().",
      },
    ],
  }),
  exerciseSlide({
    id: 'ex-10',
    block,
    title: 'Alıştırma: ilk testiniz',
    minutes: 15,
    day: 'day-5',
    tasks: [
      {
        folder: '10-first-test',
        open: ['TeamFilter.test.tsx'],
        read: ['TeamFilter.tsx'],
        todo: [
          'it.todo satırlarını sırayla gerçek testlere çevirin.',
          'Her testi bir kez kırmızı görün: bileşende bir şeyi bozun, test yakalıyor mu?',
        ],
      },
    ],
    tip: <>Bileşen çalışıyor, onu değiştirmeyin. Yazdığınız test yeşilse doğru şeyi test ettiğinden emin olun.</>,
  }),
  exerciseSlide({
    id: 'ex-11-bonus',
    block,
    title: 'Bonus, birlikte: re-render avı',
    minutes: 45,
    day: 'day-5',
    mode: 'together',
    tasks: [
      {
        folder: '11-bonus-rerender',
        open: ['MemberList.tsx', 'TeamBoard.tsx', 'NoteBox.tsx', 'MemberRow.tsx'],
        run: ['npm run day5 -- 11', 'npm run day5:bonus'],
        todo: [
          '1. adım: Görünüm değişince işaretli kişi kayboluyor. Satırlara doğru key.',
          '2. adım: Departman değişince liste iki kez çiziliyor. Effect yerine render’da hesapla.',
          '3. adım: Nota yazınca bütün pano çiziliyor. State’i kullanan bileşene taşı.',
          '4. adım: Satır memo’lu ama yine render oluyor. Nesne yerine boolean geç.',
        ],
      },
    ],
    tip: <>Her bileşen kaçıncı kez render olduğunu ekranda yazıyor. Önce sorunu tarayıcıda görelim, sonra düzeltelim.</>,
  }),
  listSlide({
    id: 'week',
    block,
    title: 'Bu hafta',
    items: [
      <span className="recap-row">
        <b>1. gün · Modern JavaScript ve strict TypeScript</b>
        <span>tipler, değişmezlik, async</span>
      </span>,
      <span className="recap-row">
        <b>2. gün · React’in çalışma modeli</b>
        <span>bileşenler, props, Motif UI</span>
      </span>,
      <span className="recap-row">
        <b>3. gün · Hooks, state ve effect’ler</b>
        <span>Context, reducer, özel hook’lar</span>
      </span>,
      <span className="recap-row">
        <b>4. gün · Next.js ve App Router</b>
        <span>sunucu ve tarayıcı, adres, bekleme</span>
      </span>,
      <span className="recap-row">
        <b>5. gün · Performans ve React 19</b>
        <span>önce ölç, Actions, use()</span>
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
        <a className="quiz-link" href="#/quiz/day-5/1/0">
          Quiz’i başlat →
        </a>
      </p>
    ),
  }),
  listSlide({
    id: 'next',
    block,
    title: 'Buradan sonra',
    reveal: true,
    items: [
      <span>
        <b>react.dev/learn:</b> “Thinking in React” ve “You Might Not Need an Effect”. İkisini de bir kez daha okuyun.
      </span>,
      <span>
        <b>nextjs.org/learn:</b> App Router kursu, veritabanı ve formlarla birlikte.
      </span>,
      <span>
        <b>Formlar:</b> React Hook Form ve React 19’un form Action’ları (<code>{'<form action>'}</code>,{' '}
        <code>useFormStatus</code>).
      </span>,
      <span>
        <b>Testing Library:</b> “Which query should I use?” sayfası.
      </span>,
      <span>
        <b>Repo sizde:</b> her alıştırmanın çözümü <code>solution/</code> klasöründe. Ekip dizinine kendi özelliğinizi
        ekleyin.
      </span>,
    ],
  }),
  statementSlide({
    id: 'thanks',
    block,
    title: 'Teşekkürler',
    statement: 'Teşekkürler.',
    sub: 'Beş gün, bir ekip dizini: düz JavaScript’ten React 19’a.',
  }),
];
