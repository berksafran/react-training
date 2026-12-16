import {
  codeSlide,
  compareSlide,
  demoSlide,
  exerciseSlide,
  listSlide,
  predictSlide,
  sectionSlide,
  statementSlide,
} from '../../components/layouts';
import type { Slide } from '../../deck/types';
import { KeyBugDemo } from '../../demos/KeyBugDemo';

const block = 'b2';

export const block2: Slide[] = [
  sectionSlide({
    id: 'b2-section',
    block,
    title: 'Blok 2',
    time: '10.45–12.30',
    heading: 'Bileşen tasarımı ve tipli props',
    points: [
      'Bileşeni nereden bölmeli?',
      'Props, children ve kompozisyon',
      'Event tipleri',
      'Koşullu gösterim ve 0 tuzağı',
      'Liste ve key',
      'useState ile ilk etkileşim',
    ],
  }),
  listSlide({
    id: 'splitting',
    block,
    title: 'Bileşeni nereden bölmeli?',
    reveal: true,
    items: [
      <>
        <b>Tek sorumluluk.</b> Ne yaptığını tek cümleyle, “ve” demeden anlatabiliyor musunuz?
      </>,
      <>
        <b>Yeniden kullanım.</b> Aynı parça iki yerde mi çıkıyor? Ama ikinci kez görmeden önce bölmüyoruz.
      </>,
      <>
        <b>State’i olabildiğince aşağıda tutuyoruz.</b> Favori bilgisi yalnızca kartı ilgilendiriyorsa kartta yaşasın.
      </>,
      <>
        <b>Okunurluk.</b> 200 satırlık bir bileşen bölünmek istiyordur.
      </>,
    ],
    aside: (
      <pre className="tree">{`TeamPage
├── Toolbar
│   ├── SearchField
│   └── DepartmentSelect
├── MemberList
│   └── MemberCard × n
│       └── FavoriteButton
└── EmptyState`}</pre>
    ),
    notes:
      'State aşağıda olunca, değiştiğinde yalnızca o küçük parça render olur: sabahki demoda yıldızın yalnızca kartı yanıp söndürmesi bundan. Aşırı bölmenin de bedeli var: her prop bir sözleşme, beş katman prop taşımak yarının konusu (prop drilling).',
  }),
  codeSlide({
    id: 'props',
    block,
    title: 'Tipli props',
    lead: (
      <>
        Props bir fonksiyonun parametresi gibi: tipini <code>type</code> ile yazıyoruz.
      </>
    ),
    lang: 'tsx',
    size: 'xs',
    filename: '03-member-card/MemberCard.tsx',
    code: `
export type MemberCardProps = {
  member: Member;
  onSelect: (id: string) => void;
  children?: ReactNode;
};

export function MemberCard({ member, onSelect, children }: MemberCardProps) {
  return (
    <article className="member-card">
      <h3>{member.name}</h3>
      <button type="button" onClick={() => onSelect(member.id)}>
        Profili aç
      </button>
      {children !== undefined && <footer>{children}</footer>}
    </article>
  );
}
`,
    focus: ['1-5', '7', '3,11', '4,14'],
    annotations: [
      { line: 2, text: 'dünkü Member tipi', tone: 'type', from: 0, to: 0 },
      { line: 7, text: 'props’u destructuring ile açıyoruz', tone: 'info', from: 1, to: 1 },
      { line: 11, text: 'çocuk yukarıya yalnızca fonksiyonla haber verir', tone: 'info', from: 2, to: 2 },
      { line: 4, text: '? → isteğe bağlı', tone: 'info', from: 3 },
    ],
    notes:
      'Dünkü Pick ve Omit burada işe yarar: MemberCard’a bütün Member yerine Pick<Member, "id" | "name" | "title"> vermek bileşenin neye ihtiyacı olduğunu belgeler. Callback adları on ile başlar: onSelect, onChange. Kart, tıklanınca ne olacağını bilmez: onu çağıranın işi.',
  }),
  codeSlide({
    id: 'children',
    block,
    title: 'children ve kompozisyon',
    lead: (
      <>
        <code>ReactNode</code>: React’in çizebildiği her şey. <code>ReactElement</code>: yalnızca bir JSX elemanı.
      </>
    ),
    lang: 'tsx',
    size: 'sm',
    filename: '03-member-card/Panel.tsx',
    code: `
type PanelProps = {
  title: string;
  icon: ReactElement;
  children: ReactNode;
};

<Panel title="Favoriler" icon={<StarIcon />}>
  <p>Henüz favori yok.</p>
</Panel>

<Panel title="Favoriler" icon="★">
  {favorites.length}
</Panel>
`,
    focus: ['1-5', '7-9', '11-13'],
    annotations: [
      { line: 4, text: 'metin, sayı, null, dizi, eleman…', tone: 'type', from: 0, to: 0 },
      { line: 8, text: 'açılış ve kapanış arası = children', tone: 'info', from: 1, to: 1 },
      { line: 11, text: 'derlenmez: string bir ReactElement değil', tone: 'bad', from: 2 },
      { line: 12, text: 'geçerli: sayı da bir ReactNode', tone: 'good', from: 2 },
    ],
    notes:
      'Kompozisyon: Panel çerçeveyi çizer, içeriği çağıran belirler. Bu yüzden Panel’in Favoriler’den haberi yok, her yerde kullanılabilir. children’ı ReactNode yazmak neredeyse her zaman doğru seçim; ReactElement, bir JSX elemanı şart olduğunda.',
  }),
  codeSlide({
    id: 'events',
    block,
    title: 'Event tipleri',
    lang: 'tsx',
    size: 'sm',
    filename: '03-member-card/QuickSearch.tsx',
    code: `
export function QuickSearch({ onSearch }: { onSearch: (text: string) => void }) {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get('query');
    onSearch(String(query ?? '').trim());
  };

  return (
    <form role="search" onSubmit={handleSubmit}>
      <input type="search" name="query" onChange={(event) => console.log(event.target.value)} />
      <button type="submit">Ara</button>
    </form>
  );
}
`,
    focus: ['2', '3', '10'],
    annotations: [
      { line: 2, text: 'React 19’da FormEvent yerine SubmitEvent', tone: 'type', from: 0, to: 0 },
      { line: 3, text: 'yoksa tarayıcı formu gönderip sayfayı yeniler', tone: 'bad', from: 1, to: 1 },
      { line: 10, text: 'satır içinde tip yazmaya gerek yok: çıkarılır', tone: 'good', from: 2 },
    ],
    notes:
      'Tipi bulmanın en kolay yolu: handler’ı önce satır içinde yazıp event’in üzerine fareyle gelmek, editör tipi gösterir. Sonra dışarı çıkarırken o tipi kullanın. ChangeEvent<HTMLInputElement>, MouseEvent<HTMLButtonElement> aynı kalıpta.',
  }),
  codeSlide({
    id: 'conditional',
    block,
    title: 'Koşullu gösterim',
    lang: 'tsx',
    size: 'sm',
    code: `
function MemberStatus({ member }: { member: Member }) {
  if (!member.isActive) {
    return <p className="muted">Bu kişi artık ekipte değil.</p>;
  }

  return (
    <div>
      {member.role === 'manager' ? <Badge>Yönetici</Badge> : <Badge>{member.title}</Badge>}
      {member.address && <p>{member.address.city}</p>}
      {member.skills.length === 0 ? null : <SkillList skills={member.skills} />}
    </div>
  );
}
`,
    focus: ['2-4', '8', '9', '10'],
    annotations: [
      { line: 2, text: 'erken return: bütün bileşen başka bir şey çizer', tone: 'info', from: 0, to: 0 },
      { line: 8, text: 'iki seçenek: ternary', tone: 'info', from: 1, to: 1 },
      { line: 9, text: 'var ya da yok: &&', tone: 'info', from: 2, to: 2 },
      { line: 10, text: 'null: hiçbir şey çizme', tone: 'info', from: 3 },
    ],
    notes:
      'React null, undefined, true ve false’u çizmez. Ama 0’ı ve boş metni çizer: bir sonraki slayt bunun üzerine.',
  }),
  predictSlide({
    id: 'zero-trap',
    block,
    title: 'Favorisi olmayan kullanıcı ne görür?',
    lang: 'tsx',
    size: 'md',
    outputLabel: 'Ekran',
    code: `
const favoriteIds: string[] = [];

return (
  <section>
    <p>20 kişi</p>
    {favoriteIds.length && <p>{favoriteIds.length} favori</p>}
  </section>
);
`,
    output: ['20 kişi', '0'],
    explain: (
      <>
        <p>
          <code>0 && …</code> sonucu <code>0</code>’dır, React de sayıları çizer.
        </p>
        <p>
          Koşulu boolean yapalım: <code>{'favoriteIds.length > 0 && …'}</code>
        </p>
      </>
    ),
    notes:
      'React Native’de bu hata uygulamayı çökertir: metin bir Text bileşeninin dışında kalıyor. Bazı ekipler && yerine her zaman ternary kullanmayı kural yapar. 04’ün ilk görevi bu hata.',
  }),
  codeSlide({
    id: 'request-view',
    block,
    title: 'Her durumun bir ekranı var',
    lead: 'Dünkü discriminated union, bugün bir bileşenin içinde.',
    lang: 'tsx',
    size: 'xs',
    filename: '04-conditional/RequestView.tsx',
    code: `
function RequestView({ state, onRetry }: { state: RequestState<Member[]>; onRetry: () => void }) {
  switch (state.status) {
    case 'idle':
      return null;
    case 'loading':
      return <p role="status">Yükleniyor…</p>;
    case 'error':
      return <ErrorBox message={state.message} onRetry={onRetry} />;
    case 'success':
      return state.data.length === 0 ? <p>Henüz ekip üyesi yok.</p> : <MemberList members={state.data} />;
    default: {
      const unhandled: never = state;
      return unhandled;
    }
  }
}
`,
    focus: ['2-6', '7-8', '9-10', '11-14'],
    annotations: [
      { line: 6, text: 'ekran okuyucu “Yükleniyor” der', tone: 'info', from: 0, to: 0 },
      { line: 8, text: 'state.message yalnızca burada var', tone: 'type', from: 1, to: 1 },
      { line: 10, text: 'başarılı ama boş: ayrı bir durum', tone: 'info', from: 2, to: 2 },
      { line: 12, text: 'yeni bir durum eklenirse derleme hatası', tone: 'good', from: 3 },
    ],
    notes:
      'Boş liste en sık unutulan ekran. Tasarımcıdan dört durumun da tasarımını isteyin: yükleniyor, hata, boş, dolu. role="status" ve role="alert" testlerin de bu ekranları bulma yolu.',
  }),
  codeSlide({
    id: 'keys',
    block,
    title: 'Liste ve key',
    lang: 'tsx',
    size: 'md',
    code: `
<ul>
  {members.map((member) => (
    <MemberCard key={member.id} member={member} />
  ))}
</ul>
`,
    side: () => (
      <ul className="side-list">
        <li>
          <code>key</code>, React’e “bu satır hangi kişiye ait?” sorusunun cevabını verir.
        </li>
        <li>Kardeşler arasında benzersiz ve kalıcı olmalı: verinin kendi id’si.</li>
        <li>
          <code>Math.random()</code> her render’da değişir: React her seferinde satırı silip yeniden kurar.
        </li>
        <li>
          Dizideki sıra (<code>index</code>) yalnızca liste hiç değişmiyorsa güvenli.
        </li>
      </ul>
    ),
    sideWidth: 'wide',
    notes:
      'key prop olarak bileşene geçmez: MemberCard içinde props.key undefined. Eksik key’de React konsola uyarı basar; index key’de basmaz, bu yüzden daha sinsidir. Sonraki slaytta canlı.',
  }),
  demoSlide({
    id: 'key-bug',
    block,
    title: 'Sıra numarası key olunca',
    lead: 'Notlar input’ların içinde, React’in değil DOM’un elinde. Sırayı ters çevirelim.',
    steps: 1,
    render: () => <KeyBugDemo />,
    notes:
      'Önce sor: “ters çevirince notlar ne olur?” Solda isimler yer değiştirir ama notlar yerinde kalır: React, 0 numaralı satırı aynı satır sanıyor, yalnızca adını güncelliyor. Sağda satırlar notlarıyla birlikte taşınır. Sonra “İlk kişiyi kaldır”: solda React sonuncu satırı siliyor. Kırmızı satırlar notun yanlış kişide kaldığını gösterir. 05 bu hatanın alıştırması.',
  }),
  compareSlide({
    id: 'first-state',
    block,
    title: 'İlk etkileşim: useState',
    left: {
      label: 'Düz değişken',
      tone: 'bad',
      lang: 'tsx',
      size: 'xs',
      code: `
function FavoriteButton() {
  let isFavorite = false;

  const toggle = () => {
    isFavorite = !isFavorite;
  };

  return (
    <button aria-pressed={isFavorite} onClick={toggle}>
      {isFavorite ? '★' : '☆'}
    </button>
  );
}
`,
      annotations: [
        { line: 2, text: 'her render’da yine false', tone: 'bad' },
        { line: 5, text: 'React’in haberi olmaz', tone: 'bad' },
      ],
    },
    right: {
      label: 'useState',
      tone: 'good',
      lang: 'tsx',
      size: 'xs',
      code: `
function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggle = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <button aria-pressed={isFavorite} onClick={toggle}>
      {isFavorite ? '★' : '☆'}
    </button>
  );
}
`,
      annotations: [{ line: 5, text: '“yeniden çiz”', tone: 'good' }],
    },
    revealRight: true,
    footer: (
      <p>
        State, render’lar arasında hatırlanan değerdir. Onu değiştirmenin tek yolu setter: setter çağrılınca React bileşeni yeniden render eder.
      </p>
    ),
    notes:
      'Lint bu hatayı yakalıyor: react-hooks/immutability “Cannot reassign variable after render completes”. 06’da önce lint’i çalıştırmalarını iste. Önceki değere bağlı güncellemeyi (setIsFavorite(value => !value)) ve neden daha güvenli olduğunu yarın konuşacağız.',
  }),
  statementSlide({
    id: 'state-home',
    block,
    title: 'State nerede yaşar?',
    statement: (
      <>
        State’i, ona ihtiyaç duyan <em>en alttaki</em> bileşene koyuyoruz.
      </>
    ),
    sub: 'Favori yalnızca kartı ilgilendiriyorsa kartta yaşar. Üst bileşen de favori sayısını göstermek isterse state bir kat yukarı taşınır. Lab’de tam olarak bunu yapacaksınız.',
    notes:
      'Sabahki demoya bağla: favori kartın içindeydi, yıldız yalnızca kartı render etti. App favori sayısını gösterseydi favoriler App’e taşınır ve her yıldız bütün listeyi render ederdi. İkisi de doğru olabilir: ihtiyaç belirler.',
  }),
  exerciseSlide({
    id: 'ex-03-06',
    block,
    title: 'Alıştırma: props, koşullar, key ve state',
    minutes: 45,
    day: 'day-2',
    tasks: [
      {
        folder: '03-member-card',
        open: ['MemberCard.tsx', 'Panel.tsx', 'QuickSearch.tsx'],
        todo: [
          'Bileşenlerin props’larını tipleyelim.',
          'Panel’de children’ı, QuickSearch’te form gönderimini ekleyelim.',
        ],
      },
      {
        folder: '04-conditional',
        open: ['TeamSummary.tsx', 'RequestView.tsx'],
        todo: [
          'Özetin ekrana tek başına 0 basmasını düzeltelim.',
          'İstek görünümünün dört durumunu yazalım.',
        ],
      },
      {
        folder: '05-keys',
        open: ['NotesList.tsx'],
        todo: [
          'Sıralamadan sonra notun neden başka bir üyeye geçtiğini bulup düzeltelim.',
        ],
      },
      {
        folder: '06-state',
        open: ['FavoriteButton.tsx', 'MemberDetails.tsx', 'StarToggle.tsx', 'FavoriteList.tsx'],
        run: ['npm run day2 -- 06', 'npm run day2:lint'],
        todo: [
          'Lint çıktısını inceleyelim.',
          'Favori yıldızını ve detay panelini tıklamayla güncelleyelim.',
          'Bonus: StarToggle’dan FavoriteList’e callback ile haber verelim, state ebeveyne çıksın.',
        ],
      },
    ],
    notes:
      '12.15’te 05’i birlikte konuş: index key’in neden sorun olduğunu bir katılımcıya anlattır. 12.30’da öğle arası.',
  }),
];
