import { codeSlide, exerciseSlide, listSlide, sectionSlide, statementSlide } from '../../components/layouts';
import type { Slide } from '../../deck/types';

const block = 'b4';

export const block4: Slide[] = [
  sectionSlide({
    id: 'b4-section',
    block,
    title: 'Blok 4',
    time: '15.15–17.00',
    heading: 'Uygulama: eski bir veri modülünü dönüştürme',
    points: [
      'var ve mutasyonla yazılmış modülü okumak',
      'Ham JSON’u type guard’larla doğrulamak',
      'Eksik departman, bilinmeyen rol, boş liste',
      'never ile eksiksiz durum kontrolü',
      'Standartları zorlayan ESLint kuralları',
    ],
  }),
  listSlide({
    id: 'lab-goal',
    block,
    title: 'Lab: eski modülü TypeScript’e taşımak',
    lead: (
      <>
        <code>legacy/team-legacy.js</code> yıllardır ekip dizinini kuruyor. Aynı işi <code>team.ts</code>’te strict, saf ve tipli olarak yeniden yazacağız. Beklenen her davranış <code>team.test.ts</code> dosyasında.
      </>
    ),
    reveal: true,
    items: [
      <>Girdi API’den gelen ham liste: on kaydın beşi geçersiz, üçü düzeltme istiyor. Hiçbirine güvenmeden, <code>unknown</code> olarak alıyoruz.</>,
      <><code>parseEntry</code>: her kaydı doğrulayıp ya temiz bir kayıt ya da <code>null</code> döndürmek.</>,
      <><code>roleLabel</code>: <code>never</code> ile eksiksiz bir switch. Yeni bir rol eklenince derleyici haber versin.</>,
      <><code>buildDirectory</code>: geçerli kayıtların Türkçe sıralı listesi ve kaç kaydın elendiği. Ham girdi hiç değişmiyor.</>,
      <>Kurallar: yalnızca <code>const</code>, saf fonksiyonlar, <code>interface</code> yerine <code>type</code>, <code>any</code> yok.</>,
    ],
    notes:
      'Akış: önce 15 dakika birlikte eski koda, ham veriye, hedef tiplere ve lint kurallarına bakıyoruz; sonra 75 dakika lab. Burada yalnızca ne yapılacağını göster, ayrıntılar sonraki slaytlarda.',
  }),
  codeSlide({
    id: 'legacy',
    block,
    title: 'Yıllardır çalışan modül',
    lang: 'js',
    size: 'xs',
    filename: '10-lab/legacy/team-legacy.js',
    code: `
export function buildDirectory(list) {
  var result = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    if (!item) continue;
    item.name = item.name.trim();
    if (!item.department) {
      item.department = 'Atanmamış';
    }
    item.roleLabel = ROLE_NAMES[item.role];
    result.push(item);
  }
  result.sort(function (a, b) {
    return a.name > b.name ? 1 : -1;
  });
  return result;
}
`,
    focus: ['all', '2-4', '6-9', '6', '10', '13-15'],
    annotations: [
      { line: 3, text: 'var', tone: 'bad', from: 1, to: 1 },
      { line: 7, text: 'gelen nesneyi değiştiriyor', tone: 'bad', from: 2, to: 2 },
      { line: 6, text: "name sayıysa: 'trim is not a function'", tone: 'bad', from: 3, to: 3 },
      { line: 10, text: "'intern' → roleLabel: undefined", tone: 'bad', from: 4, to: 4 },
      { line: 14, text: 'Türkçe sıralamayı bozar', tone: 'bad', from: 5 },
    ],
    notes:
      'Önce odaya sor: bu fonksiyonda kaç sorun görüyorsunuz? Sonra adım adım göster. "String kayıt" ("Cem Aslan") da ilginç: if (!item) geçer, item.name undefined olur, trim patlar.',
  }),
  listSlide({
    id: 'raw-data',
    block,
    title: 'Ham veri neler getiriyor?',
    lead: (
      <>
        <code>10-lab/team-raw.json</code>: 10 kayıt, yalnızca 5’i geçerli.
      </>
    ),
    reveal: true,
    items: [
      <>Fazladan boşluklu isim → <strong>kırpılır</strong></>,
      <>Departman yok ya da boş → <strong>“Atanmamış”</strong></>,
      <>Bilinmeyen rol (<code>'intern'</code>) → <strong>reddedilir</strong></>,
      <><code>null</code> ya da metin olan kayıt → <strong>reddedilir</strong></>,
      <>E-postası olmayan, ismi sayı olan kayıt → <strong>reddedilir</strong></>,
      <>Liste hiç gelmezse ya da boşsa → <strong>boş dizin</strong>, hata yok</>,
    ],
  }),
  codeSlide({
    id: 'lab-types',
    block,
    title: 'Hedef: tipli bir sonuç',
    lang: 'ts',
    size: 'xs',
    filename: '10-lab/team.ts',
    code: `
type DirectoryEntry = {
  id: string;
  name: string;
  email: string;
  role: Role;
  roleLabel: string;
  department: string;
};

function parseEntry(raw: unknown): DirectoryEntry | null

function buildDirectory(raw: unknown): {
  entries: DirectoryEntry[];
  rejectedCount: number;
}
`,
    focus: ['1-8', '10', '12-15'],
    annotations: [
      { line: 10, text: 'geçersizse null: neden değil, yalnızca sonuç', tone: 'info', from: 1, to: 1 },
      { line: 12, text: 'girdi unknown: hiçbir şeye güvenmiyoruz', tone: 'good', from: 2 },
    ],
    notes: 'Kötü kayıtları sessizce atmıyoruz, kaç tanesinin elendiğini sayıyoruz. Nedenleriyle raporlamak isteyen için iyi bir genişletme: Rejection tipi bir discriminated union olur. buildDirectory içinde filter((e) => e !== null) TS 5.5+ ile doğrudan DirectoryEntry[] döndürüyor: type predicate slaydına bağla.',
  }),
  codeSlide({
    id: 'eslint',
    block,
    title: 'Standartları insan değil linter hatırlatsın',
    lead: (
      <>
        Eski modülde deneyelim: <code>npm run day1:legacy-lint</code>
      </>
    ),
    lang: 'js',
    size: 'md',
    filename: 'eslint.config.js',
    code: `
rules: {
  'no-var': 'error',
  'prefer-const': 'error',
  '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
  '@typescript-eslint/no-explicit-any': 'error',
}
`,
    annotations: [
      { line: 2, text: 'var yok', tone: 'info' },
      { line: 3, text: 'yeniden atanmıyorsa const', tone: 'info' },
      { line: 4, text: 'interface değil type', tone: 'info' },
      { line: 5, text: 'any değil unknown', tone: 'info' },
    ],
    notes: 'Kurulumu ve editör entegrasyonunu 2. gün yapacağız. Bugün sadece kuralların ne yakaladığını görüyoruz. Lab bitince npm run day1:lint kendi kodlarında temiz çıkmalı.',
  }),
  exerciseSlide({
    id: 'ex-lab',
    block,
    title: 'Lab: team-legacy.js → team.ts',
    minutes: 75,
    day: 'day-1',
    tasks: [
      {
        folder: '10-lab',
        open: ['team.ts'],
        read: ['legacy/team-legacy.js'],
        todo: [
          'Eski modülü okuyup sorunlarını listeleyelim.',
          'team.ts’te roleLabel, parseEntry ve buildDirectory fonksiyonlarını saf ve tipli olarak yazalım.',
        ],
      },
      {
        folder: '11-bonus',
        open: ['groupBy.ts', 'debounce.ts', 'cloneMember.ts', 'departmentColors.ts', 'fetchWithTimeout.ts', 'parseMembers.ts'],
        todo: [
          'Ana görev bitince groupBy, debounce ve structuredClone alıştırmalarını yapalım.',
          'satisfies, AbortController ve Zod görevlerini deneyelim.',
        ],
      },
    ],
    tip: <>Eski kodun lint sonucunu görmek için <code>npm run day1:legacy-lint</code></>,
    notes:
      'İlk 10 dakikayı sadece legacy kodu okumaya ve testleri anlamaya ayırmalarını öner. 16.35’te bitmeyenler için çözümü birlikte gözden geçir, 16.45’te quiz.',
  }),
  codeSlide({
    id: 'bonus-groupby',
    block,
    title: 'Bonus: groupBy',
    lead: (
      <>
        Ekibi departmana göre gruplayan bir fonksiyon. Önce <code>reduce</code> ile kendimiz yazalım, sonra dilin hazır <code>Object.groupBy</code> fonksiyonuyla karşılaştıralım.
      </>
    ),
    lang: 'ts',
    size: 'md',
    filename: '11-bonus/groupBy.ts',
    code: `
const team = [
  { name: 'Ayşe', department: 'Frontend' },
  { name: 'Mehmet', department: 'Backend' },
  { name: 'Ece', department: 'Frontend' },
];

groupBy(team, (m) => m.department);
// {
//   Frontend: [Ayşe, Ece],
//   Backend:  [Mehmet],
// }
`,
    annotations: [{ line: 7, text: 'gruplama anahtarını üreten fonksiyon', tone: 'info' }],
    notes:
      'Zor kısım fonksiyonun gövdesi değil, imzası: hem eleman tipi hem anahtar tipi generic olmalı. İpucu gerekirse: K extends PropertyKey. Object.groupBy sonucu prototipsiz bir nesne döndürür; test bu yüzden sonucu yayarak karşılaştırıyor.',
  }),
  codeSlide({
    id: 'bonus-structured-clone',
    block,
    title: 'Bonus: structuredClone',
    lead: (
      <>
        Spread yalnızca ilk seviyeyi kopyalar. Her seviyeyi kopyalayan hazır bir fonksiyon var: <code>structuredClone</code>. <code>Date</code>, <code>Map</code> ve <code>Set</code>’i de kopyalar, fonksiyonları kopyalayamaz.
      </>
    ),
    lang: 'js',
    size: 'md',
    filename: '11-bonus/cloneMember.ts',
    code: `
const ayse = {
  name: 'Ayşe',
  address: { city: 'İstanbul' },
};

const copy = { ...ayse };
copy.address.city = 'Ankara';
console.log(ayse.address.city);
`,
    annotations: [{ line: 8, text: "'Ankara': adres nesnesi paylaşılıyor", tone: 'bad' }],
    notes:
      'Bunu sığ kopya demosunda gördüler, burada yalnızca hatırlatma. Alıştırmadaki cloneMember bilerek spread ile başlıyor, test kırmızı. Fonksiyon içeren bir nesnede structuredClone DataCloneError fırlatır: derin kopya her şeyi çözmez.',
  }),
  codeSlide({
    id: 'bonus-debounce',
    block,
    title: 'Bonus: debounce',
    lead: (
      <>
        Her tuşta bir istek gidiyor. Hedef: kullanıcı yazmayı bırakınca, son tuştan 300 ms sonra tek istek. Araçlar: <code>setTimeout</code>, <code>clearTimeout</code> ve closure.
      </>
    ),
    lang: 'js',
    size: 'md',
    filename: '11-bonus/debounce.ts',
    code: `
const input = document.querySelector('input');
const search = (text) => fetch(\`/api/members?q=\${text}\`);

input.addEventListener('input', (event) => {
  search(event.target.value);
});

// a    → istek
// ay   → istek
// ayş  → istek
// ayşe → istek
`,
    annotations: [{ line: 11, text: 'yalnızca bu istek gerekli', tone: 'good' }],
    notes:
      'Closure burada zamanlayıcının kimliğini çağrılar arasında saklamak için gerekiyor. 3. günde aynı fikri useDebounce hook’u olarak React’e taşıyacağız.',
  }),
  codeSlide({
    id: 'bonus-satisfies',
    block,
    title: 'Bonus: as const ve satisfies',
    lang: 'ts',
    size: 'xs',
    code: `
type Role = 'engineer' | 'designer';

const literal = { engineer: 'Mühendis' } as const;

const checked = {
  engineer: 'Mühendis',
  designer: 'Tasarımcı',
} satisfies Record<Role, string>;

const labels = {
  engineer: 'Mühendis',
  designer: 'Tasarımcı',
} as const satisfies Record<Role, string>;

type Label = typeof labels.engineer; // 'Mühendis'
console.log(typeof labels.engineer); // 'string'
`,
    focus: ['3', '1,5-8', '1,10-16'],
    sideWidth: 'wide',
    side: (step) => (
      <div className="guard-operators">
        <div className="guard-card">
          <code className="guard-name">as const</code>
          <p><code>literal.engineer</code> alanını <code>readonly</code> yapar ve <code>'Mühendis'</code> literal tipini korur. Bu örnekte tek rol yeterlidir.</p>
        </div>
        <div className={`guard-card${step < 1 ? ' is-hidden' : ''}`}>
          <code className="guard-name">satisfies</code>
          <p>Her <code>Role</code> için bir metin etiketi ister. <code>designer</code> eksikse hata verir. <code>checked.engineer</code> için çıkarılan tip <code>string</code> olur.</p>
        </div>
        <div className={`guard-card${step < 2 ? ' is-hidden' : ''}`}>
          <strong className="guard-name">Birlikte</strong>
          <p>Tüm roller denetlenir ve literal tipler korunur. <code>type</code> satırındaki <code>typeof</code> derleme sırasında tipi alır. Konsol satırındaki <code>typeof</code> çalışma zamanında <code>'string'</code> metnini döndürür.</p>
        </div>
      </div>
    ),
    notes: [
      'Önce `literal.engineer` üzerine gelin. Editör `readonly engineer: "Mühendis"` gösterir. `as const` yalnızca derleme sırasında etki eder.',
      'Sonra `checked` içinden `designer` alanını silin veya etiketini bir sayı yapın. TypeScript iki durumda da hata verir. `satisfies` ifadenin tipini `Record<Role, string>` olarak yeniden tanımlamadan uyumluluğunu denetler.',
      'Birlikte kullanımda `const example: Label = "Tasarımcı"` tip hatası verir. `as const` kaldırıldığında atama geçer. Konsol çıktısı iki durumda da `string` olur. Bonus alıştırmada aynı tekniği `departmentColors.ts` dosyasına uygulayın.',
    ].join('\n\n'),
  }),
  codeSlide({
    id: 'bonus-zod',
    block,
    title: 'Bonus: Zod ile doğrulama',
    lead: 'Lab’da her alanı elle kontrol ettik. Aynı işi bir şemayla tarif edelim: tip de şemadan çıkar.',
    lang: 'ts',
    size: 'sm',
    filename: '11-bonus/parseMembers.ts',
    code: `
import { z } from 'zod';

const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  isActive: z.boolean(),
});

type Project = z.infer<typeof projectSchema>;

const raw: unknown = JSON.parse('{"id":"p01","name":"Ekip Dizini"}');
const result = projectSchema.safeParse(raw);

if (result.success) {
  result.data.name;
}
`,
    focus: ['3-7', '9', '11-12', '14-16'],
    annotations: [
      { line: 9, text: 'tip şemadan türedi, ayrıca yazılmıyor', tone: 'info', from: 1, to: 1 },
      { line: 12, text: 'isActive yok → success: false, nedeniyle birlikte', tone: 'bad', from: 2, to: 2 },
      { line: 15, text: 'result.data: Project', tone: 'good', from: 3 },
    ],
    notes: 'safeParse hata fırlatmaz, sonuç nesnesi döndürür: 4. gündeki API hata yanıtlarına benzer bir model. Bonusta aynı yaklaşımla Member şeması yazılıyor.',
  }),
  codeSlide({
    id: 'bonus-abort',
    block,
    title: 'Bonus: AbortController',
    lead: 'Artık gerekmeyen ya da çok uzun süren bir isteği iptal etmek.',
    lang: 'js',
    size: 'md',
    filename: '11-bonus/fetchWithTimeout.ts',
    code: `
const controller = new AbortController();

fetch('/api/members?delay=5000', { signal: controller.signal })
  .catch((error) => console.log(error.name));

controller.abort();

// Zaman aşımı için hazır kısayol:
fetch('/api/members?delay=5000', { signal: AbortSignal.timeout(2000) });
`,
    focus: ['1-6', '8-9'],
    annotations: [
      { line: 6, text: "istek iptal edildi → 'AbortError'", tone: 'info', from: 0, to: 0 },
      { line: 9, text: "2 sn dolunca → 'TimeoutError'", tone: 'info', from: 1 },
    ],
    notes:
      'Bonusta fetchWithTimeout yazılıyor. 4. günde aynı araçla race condition’ı önleyeceğiz: kullanıcı yeni arama yaptığında eski isteği iptal etmek.',
  }),
  listSlide({
    id: 'recap',
    block,
    title: 'Bugün öğrendiklerimiz React’te nerede karşımıza çıkacak?',
    items: [
      <span className="recap-row"><b>Referans ve mutasyonsuz güncelleme</b><span>3. gün · state güncellemeleri</span></span>,
      <span className="recap-row"><b>Closure</b><span>3. gün · stale closure ve useEffect</span></span>,
      <span className="recap-row"><b>&& ve ?? </b><span>2. gün · koşullu gösterim</span></span>,
      <span className="recap-row"><b>async, fetch, HttpError</b><span>4. gün · servis katmanı</span></span>,
      <span className="recap-row"><b>Discriminated union</b><span>4. gün · istek durumları</span></span>,
      <span className="recap-row"><b>type, Pick, Omit</b><span>2. gün · props tipleri</span></span>,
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
        <a className="quiz-link" href="#/quiz/day-1/1/0">
          Quiz’i başlat →
        </a>
      </p>
    ),
    notes: 'Quiz ekranı: #/quiz/day-1. Aynı tuşlarla ilerler: → cevabı açar, bir daha → sonraki soru.',
  }),
];
