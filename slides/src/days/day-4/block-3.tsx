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
import { StreamingDemo } from '../../demos/StreamingDemo';

const block = 'b3';

export const block3: Slide[] = [
  sectionSlide({
    id: 'b3-section',
    block,
    title: 'Blok 3',
    time: '13.30–15.00',
    heading: 'Next.js’te veri: adres çubuğu ve bekleme durumları',
    points: [
      'Adres çubuğu da bir state',
      'searchParams ve router.replace',
      'loading.tsx ve Suspense',
      'error.tsx ve not-found.tsx',
      'Önbellek: verinin ömrü',
    ],
  }),
  choiceSlide({
    id: 'share-link',
    block,
    title: 'Bağlantıyı paylaşmak',
    heading: 'Ayşe filtreyi “Frontend” yapıp adresi Mehmet’e gönderiyor. Mehmet ne görür?',
    lang: 'tsx',
    size: 'sm',
    code: `
function MembersPage({ members }: Props) {
  const [department, setDepartment] = useState('');
  const visible = members.filter(
    (m) => !department || m.department === department,
  );
  // …
}
`,
    options: ['Frontend ekibini', 'Bütün ekibi', 'Boş bir sayfa', 'Bir hata'],
    answer: 1,
    explain: (
      <p>
        Filtre Ayşe’nin tarayıcısındaki state’teydi; adres hiç değişmedi. Mehmet’e giden adres düz <code>/members</code>
        . Sayfayı yenileyen Ayşe de filtresini kaybeder.
      </p>
    ),
  }),
  roundSlide({
    id: 'url-or-state',
    block,
    title: 'Adreste mi, state’te mi?',
    lead: 'Soru: bağlantıyı açan kişi bunu görmeli mi? Parmakla: 1 Adres, 2 State.',
    choices: ['Adres', 'State'],
    items: [
      {
        label: 'Arama metni',
        prompt: 'Ekip listesindeki arama metni.',
        answer: 0,
        why: '“Adında ay geçenler” listesi paylaşılabilmeli, yenileyince kalmalı.',
      },
      {
        label: 'Departman filtresi',
        prompt: 'Seçili departman.',
        answer: 0,
        why: 'Filtrelenmiş liste bir sayfa gibidir: adresi olmalı.',
      },
      {
        label: 'Açılır menü',
        prompt: 'Profil menüsünün açık ya da kapalı olması.',
        answer: 1,
        why: 'Bağlantıyı açan kişinin menüyü açık görmesi gerekmez. Geçici arayüz durumu.',
      },
      {
        label: 'Sıralama',
        prompt: 'Listenin isme ya da başlama tarihine göre sıralanması.',
        answer: 0,
        why: 'Aynı listeyi aynı sırayla paylaşmak isteriz.',
      },
      {
        label: 'Yarım not',
        prompt: 'Bir not kutusuna yazılmış ama kaydedilmemiş metin.',
        answer: 1,
        why: 'Taslak kişiye özel ve geçici. Adres çubuğunda görünmesini kimse istemez.',
      },
      {
        label: 'Sayfa numarası',
        prompt: 'Uzun bir listenin 3. sayfası.',
        answer: 0,
        why: '“3. sayfadaki şu kişi” diye paylaşılabilmeli; geri tuşu önceki sayfaya dönmeli.',
      },
    ],
  }),
  compareSlide({
    id: 'search-params',
    block,
    title: 'Okuyan sunucu, yazan tarayıcı',
    lead: 'Filtrelerin tek kaynağı adres. Sayfa onu okur, filtre bileşeni onu değiştirir.',
    left: {
      label: 'page.tsx: Server Component okur',
      tone: 'neutral',
      lang: 'tsx',
      size: 'xs',
      code: `
type Props = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

export default async function MembersPage({ searchParams }: Props) {
  const { q, department } = await searchParams;
  const members = await getMembers({
    q: first(q),
    department: first(department),
  });
  // …
}
`,
      annotations: [
        { line: 4, text: '?q=a&q=b: değer dizi de olabilir', tone: 'type' },
        { line: 13, text: 'adres değişince sunucuda yeniden çalışır', tone: 'good' },
      ],
    },
    right: {
      label: 'Filters.tsx: Client Component yazar',
      tone: 'neutral',
      lang: 'tsx',
      size: 'xs',
      code: `
'use client';

function update(name: 'q' | 'department', value: string) {
  const params = new URLSearchParams(searchParams);
  if (value) params.set(name, value);
  else params.delete(name);

  const query = params.toString();
  router.replace(query ? \`\${pathname}?\${query}\` : pathname);
}
`,
      annotations: [
        { line: 6, text: 'kopya: öbür filtre korunur', tone: 'good' },
        { line: 10, text: 'useRouter, usePathname, useSearchParams', tone: 'info' },
      ],
    },
  }),
  choiceSlide({
    id: 'push-replace',
    block,
    title: 'push mu, replace mi?',
    heading: '“ayşe” yazarken her harfte router.push kullansak geri tuşu ne yapar?',
    lang: 'ts',
    size: 'md',
    code: `
onChange={(event) => router.push(\`/members?q=\${event.target.value}\`)}
`,
    options: [
      'Bir önceki sayfaya döner',
      'Son harfi siler: her harf geçmişe ayrı bir kayıt',
      'Hiçbir şey yapmaz',
      'Sayfayı yeniler',
    ],
    answer: 1,
    explain: (
      <p>
        <code>push</code> geçmişe yeni bir kayıt ekler: “ayş”, “ay”, “a”… <code>replace</code> son kaydın yerine yazar,
        geri tuşu kullanıcının geldiği sayfaya döner. Ayrı bir sayfa gibi düşünülen geçişlerde (3. sayfaya geçmek) push
        doğru.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-07',
    block,
    title: 'Birlikte: filtre adreste',
    minutes: 15,
    day: 'day-4',
    mode: 'together',
    tasks: [
      {
        folder: '07-search-params',
        open: ['app/members/page.tsx', 'app/members/Filters.tsx'],
        todo: [
          'Sayfa listeyi searchParams’a göre süzsün: q ve department, Türkçe harflerle.',
          'Filters state yerine adresi yazsın: router.replace, öbür filtre korunarak.',
          'Alanların ilk değeri de adresten gelsin.',
        ],
      },
    ],
    tip: <>Testlerde yönlendirici sahte: router.replace’in hangi adresle çağrıldığına bakılıyor.</>,
  }),
  demoSlide({
    id: 'streaming-demo',
    block,
    title: 'Beklerken ne görünsün?',
    lead: 'Üye bilgisi 300 ms’de, projeleri 2 saniyede geliyor.',
    steps: 3,
    render: (step) => <StreamingDemo step={step} />,
  }),
  codeSlide({
    id: 'suspense',
    block,
    title: 'Suspense: yavaş parçayı ayırmak',
    lang: 'tsx',
    size: 'sm',
    filename: 'app/members/[id]/page.tsx',
    code: `
export default async function MemberPage({ params }: Props) {
  const { id } = await params;
  const member = await getMember(id);
  if (!member) notFound();

  return (
    <article>
      <h1>{member.name}</h1>
      <Suspense fallback={<ProjectsSkeleton />}>
        <Projects memberId={id} />
      </Suspense>
    </article>
  );
}
`,
    focus: ['3', '9-11', '10'],
    annotations: [
      { line: 3, text: 'hızlı veri: sayfa bunu bekler', tone: 'info', from: 0, to: 0 },
      { line: 9, text: 'hazır olana kadar iskelet', tone: 'good', from: 1, to: 1 },
      { line: 10, text: 'async bir Server Component: projeleri kendisi çeker', tone: 'info', from: 2 },
    ],
  }),
  listSlide({
    id: 'special-files',
    block,
    title: 'Next’in adından tanıdığı dosyalar',
    items: [
      <span className="recap-row">
        <b>
          <code>page.tsx</code>
        </b>
        <span>bu adresin sayfası</span>
      </span>,
      <span className="recap-row">
        <b>
          <code>layout.tsx</code>
        </b>
        <span>altındaki sayfaları sarar, geçişte kalır</span>
      </span>,
      <span className="recap-row">
        <b>
          <code>loading.tsx</code>
        </b>
        <span>veri beklenirken: sayfayı saran Suspense</span>
      </span>,
      <span className="recap-row">
        <b>
          <code>error.tsx</code>
        </b>
        <span>hata fırlatılınca: Client Component, “Tekrar dene”</span>
      </span>,
      <span className="recap-row">
        <b>
          <code>not-found.tsx</code>
        </b>
        <span>notFound() çağrılınca</span>
      </span>,
      <span className="recap-row">
        <b>
          <code>route.ts</code>
        </b>
        <span>sayfa değil, API</span>
      </span>,
    ],
  }),
  choiceSlide({
    id: 'error-message',
    block,
    title: 'error.tsx',
    heading: 'Hata ekranında error.message’ı göstermeli miyiz?',
    lang: 'tsx',
    size: 'sm',
    code: `
'use client';

export default function MembersError({ error, retry }: Props) {
  return (
    <section role="alert">
      <h1>Ekip yüklenemedi</h1>
      <p>{error instanceof Error ? error.message : ''}</p>
      <button onClick={() => retry()}>Tekrar dene</button>
    </section>
  );
}
`,
    options: [
      'Evet: kullanıcı ne olduğunu bilmeli',
      'Hayır: mesajda kullanıcıyı ilgilendirmeyen, hatta gizli ayrıntılar olabilir',
      'Yalnızca 500 hatalarında',
      'Yalnızca Türkçe ise',
    ],
    answer: 1,
    explain: (
      <p>
        “ECONNREFUSED 127.0.0.1:4000” kullanıcıya bir şey anlatmaz, saldırgana anlatır. Next de canlıda sunucu
        hatalarının mesajını gizler, yerine bir <code>digest</code> kimliği koyar: kayıtlarda o kimlikle aranır.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-08',
    block,
    title: 'Birlikte: bekleme, hata ve bulunamadı',
    minutes: 15,
    day: 'day-4',
    mode: 'together',
    tasks: [
      {
        folder: '08-loading-error',
        open: ['app/members/loading.tsx', 'app/members/error.tsx', 'app/members/[id]/not-found.tsx'],
        todo: [
          'loading: role="status", “Ekip yükleniyor…” ve ekran okuyucudan gizli 6 iskelet.',
          'error: Client Component, anlaşılır mesaj, “Tekrar dene” → retry().',
          'not-found: “Üye bulunamadı” ve “Ekibe dön”.',
        ],
      },
    ],
    tip: <>İskelet kutuları boş: aria-hidden ile ekran okuyucu onları okumaz, yalnızca “yükleniyor” der.</>,
  }),
  codeSlide({
    id: 'use-cache',
    block,
    title: 'Önbellek: verinin ömrünü kodda söylemek',
    lead: 'Next 16’da varsayılan: önbelleksiz veri her istekte taze. Önbellek açıkça istenir.',
    lang: 'ts',
    size: 'sm',
    code: `
// next.config.ts → cacheComponents: true
import { cacheLife } from 'next/cache';

export async function getDepartments() {
  'use cache';
  cacheLife('hours');
  return request<Department[]>('/api/departments');
}
`,
    focus: ['5', '6', '1'],
    annotations: [
      { line: 5, text: 'sonucu sakla: aynı girdiye aynı cevap', tone: 'info', from: 0, to: 0 },
      {
        line: 6,
        text: 'bir saat taze say, sonra arka planda yenile: ISR’ın bugünkü hali',
        tone: 'good',
        from: 1,
        to: 1,
      },
      { line: 1, text: 'Cache Components: Next 16’nın önbellek modeli', tone: 'type', from: 2 },
    ],
  }),
  choiceSlide({
    id: 'cache-predict',
    block,
    title: 'Önbellek',
    heading: 'getDepartments bir saatlik önbellekte. Yeni bir departman eklendi. Listede ne zaman görünür?',
    options: [
      'Hemen',
      'Bir saatlik süre dolunca: ilk istek yenilemeyi başlatır, sonrakiler yeni listeyi görür',
      'Uygulama yeniden derlenince',
      'Hiçbir zaman',
    ],
    answer: 1,
    explain: (
      <p>
        Süre dolana kadar herkes saklanan listeyi görür. Süre dolunca gelen ilk istek yine eskisini alır, arka planda
        yenisi hazırlanır. Hemen görünmesi gerekiyorsa kayıttan sonra önbellek elle geçersiz kılınır.
      </p>
    ),
  }),
];
