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
import { BoundaryDemo } from '../../demos/BoundaryDemo';
import { RaceDemo } from '../../demos/RaceDemo';

const block = 'b2';

export const block2: Slide[] = [
  sectionSlide({
    id: 'b2-section',
    block,
    title: 'Blok 2',
    time: '10.45–12.30',
    heading: 'Server/Client sınırı ve servis katmanı',
    points: [
      'Server ve Client Component',
      'Sınırı nereye çizmeli?',
      'Servis katmanı',
      'Race condition ve AbortController',
      'Route Handler: sunucuda doğrulama',
    ],
  }),
  compareSlide({
    id: 'server-client',
    block,
    title: 'Server Component ve Client Component',
    lead: 'App Router’da her bileşen varsayılan olarak sunucuda çalışır. Tarayıcıya ihtiyacı olan, bunu ilk satırda söyler.',
    left: {
      label: 'Server Component: varsayılan',
      tone: 'neutral',
      lang: 'tsx',
      size: 'sm',
      code: `
export default async function MembersPage() {
  // veriyi doğrudan okur, sırları görebilir
  const members = await getMembers();
  return <MemberList members={members} />;
}
`,
      annotations: [{ line: 1, text: 'async olabilir', tone: 'good' }],
    },
    right: {
      label: 'Client Component: isteğe bağlı',
      tone: 'neutral',
      lang: 'tsx',
      size: 'sm',
      code: `
'use client';

export function FavoriteButton({ id }: Props) {
  // state, effect, olaylar, tarayıcı API’leri
  const { isFavorite, toggle } = useFavorites();
  return <button onClick={() => toggle(id)}>★</button>;
}
`,
      annotations: [{ line: 1, text: 'buradan aşağısı tarayıcıya da gider', tone: 'type' }],
    },
  }),
  demoSlide({
    id: 'boundary-demo',
    block,
    title: 'Sınırı nereye çizmeli?',
    lead: 'Bir bileşene tıklayın: ona “use client” eklenir, içe aktardığı her şey de onunla tarayıcıya geçer.',
    steps: 1,
    render: () => <BoundaryDemo />,
  }),
  roundSlide({
    id: 'server-or-client',
    block,
    title: 'Server mı, Client mı?',
    lead: 'Parmakla: 1 Server, 2 Client.',
    choices: ['Server', 'Client'],
    items: [
      {
        label: 'Listeyi çeken sayfa',
        prompt: 'Ekip listesini API’den çekip kartları dizen sayfa.',
        answer: 0,
        why: 'Veri sunucuda çekilir, HTML dolu gelir. Etkileşim yok.',
      },
      {
        label: 'Favori yıldızı',
        prompt: 'Tıklanınca dolup boşalan favori yıldızı.',
        answer: 1,
        why: 'onClick ve state: tarayıcıda çalışmak zorunda.',
      },
      {
        label: 'Arama kutusu',
        prompt: 'Yazdıkça adresi güncelleyen arama kutusu.',
        answer: 1,
        why: 'onChange ve router: tarayıcıda.',
      },
      {
        label: 'Projeler bölümü',
        prompt: 'Detay sayfasında üyenin projelerini listeleyen bölüm.',
        answer: 0,
        why: 'Yalnızca veri gösteriyor. Sunucuda kalır, kodu tarayıcıya gitmez.',
      },
      {
        label: 'Rapor bileşeni',
        prompt: 'Veritabanı şifresiyle bağlanıp aylık rapor üreten bileşen.',
        answer: 0,
        why: 'Sır sunucudan çıkmamalı. Client Component’e konsa şifre tarayıcıya giden koda girer.',
      },
      {
        label: 'Başlıktaki favori sayısı',
        prompt: 'Başlıkta favori sayısını gösteren rozet. Favoriler bir Context’te.',
        answer: 1,
        why: 'Context tarayıcıdaki state’i taşır: onu okuyan bileşen Client Component olmalı.',
      },
      {
        label: 'Altbilgi',
        prompt: 'Sayfanın altındaki sabit telif ve iletişim metni.',
        answer: 0,
        why: 'Değişmeyen metin: tarayıcıya kod göndermeye gerek yok.',
      },
    ],
  }),
  codeSlide({
    id: 'children-boundary',
    block,
    title: 'Client içinde Server: children ile',
    lead: 'Provider bir Client Component. İçindeki sayfalar yine sunucuda kalabilir.',
    lang: 'tsx',
    size: 'sm',
    filename: '09-lab/app/layout.tsx',
    code: `
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <FavoritesProvider>
          <header>
            <Link href="/members">Ekip Dizini</Link>
            <FavoriteCount />
          </header>
          <main>{children}</main>
        </FavoritesProvider>
      </body>
    </html>
  );
}
`,
    focus: ['5,11', '8', '10'],
    annotations: [
      { line: 5, text: "'use client': state ve Context tarayıcıda", tone: 'type', from: 0, to: 0 },
      { line: 8, text: 'Context’i okuyan küçük bir Client Component', tone: 'info', from: 1, to: 1 },
      { line: 10, text: 'sayfalar Server Component: Provider onları yalnızca sarar', tone: 'good', from: 2 },
    ],
  }),
  choiceSlide({
    id: 'serializable',
    block,
    title: 'Sınırdan ne geçer?',
    heading: 'Bu kod neden hata verir?',
    lang: 'tsx',
    size: 'sm',
    code: `
// Server Component
export default async function MemberPage({ params }: Props) {
  const member = await getMember((await params).id);
  return <FavoriteButton onToggle={() => console.log(member.id)} />;
}
`,
    options: [
      'FavoriteButton bir Client Component değil',
      'Fonksiyon sunucudan tarayıcıya gönderilemez',
      'member tanımsız olabilir',
      'Hata vermez',
    ],
    answer: 1,
    explain: (
      <p>
        Sunucudan tarayıcıya giden props serileştirilir: metin, sayı, dizi, düz nesne ve JSX geçer; fonksiyon geçmez.
        Butona <code>memberId</code> verin, tıklama mantığı butonun içinde olsun.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-03',
    block,
    title: 'Birlikte: sınırı doğru çizmek',
    minutes: 10,
    day: 'day-4',
    mode: 'together',
    tasks: [
      {
        folder: '03-server-client',
        open: ['MemberProfile.tsx', 'FavoriteButton.tsx'],
        todo: [
          'Favori butonunu, state’iyle birlikte FavoriteButton.tsx’e taşıyın.',
          'Profil sayfasından use client’ı kaldırın, üyeyi await getMember ile okuyun.',
        ],
      },
    ],
    tip: <>Testin ilk iki maddesi dosyanın ilk satırına bakıyor: use client var mı?</>,
  }),
  codeSlide({
    id: 'services',
    block,
    title: 'Servis katmanı',
    lang: 'ts',
    size: 'xs',
    filename: '04-services/members.ts',
    code: `
const baseUrl = () => process.env.API_URL ?? 'http://127.0.0.1:4000';

async function request<T>(path: string): Promise<T> {
  const response = await fetch(\`\${baseUrl()}\${path}\`);
  if (!response.ok) {
    const body: ApiErrorBody = await response.json();
    throw new ApiError(response.status, body.error);
  }
  return response.json();
}

export async function getMember(id: string): Promise<Member | null> {
  return request<Member>(\`/api/members/\${id}\`).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  });
}
`,
    focus: ['1', '3-10', '5-8', '12-17', '14'],
    annotations: [
      { line: 1, text: 'NEXT_PUBLIC_ değil: yalnızca sunucuda', tone: 'info', from: 0, to: 0 },
      { line: 3, text: 'generic: 1. günün ApiResponse<T>’si', tone: 'type', from: 1, to: 1 },
      { line: 5, text: 'fetch 404 ve 500’de fırlatmaz: durumu biz kontrol ederiz', tone: 'bad', from: 2, to: 2 },
      { line: 12, text: 'sayfanın gördüğü tek şey: Member ya da null', tone: 'good', from: 3, to: 3 },
      { line: 14, text: '404 bir arıza değil, “böyle biri yok”', tone: 'good', from: 4 },
    ],
  }),
  statementSlide({
    id: 'no-global-store',
    block,
    title: 'Sunucu verisi nereye?',
    statement: <>Sunucudan gelen veri global store’a girmez.</>,
    sub: 'Liste sunucuda çekilir ve sayfaya props ile gelir. Redux, Zustand ve Context tarayıcının kendi state’i içindir: favoriler, açık panel, tema.',
  }),
  exerciseSlide({
    id: 'ex-04',
    block,
    title: 'Birlikte: tipli servis katmanı',
    minutes: 15,
    day: 'day-4',
    mode: 'together',
    tasks: [
      {
        folder: '04-services',
        open: ['members.ts'],
        todo: [
          'getMembers departmana göre süzsün: URLSearchParams ile, Türkçe harfler kodlanarak.',
          'Başarısız yanıtta API’nin mesajıyla bir ApiError.',
          'getMember: 404’te null, diğer hatalarda ApiError.',
        ],
      },
    ],
    tip: <>Testler mock API’nin kendine ait bir kopyasıyla konuşuyor; ayrıca npm run api gerekmiyor.</>,
  }),
  demoSlide({
    id: 'race-demo',
    block,
    title: 'Race condition: son gelen kazanır',
    lead: 'Her harf bir istek. Ağ, cevapları gönderildikleri sırayla getirmek zorunda değil.',
    steps: 1,
    render: () => <RaceDemo />,
  }),
  codeSlide({
    id: 'abort',
    block,
    title: 'AbortController: eski isteği kes',
    lang: 'ts',
    size: 'sm',
    filename: '05-race/useMemberSearch.ts',
    code: `
useEffect(() => {
  const controller = new AbortController();

  searchMembers(query, controller.signal)
    .then((found) => setMembers(found))
    .catch((error: unknown) => {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setError(error instanceof Error ? error.message : 'Arama yapılamadı');
    });

  return () => controller.abort();
}, [query]);
`,
    focus: ['2', '4', '11', '7'],
    annotations: [
      { line: 2, text: 'her effect’in kendi kumandası', tone: 'info', from: 0, to: 0 },
      { line: 4, text: 'signal fetch’e kadar iner', tone: 'info', from: 1, to: 1 },
      { line: 11, text: 'sorgu değişince ya da bileşen kalkınca: kes', tone: 'good', from: 2, to: 2 },
      { line: 7, text: 'kesilen istek AbortError ile biter: hata değil', tone: 'type', from: 3 },
    ],
  }),
  exerciseSlide({
    id: 'ex-05',
    block,
    title: 'Birlikte: race condition’sız arama',
    minutes: 10,
    day: 'day-4',
    mode: 'together',
    tasks: [
      {
        folder: '05-race',
        open: ['useMemberSearch.ts'],
        read: ['search.ts', 'MemberSearch.tsx'],
        todo: [
          'Her effect bir AbortController oluşturup signal’ı searchMembers’a versin.',
          'Cleanup’ta isteği iptal edin.',
          'AbortError ekrana hata olarak yansımasın.',
        ],
      },
    ],
    tip: <>Testteki sahte ağda hangi cevabın önce geleceğine test karar veriyor: “ay”ın cevabı, “a”nınkinden önce.</>,
  }),
  codeSlide({
    id: 'route-handler',
    block,
    title: 'Route Handler: uygulamanın içindeki API',
    lang: 'ts',
    size: 'xs',
    filename: '06-route-handler/app/api/search/route.ts',
    code: `
export type SearchErrorBody = {
  error: { field: 'q' | 'department'; message: string };
};

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = params.get('q')?.trim().toLocaleLowerCase('tr') ?? '';
  const department = params.get('department');

  if (params.has('q') && query.length < 2) return badRequest('q', 'Aramak için en az 2 harf yazın.');
  if (department !== null && !isDepartment(department)) {
    return badRequest('department', \`Bilinmeyen departman: \${department}\`);
  }

  return Response.json(team.filter(…));
}
`,
    focus: ['5', '1-3', '10-13', '15'],
    annotations: [
      { line: 5, text: 'dosya adı route.ts, fonksiyon adı HTTP metodu', tone: 'info', from: 0, to: 0 },
      { line: 2, text: 'hangi alan, neden: tipli hata gövdesi', tone: 'type', from: 1, to: 1 },
      { line: 11, text: '1. günün type guard’ı: as yerine kontrol', tone: 'good', from: 2, to: 2 },
      { line: 15, text: 'web standardı Response: Next’e özgü değil', tone: 'info', from: 3 },
    ],
  }),
  choiceSlide({
    id: 'trust',
    block,
    title: 'Sunucuda doğrulama',
    heading: 'Seçim kutusunda yalnızca 5 departman var. Sunucu yine de doğrulamalı mı?',
    options: [
      'Hayır: kutu zaten başka değer seçtirmiyor',
      'Evet: adres çubuğuna, curl’e, başka bir istemciye herkes her şeyi yazabilir',
      'Yalnızca canlı ortamda',
      'Gerek yok: TypeScript tipi Department',
    ],
    answer: 1,
    explain: (
      <p>
        Tarayıcıdaki kontrol kullanıcıya kolaylıktır, güvenlik değildir. TypeScript tipleri de çalışma zamanında yoktur:
        1. günde ham JSON’u doğrularken gördük.
      </p>
    ),
  }),
  exerciseSlide({
    id: 'ex-06',
    block,
    title: 'Birlikte: doğrulayan bir Route Handler',
    minutes: 10,
    day: 'day-4',
    mode: 'together',
    tasks: [
      {
        folder: '06-route-handler',
        open: ['app/api/search/route.ts'],
        todo: [
          'Tek harflik arama: 400 ve alanıyla birlikte mesaj.',
          'Bilinmeyen departman: 400. as yerine bir type guard.',
          'Hata gövdesinin tipi: SearchErrorBody.',
        ],
      },
    ],
    tip: <>Route Handler düz bir fonksiyon: testler Next’i çalıştırmadan bir Request verip Response’u okuyor.</>,
  }),
];
