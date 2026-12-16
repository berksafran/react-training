type Person = { name: string; title: string; city: string; department: string; active?: boolean };

type Scenario = {
  query: string;
  department: string;
  sort: 'A → Z' | 'Z → A';
  onlyActive: boolean;
  /** What the participant should see change compared to the previous step. */
  change: string;
  people: Person[];
};

const BURAK = { name: 'Burak Polat', title: 'Backend Takım Lideri', city: 'İstanbul', department: 'Backend' };
const DENIZ = { name: 'Deniz Aksoy', title: 'Backend Geliştirici', city: 'İzmir', department: 'Backend' };
const MEHMET = { name: 'Mehmet Demir', title: 'Backend Geliştirici', city: 'Ankara', department: 'Backend' };
const OGUZ = { name: 'Oğuz Kılıç', title: 'Backend Geliştirici', city: 'Trabzon', department: 'Backend', active: false };
const SULE = { name: 'Şule Aydın', title: 'Backend Geliştirici', city: 'Ankara', department: 'Backend', active: false };
const ILKER = { name: 'İlker Öztürk', title: 'Frontend Takım Lideri', city: 'İstanbul', department: 'Frontend' };

const SCENARIOS: Scenario[] = [
  {
    query: '',
    department: 'Backend',
    sort: 'A → Z',
    onlyActive: true,
    change: 'Departman Backend, yalnızca aktifler: üç kişi, ada göre A → Z.',
    people: [BURAK, DENIZ, MEHMET],
  },
  {
    query: '',
    department: 'Backend',
    sort: 'Z → A',
    onlyActive: true,
    change: 'Sıralama Z → A olunca aynı üç kişi ters sırada.',
    people: [MEHMET, DENIZ, BURAK],
  },
  {
    query: '',
    department: 'Backend',
    sort: 'Z → A',
    onlyActive: false,
    change: '“Yalnızca aktifler” kapanınca pasif kişiler de listeye girer (soluk kartlar). Türkçe sıralamada Ş ve Ö, Z’den önce gelir.',
    people: [SULE, OGUZ, MEHMET, DENIZ, BURAK],
  },
  {
    query: 'ilker',
    department: 'Tümü',
    sort: 'A → Z',
    onlyActive: true,
    change: '“ilker” yazınca “İlker” bulunur; “Ilgaz” ve “Irmak” gelmez. Türkçe büyük-küçük harf kuralı.',
    people: [ILKER],
  },
  {
    query: 'frontend',
    department: 'Tümü',
    sort: 'A → Z',
    onlyActive: true,
    change: 'Arama unvanda da çalışır: “frontend” yazınca unvanında Frontend geçen herkes listelenir. Burada ilk üçü görünüyor.',
    people: [
      { name: 'Ayşe Yılmaz', title: 'Kıdemli Frontend Geliştirici', city: 'İstanbul', department: 'Frontend' },
      { name: 'Ece Tunç', title: 'Frontend Geliştirici', city: 'Kocaeli', department: 'Frontend' },
      { name: 'Irmak Yıldız', title: 'Frontend Geliştirici', city: 'Eskişehir', department: 'Frontend' },
    ],
  },
  {
    query: 'xyz',
    department: 'Tümü',
    sort: 'A → Z',
    onlyActive: true,
    change: 'Eşleşen kimse yoksa liste boş, durum satırı bunu söyler.',
    people: [],
  },
];

export const MINI_APP_STEPS = SCENARIOS.length;

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
}

/** A static replica of the 06-mini-app screen: what participants should see once getVisibleMembers works. */
export function MiniAppPreview({ step }: { step: number }) {
  const scenario = SCENARIOS[Math.min(step, SCENARIOS.length - 1)] ?? SCENARIOS[0]!;
  const { people } = scenario;
  const total = step === 4 ? 5 : people.length;
  const status = people.length === 0 ? 'Aramanızla eşleşen kimse yok.' : `${total} kişi gösteriliyor`;

  return (
    <div className="mini-demo">
      <div className="mini-app" aria-hidden="true">
        <div className="mini-controls">
          <div className="mini-field">
            <span>Ara</span>
            <div className="mini-input">{scenario.query || <em>İsim veya unvan</em>}</div>
          </div>
          <div className="mini-field">
            <span>Departman</span>
            <div className="mini-input">{scenario.department} ▾</div>
          </div>
          <div className="mini-field">
            <span>Sıralama</span>
            <div className="mini-input">{scenario.sort} ▾</div>
          </div>
          <div className="mini-check">
            <span className={scenario.onlyActive ? 'mini-box is-on' : 'mini-box'}>{scenario.onlyActive ? '✓' : ''}</span>
            Yalnızca aktifler
          </div>
        </div>
        <p className="mini-status">{status}</p>
        <ul className="mini-list">
          {people.map((person) => (
            <li key={person.name} className={person.active === false ? 'mini-card is-inactive' : 'mini-card'}>
              <span className="mini-avatar">{initials(person.name)}</span>
              <div>
                <h3>{person.name}</h3>
                <p>
                  {person.title} · {person.city}
                </p>
              </div>
              <span className="mini-tag">{person.department}</span>
            </li>
          ))}
          {step === 4 && <li className="mini-more">… 2 kişi daha</li>}
        </ul>
      </div>
      <aside className="mini-side">
        <p className="mini-side-label">Ne değişti?</p>
        <p className="mini-side-text">{scenario.change}</p>
        <p className="mini-side-hint">
          Formu bu hale getirdiğimizde ekranda bunu görmeliyiz. Uygulama localhost:5173’te açık.
        </p>
      </aside>
    </div>
  );
}
