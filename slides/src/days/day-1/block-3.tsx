import { codeSlide, compareSlide, exerciseSlide, sectionSlide } from '../../components/layouts';
import type { Slide } from '../../deck/types';

const block = 'b3';

export const block3: Slide[] = [
  sectionSlide({
    id: 'b3-section',
    block,
    title: 'Blok 3',
    time: '13.30–15.00',
    heading: 'Strict TypeScript ve güvenli tip daraltma',
    points: [
      'Tip çıkarımı ve strict mod',
      'Literal, union ve intersection',
      'type mı interface mi: ekip standardı',
      'Generics, unknown ve tip daraltma',
      'never, discriminated union, Pick / Omit / Partial',
    ],
  }),
  codeSlide({
    id: 'inference',
    block,
    title: 'Tipleri çoğu zaman TypeScript çıkarır',
    lead: 'Her satıra tip yazmıyoruz. Parametrelere ve dışarıya açılan sınırlara yazıyoruz.',
    lang: 'ts',
    size: 'lg',
    code: `
const name = 'Ayşe';
let count = 0;
const member = { name: 'Ayşe', isActive: true };
const names = ['Ayşe', 'Mehmet'];
const lengths = names.map((n) => n.length);

function add(a: number, b: number) {
  return a + b;
}
`,
    focus: ['1', '2', '3', '4', '5', '7-9'],
    annotations: [
      { line: 1, text: "'Ayşe'", from: 0 },
      { line: 2, text: 'number', from: 1 },
      { line: 3, text: '{ name: string; isActive: boolean }', from: 2 },
      { line: 4, text: 'string[]', from: 3 },
      { line: 5, text: 'number[]: n zaten string', from: 4 },
      { line: 7, text: 'dönüş tipi: number', from: 5 },
    ],
    notes: 'const ile tanımlanan string’in tipi literal: "Ayşe". let ile tanımlanınca string olurdu, çünkü değişebilir. Editörde üzerine gelerek tipi görmeyi göster.',
  }),
  codeSlide({
    id: 'strict',
    block,
    title: 'strict mod: hataları derlerken yakalamak',
    lang: 'ts',
    size: 'lg',
    code: `
type Member = {
  name: string;
  address?: { city: string };
};

function getCity(member: Member) {
  return member.address.city;
}

function getCity(member: Member) {
  return member.address?.city ?? 'Bilinmiyor';
}
`,
    focus: ['1-4,6-8', '1-4,10-12'],
    annotations: [
      { line: 3, text: '? → olmayabilir', tone: 'info' },
      { line: 7, text: "'member.address' is possibly 'undefined'.", tone: 'bad', from: 0, to: 0 },
      { line: 11, text: 'string', tone: 'good', from: 1 },
    ],
    notes:
      'tsconfig’de "strict": true; strictNullChecks, noImplicitAny ve diğerlerini açar. Repoda ayrıca noUncheckedIndexedAccess açık: members[0] tipi Member | undefined olur.',
  }),
  codeSlide({
    id: 'literal-union',
    block,
    title: 'Literal ve union tipleri',
    lang: 'ts',
    size: 'lg',
    code: `
type Role = 'engineer' | 'designer' | 'manager' | 'product';
type SortDirection = 'asc' | 'desc';

function sortNames(names: string[], direction: SortDirection) {
  /* ... */
}

sortNames(['Ayşe', 'Mehmet'], 'asc');
sortNames(['Ayşe', 'Mehmet'], 'ascending');
`,
    focus: ['1-2', '4-6', '8-9'],
    annotations: [
      { line: 9, text: "'\"ascending\"' is not assignable to 'SortDirection'", tone: 'bad', from: 2 },
    ],
    notes: 'string yerine izinli değerlerin listesi. Editör otomatik tamamlama da veriyor. Yazım hatası çalışma zamanına kalmıyor.',
  }),
  codeSlide({
    id: 'intersection',
    block,
    title: 'Intersection: iki tipi birleştirmek',
    lang: 'ts',
    size: 'lg',
    code: `
type Member = { id: string; name: string };
type Timestamps = { createdAt: string; updatedAt: string };
type StoredMember = Member & Timestamps;

const member: Member = { id: 'm01', name: 'Ayşe' };
const saved: StoredMember = {
  ...member,
  createdAt: '2026-12-10T09:00:00Z',
  updatedAt: '2026-12-10T09:00:00Z',
};
`,
    focus: ['1-3', '5-10'],
    annotations: [{ line: 3, text: 'Member’ın tüm alanları + zaman damgaları', tone: 'info' }],
  }),
  compareSlide({
    id: 'type-vs-interface',
    block,
    title: 'type mı, interface mi?',
    left: {
      label: 'interface',
      tone: 'bad',
      lang: 'ts',
      code: `
interface Member {
  id: string;
  name: string;
}

interface Member {
  email: string;
}
`,
      annotations: [{ line: 6, text: 'sessizce birleşir', tone: 'bad' }],
    },
    right: {
      label: 'type',
      tone: 'good',
      lang: 'ts',
      code: `
type Member = {
  id: string;
  name: string;
};

type Role = 'admin' | 'user';
type WithEmail = Member & { email: string };
type Preview = Pick<Member, 'id' | 'name'>;
`,
      annotations: [{ line: 6, text: 'yalnızca type', tone: 'good' }],
    },
    footer: (
      <>
        <p>
          <strong>Ekip standardı: her yerde <code>type</code>.</strong> Tek bir yazım, union ve utility tiplerle aynı söz dizimi, sürpriz birleşme yok.
        </p>
        <aside className="slide-info-box">
          <strong>ESLint:</strong> <code>consistent-type-definitions</code>
        </aside>
      </>
    ),
    notes:
      'interface’in yanlış olduğunu söylemiyoruz: sınıflar ve kütüphane tiplerini genişletmek için anlamlı. Bizim kodumuzda tutarlılık için tek bir yazım seçtik.',
  }),
  codeSlide({
    id: 'generics-identity',
    block,
    title: 'Generics: tipi parametre olarak almak',
    lang: 'ts',
    size: 'md',
    code: `
function identity(value: any): any {
  return value;
}
const a = identity(42);

function identity<T>(value: T): T {
  return value;
}
const b = identity(42);
const c = identity('Ayşe');
`,
    focus: ['1-4', '6-8', '1,9-10'],
    annotations: [
      { line: 4, text: 'any: tip bilgisi kayboldu', tone: 'bad', from: 0, to: 0 },
      { line: 6, text: 'T, çağıran yerde belirlenir', tone: 'info', from: 1, to: 1 },
      { line: 9, text: 'number', tone: 'good', from: 2 },
      { line: 10, text: 'string', tone: 'good', from: 2 },
    ],
  }),
  codeSlide({
    id: 'generics',
    block,
    title: 'Dizi elemanının tipini korumak: first<T>',
    lang: 'ts',
    size: 'md',
    code: `
const members = [{ name: 'Ayşe' }, { name: 'Mehmet' }];

function first(items: any[]): any {
  return items[0];
}
const a = first(members);

function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}
const b = first(members);
const c = first([1, 2, 3]);
`,
    focus: ['1,3-6', '8-10', '1,11-12'],
    annotations: [
      { line: 6, text: 'any: tip bilgisi kayboldu', tone: 'bad', from: 0 },
      { line: 8, text: 'T, çağıran yerde belirlenir', tone: 'info', from: 1, to: 1 },
      { line: 11, text: '{ name: string } | undefined', tone: 'good', from: 2 },
      { line: 12, text: 'number | undefined', tone: 'good', from: 2 },
    ],
  }),
  codeSlide({
    id: 'api-response',
    block,
    title: 'Yeniden kullanılabilir sözleşme: ApiResponse<T>',
    lang: 'ts',
    size: 'md',
    code: `
type Member = { id: string; name: string };

type ApiResponse<T> = {
  data: T;
  fetchedAt: string;
};

async function getJson<T>(url: string): Promise<ApiResponse<T>> {
  /* ... */
}

const team = await getJson<Member[]>('/api/members');
team.data[0]?.name;
`,
    focus: ['3-6', '8-10', '1,12-13'],
    annotations: [{ line: 13, text: 'string | undefined', from: 2 }],
    notes:
      'Dikkat: getJson<Member[]> derleyiciye verdiğimiz bir söz. Sunucunun gerçekten Member[] döndürdüğünü kimse kontrol etmiyor. Bu bloğun sonunda tam bu konuya geleceğiz.',
  }),
  codeSlide({
    id: 'generics-constraint',
    block,
    title: 'Kısıt koymak: T extends',
    lang: 'ts',
    size: 'md',
    code: `
function findById<T>(items: readonly T[], id: string) {
  return items.find((item) => item.id === id);
}

function findById<T extends { id: string }>(items: readonly T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

findById([{ name: 'Ayşe' }], 'm01');
`,
    focus: ['1-3', '5-7', '9'],
    annotations: [
      { line: 2, text: "Property 'id' does not exist on type 'T'", tone: 'bad', from: 0, to: 0 },
      { line: 5, text: 'T en az id: string taşımalı', tone: 'info', from: 1, to: 1 },
      { line: 9, text: 'id alanı yok: derlenmez', tone: 'bad', from: 2 },
    ],
    notes: 'Kısıt iki şeyi birden sağlıyor: gövde içinde item.id güvenle okunuyor ve dönüş tipi { id: string } değil, kaydın kendi tipi kalıyor.',
  }),
  codeSlide({
    id: 'generics-keyof',
    block,
    title: 'Anahtarı da tiple: K extends keyof T',
    lang: 'ts',
    size: 'md',
    code: `
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const member = { id: 'm01', name: 'Ayşe', age: 31 };
getProperty(member, 'name');
getProperty(member, 'age');
getProperty(member, 'email');
`,
    focus: ['1-3', '5-7', '5,8'],
    annotations: [
      { line: 1, text: 'K, yalnızca T’nin anahtarlarından biri olabilir', tone: 'info', from: 0, to: 0 },
      { line: 6, text: 'string', tone: 'good', from: 1 },
      { line: 7, text: 'number', tone: 'good', from: 1 },
      { line: 8, text: "'email' nesnede yok: derlenmez", tone: 'bad', from: 2 },
    ],
  }),
  compareSlide({
    id: 'any-vs-unknown',
    block,
    title: 'any kontrolü kapatır, unknown kontrol ister',
    left: {
      label: 'any',
      tone: 'bad',
      lang: 'ts',
      size: 'md',
      code: `
const text = '{"name":"Ayşe"}';
const data: any = JSON.parse(text);
data.nmae.toUpperCase();
`,
      annotations: [{ line: 3, text: 'derlenir, çalışırken patlar', tone: 'bad' }],
    },
    right: {
      label: 'unknown',
      tone: 'good',
      lang: 'ts',
      size: 'md',
      code: `
const text = '{"name":"Ayşe"}';
const data: unknown = JSON.parse(text);
data.name;

// isMember’ı birazdan kendimiz yazacağız
if (isMember(data)) {
  data.name.toUpperCase();
}
`,
      annotations: [
        { line: 3, text: "'data' is of type 'unknown'.", tone: 'bad' },
        { line: 7, text: 'data: Member', tone: 'good' },
      ],
    },
    footer: <p>Dışarıdan gelen her şey (API yanıtı, JSON, localStorage, form) önce <code>unknown</code>’dır. Kontrol ettikçe daralır.</p>,
  }),
  codeSlide({
    id: 'narrowing',
    block,
    title: 'Type guard ile tip daraltmaya giriş',
    lead: 'Bir koşulu kontrol ettiğimizde TypeScript her dalda hangi tiplerin mümkün olduğunu belirler.',
    lang: 'ts',
    size: 'md',
    code: `
function formatValue(value: string | number) {
  if (typeof value === 'string') {
    return value.trim();
  }
  return value.toFixed(2);
}
`,
    focus: ['1-2', '2-4', '5'],
    annotations: [
      { line: 2, text: 'Değerin türü string mi?', tone: 'info', from: 0, to: 0 },
      { line: 3, text: 'value: string', from: 1, to: 1 },
      { line: 5, text: 'value: number', from: 2 },
    ],
    sideWidth: 'wide',
    side: () => (
      <div className="guard-operators">
        <div className="guard-card">
          <code className="guard-name">typeof</code>
          <p>Değerin türünü kontrol eder. Örneğin <code>string</code> veya <code>number</code>.</p>
          <pre className="guard-example">{"if (typeof value === 'string') return value.trim();"}</pre>
        </div>
        <div className="guard-card">
          <code className="guard-name">instanceof</code>
          <p>Değer bir <code>Date</code> örneğiyse tarih metnini döndürür.</p>
          <pre className="guard-example">{'if (value instanceof Date) return value.toISOString();'}</pre>
        </div>
        <div className="guard-card">
          <code className="guard-name">in</code>
          <p>Nesnede <code>name</code> alanı varsa o alanı döndürür.</p>
          <pre className="guard-example">{"if ('name' in entry) return entry.name;"}</pre>
        </div>
      </div>
    ),
    notes: 'Önce formatValue(" Ayşe ") ve formatValue(12) çağrılarını düşünelim. İlkinde trim çalışır. İkincisinde if koşulu false olur, string olasılığı elenir ve toFixed çalışır.',
  }),
  codeSlide({
    id: 'is-keyword',
    block,
    title: '“is” anahtar kelimesi: tip yüklemi',
    lead: 'Dönüş tipinde yazılan “value is Member”, fonksiyonun bir boolean döndürdüğünü ve bu sonucun tip hakkında bilgi taşıdığını söyler.',
    lang: 'ts',
    size: 'md',
    code: `
function isMember(value: unknown): value is Member {
  return /* bir kontrol */;
}
`,
    focus: ['1', '1-3'],
    annotations: [
      { line: 1, text: 'value is Member', tone: 'type', from: 0, to: 0 },
      { line: 2, text: 'true ya da false', tone: 'info', from: 1 },
    ],
    sideWidth: 'wide',
    side: () => (
      <div className="guard-operators">
        <div className="guard-card">
          <code className="guard-name">boolean</code>
          <p>Çalışma zamanında <code>is</code> yoktur. Fonksiyon yalnızca <code>true</code> veya <code>false</code> döndürür.</p>
        </div>
        <div className="guard-card">
          <code className="guard-name">is</code>
          <p>Derleme zamanında TypeScript’e söz verir: sonuç <code>true</code> ise parametre <code>Member</code>’dır.</p>
        </div>
        <div className="guard-card">
          <code className="guard-name">Neden?</code>
          <p>Kontrol fonksiyona taşındığında <code>typeof</code> ile yapılan daraltma kaybolur. <code>is</code> bu bilgiyi çağıran tarafa geri verir.</p>
        </div>
      </div>
    ),
    notes: 'Önce is’in çalışma zamanında hiçbir şey yapmadığını vurgula: fonksiyon sadece boolean döndürür. is, derleyiciye yazılmış bir sözdür. Neden gerekli: typeof kontrolünü bir fonksiyona taşıdığımızda TypeScript fonksiyonun içini çağıran taraf için takip etmez. Dönüş tipinin boolean olması yetmez, is ile bu bilgi dışarı taşınır. Sonraki slayt bunu örnekle gösterir.',
  }),
  codeSlide({
    id: 'is-in-example',
    block,
    title: 'isMember örneğinde “is” ne anlatıyor?',
    lead: 'Aynı satırda üç parça var: girdi, kanıt ve söz.',
    lang: 'ts',
    size: 'xs',
    code: `
function isMember(value: Member | string): value is Member {
  return typeof value !== 'string';
}
`,
    focus: ['1', '2', '1-3'],
    annotations: [
      { line: 2, text: 'string değilse geriye Member kalır', tone: 'info', from: 1, to: 1 },
      { line: 3, text: 'true → value: Member', tone: 'good', from: 2 },
    ],
    sideWidth: 'wide',
    side: (step) => (
      <div className="guard-operators">
        <div className="guard-card">
          <code className="guard-name">Girdi</code>
          <p>Parametre iki tipten biri olabilir: <code>Member</code> veya <code>string</code>.</p>
        </div>
        <div className={`guard-card${step < 1 ? ' is-hidden' : ''}`}>
          <code className="guard-name">Kanıt</code>
          <p>Gövde yalnızca <code>true</code> veya <code>false</code> üretir. Değer string değilse sonuç <code>true</code> olur.</p>
        </div>
        <div className={`guard-card${step < 2 ? ' is-hidden' : ''}`}>
          <code className="guard-name">Söz</code>
          <p><code>value is Member</code>: “sonuç <code>true</code> ise <code>value</code> bir <code>Member</code>’dır.” TypeScript bu sözü doğrulamaz, olduğu gibi kabul eder.</p>
        </div>
      </div>
    ),
    notes: 'İlk adım: value iki tipten biri. İkinci adım: gövde sıradan bir boolean üretir, typeof kontrolü string olasılığını eler. Üçüncü adım: is ile yazılan dönüş tipi bu kanıtı derleyiciye söz olarak bildirir. TypeScript gövdeyi söz ile karşılaştırmaz, bu yüzden gövdenin sözle tutarlı olması yazanın sorumluluğunda.',
  }),
  codeSlide({
    id: 'type-predicate',
    block,
    title: 'Type guard ile value tipini daraltmak',
    lead: 'isMember bir boolean döndürür. “value is Member”, TypeScript’e sonuç true ise verilen value’yu Member olarak kullanabileceğini söyler.',
    lang: 'ts',
    size: 'sm',
    code: `
function isMember(value: Member | string): value is Member {
  return typeof value !== 'string';
}

function displayName(value: Member | string) {
  if (isMember(value)) return value.name;
  return value.toUpperCase();
}

function alwaysTrue(value: unknown): value is Member {
  return true;
}

declare const list: (Member | undefined)[];
const present = list.filter((m) => m !== undefined);
`,
    focus: ['1-3', '5-8', '10-12', '14-15'],
    annotations: [
      { line: 6, text: 'true → value: Member', tone: 'good', from: 1, to: 1 },
      { line: 7, text: 'false → value: string', tone: 'type', from: 1, to: 1 },
      { line: 11, text: 'Derlenir, ama her değere true der', tone: 'bad', from: 2, to: 2 },
      { line: 15, text: 'TS 5.5+: Member[]', tone: 'good', from: 3 },
    ],
    notes:
      'İlk adım: Girdi zaten Member veya string. typeof kontrolü string olasılığını elediğinde Member kalır. İkinci adım: displayName’e bir Member ve ardından bir string vererek iki yolu anlat. TypeScript çağrının sonucuna göre argümanın tipini daraltır. Üçüncü adım: Girdisi 42 olan bir unknown değişkenini alwaysTrue ile kontrol edince sonuç true olur ve TypeScript if kolunda değişkeni Member kabul eder. Dışarıdan gelen unknown değerlerde gerekli alanları ve tiplerini kontrol etmek bu yüzden önemli. Son adım: TypeScript 5.5’ten beri filtredeki basit undefined kontrolünden tip koşulunu çıkarabilir.',
  }),
  codeSlide({
    id: 'type-guard',
    block,
    title: 'Type guard ile unknown veriyi doğrulamak',
    lang: 'ts',
    size: 'xs',
    code: `
type Member = { id: string; name: string };

function isMember(value: unknown): value is Member {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'name' in value &&
    typeof value.name === 'string'
  );
}

function getMemberName(raw: unknown): string {
  if (isMember(raw)) {
    return raw.name;
  } else {
    return 'Geçersiz üye kaydı';
  }
}

const raw: unknown = JSON.parse('{"id":"m01","name":"Ayşe"}');
const memberName = getMemberName(raw);
`,
    focus: ['1,3', '4-12', '14-20', '22-23'],
    annotations: [
      { line: 3, text: 'true dönerse value bir Member’dır', tone: 'info', from: 0, to: 0 },
      { line: 16, text: 'raw: Member', tone: 'good', from: 2, to: 2 },
      { line: 23, text: 'memberName: Ayşe', tone: 'good', from: 3 },
    ],
    notes: 'Type guard’ın doğruluğu size kalmış: value is Member diye söz verdiniz, kontrolleri eksik yazarsanız TS sizi uyarmaz. Bu yüzden testleri var.',
  }),
  codeSlide({
    id: 'never',
    block,
    title: 'never: unutulan durumu derleyiciye yakalatmak',
    lead: 'Role’e yeni bir değer eklendi, switch güncellenmedi.',
    lang: 'ts',
    size: 'md',
    code: `
type Role = 'engineer' | 'designer' | 'manager' | 'product';

function roleLabel(role: Role): string {
  switch (role) {
    case 'engineer': return 'Mühendis';
    case 'designer': return 'Tasarımcı';
    case 'manager':  return 'Yönetici';
    default:         return assertNever(role);
  }
}

function assertNever(value: never): never {
  throw new Error(\`Beklenmeyen değer: \${value}\`);
}
`,
    focus: ['1-10', '8', '12-14'],
    annotations: [
      { line: 1, text: "'product' yeni eklendi", tone: 'info', from: 1 },
      { line: 8, text: "Argument of type '\"product\"' is not assignable to parameter of type 'never'.", tone: 'bad', from: 1 },
    ],
    notes: 'Tüm durumlar ele alınınca default dalında role’ün tipi never olur. Biri eksikse kalan değer never’a atanamaz ve derleme kırılır. Çalışma zamanında da hata fırlatır.',
  }),
  codeSlide({
    id: 'discriminated-union',
    block,
    title: 'Discriminated union: istek durumu',
    lead: 'Ortak bir alan (status) hangi alanların var olduğunu belirler. "Yükleniyor ve hata" aynı anda olamaz.',
    lang: 'ts',
    size: 'sm',
    code: `
type Member = { id: string; name: string };

type RequestState =
  | { status: 'loading' }
  | { status: 'success'; data: Member[] }
  | { status: 'error'; message: string };

function describe(state: RequestState) {
  switch (state.status) {
    case 'loading': return 'Yükleniyor…';
    case 'success': return \`\${state.data.length} kişi\`;
    case 'error':   return \`Hata: \${state.message}\`;
  }
}
`,
    focus: ['1-6', '11', '12'],
    annotations: [
      { line: 11, text: 'burada yalnızca data var', tone: 'good', from: 1, to: 1 },
      { line: 12, text: 'burada yalnızca message var', tone: 'good', from: 2 },
    ],
    notes: 'isLoading, isError, data, error diye dört ayrı state yerine tek bir state. 4. günde servis katmanında aynı modeli kullanacağız.',
  }),
  codeSlide({
    id: 'utility-types',
    block,
    title: 'Pick, Omit, Partial: tek modelden türeyen tipler',
    lang: 'ts',
    size: 'md',
    code: `
type Member = {
  id: string;
  name: string;
  title: string;
  email: string;
};

type MemberPreview = Pick<Member, 'id' | 'name' | 'title'>;
type MemberDraft = Omit<Member, 'id'>;
type MemberPatch = Partial<Omit<Member, 'id'>>;

function applyPatch(member: Member, patch: MemberPatch): Member {
  return { ...member, ...patch };
}
`,
    focus: ['1-6', '8', '9', '10', '12-14'],
    annotations: [
      { line: 1, text: 'tek kaynak: model', tone: 'info', from: 0, to: 0 },
      { line: 8, text: 'liste kartı', tone: 'info', from: 1 },
      { line: 9, text: 'kayıt formu: id sunucudan gelir', tone: 'info', from: 2 },
      { line: 10, text: 'güncelleme: her alan opsiyonel', tone: 'info', from: 3 },
    ],
    notes: 'Member’a alan eklenince türeyen tipler kendiliğinden güncellenir. Elle kopyalanan tipler ise eskir.',
  }),
  compareSlide({
    id: 'runtime-validation',
    block,
    title: 'Tipler çalışma zamanında yoktur',
    left: {
      label: 'Söz vermek',
      tone: 'bad',
      lang: 'ts',
      size: 'sm',
      code: `
type Member = { id: string; name: string };

const res = await fetch('/api/raw/members');
const data = (await res.json()) as Member[];

data[5].name.trim();
`,
      annotations: [{ line: 6, text: 'TypeError: null', tone: 'bad' }],
    },
    right: {
      label: 'Doğrulamak',
      tone: 'good',
      lang: 'ts',
      size: 'sm',
      code: `
import { isMember } from './narrowing';

const res = await fetch('/api/raw/members');
const raw: unknown = await res.json();

const members = Array.isArray(raw)
  ? raw.filter(isMember)
  : [];
`,
      annotations: [{ line: 7, text: 'Member[]', tone: 'good' }],
    },
    footer: <p>TypeScript derlemeden sonra silinir. Dışarıdan gelen veriyi çalışma zamanında doğruluyoruz: type guard ile ya da Zod gibi bir şema ile (bonus alıştırma).</p>,
    notes: '/api/raw/members gerçekten bozuk kayıtlar döndürüyor: 6. kayıt null. Lab’da bu veriyle çalışacağız.',
  }),
  exerciseSlide({
    id: 'ex-07-09',
    block,
    title: 'Alıştırma: tipler, generics ve tip daraltma',
    minutes: 40,
    day: 'day-1',
    tasks: [
      {
        folder: '07-types',
        open: ['models.ts'],
        todo: [
          'Model tiplerindeki unknown yer tutucularını dolduralım.',
          'Pick, Omit, Partial, & ve ApiResponse<T> kullanalım.',
        ],
      },
      {
        folder: '08-generics',
        open: ['generics.ts'],
        todo: [
          'identity, first ve pair ile girdi ve dönüş tiplerini bağlayalım.',
          'ApiResponse<T>’yi tanımlayalım ve makeResponse ile veri tipini koruyalım.',
          'findById ve getProperty ile extends ve keyof kısıtlarını deneyelim.',
        ],
      },
      {
        folder: '09-narrowing',
        open: ['narrowing.ts'],
        todo: [
          'typeof, instanceof ve in ile tipleri daraltalım.',
          'isMember type guard’ını yazalım.',
          'RequestState durumlarını ele alalım ve never ile eksik durumları yakalayalım.',
        ],
      },
    ],
    tip: <>*.test-d.ts dosyaları tip testleridir: kodu çalıştırmaz, tsc ile derleyip tipleri karşılaştırır.</>,
    notes: '09’da roleLabel bitince shared/team.ts dosyasında Role’e yeni bir değer eklemelerini iste: derleyicinin hangi satırı gösterdiğini görsünler, sonra geri alsınlar.',
  }),
];
