/**
 * Redux's one-way data flow, one station per step: a component dispatches an action, the reducer
 * computes the next state, the store keeps it, and useSelector re-renders only the components whose
 * selected value changed. The last step is the link back to the Context limit slide.
 */

type Station = { name: string; tag: string; text: string; code: string };

const STATIONS: Station[] = [
  {
    name: 'Bileşen',
    tag: 'olay olur',
    text: 'Ayşe’nin yıldızına tıklandı. Bileşen state’i kendisi değiştirmez, yalnızca ne olduğunu bildirir.',
    code: "dispatch(toggle('m01'))",
  },
  {
    name: 'Eylem',
    tag: 'ne oldu?',
    text: 'Eylem düz bir nesne: ne olduğunu ve gereken veriyi taşır. Hepsi kayda geçer, devtools’ta geriye sarılabilir.',
    code: "{ type: 'favorites/toggle', payload: 'm01' }",
  },
  {
    name: 'Reducer',
    tag: 'yeni state',
    text: 'Eski state ve eylemi alır, yeni state’i döndürür. 06’daki favoritesReducer ile aynı: saf bir fonksiyon.',
    code: "['m04']  →  ['m04', 'm01']",
  },
  {
    name: 'Store',
    tag: 'tek kaynak',
    text: 'Uygulamanın paylaşılan state’i tek bir nesnede durur. Onu değiştirmenin tek yolu dispatch.',
    code: "{ favorites: ['m04', 'm01'], user: {…}, filters: {…} }",
  },
  {
    name: 'useSelector',
    tag: 'yalnızca gereken',
    text: 'Her bileşen store’dan ihtiyacı olan parçayı seçer. Seçtiği değer değişmediyse yeniden çizilmez.',
    code: 'useSelector((s) => s.favorites.length)',
  },
];

const RENDERS = [
  { who: 'Header · favori sayısı', change: '1 → 2', renders: true },
  { who: 'Ayşe’nin kartı', change: '☆ → ★', renders: true },
  { who: 'Mehmet’in kartı', change: 'değişmedi', renders: false },
];

export function ReduxFlowDemo({ step }: { step: number }) {
  const active = STATIONS[Math.min(step, STATIONS.length - 1)]!;
  return (
    <div className="rx-demo">
      <ol className="rx-track">
        {STATIONS.map((station, i) => (
          <li key={station.name} className={i === step ? 'is-active' : i < step ? 'is-done' : undefined}>
            <b>{station.name}</b>
            <span>{station.tag}</span>
          </li>
        ))}
      </ol>
      <p className="rx-loop">↺ seçilen değer değiştiyse bileşen yeniden çizilir, döngü başa döner</p>
      <div className="rx-detail">
        <div>
          <p className="rx-text">{active.text}</p>
          <code className="rx-code">{active.code}</code>
        </div>
        {step >= STATIONS.length - 1 && (
          <ul className="rx-renders">
            {RENDERS.map((r) => (
              <li key={r.who} className={r.renders ? 'is-render' : 'is-skip'}>
                <span>{r.who}</span>
                <span>{r.change}</span>
                <b>{r.renders ? 'yeniden çizilir' : 'render yok'}</b>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
