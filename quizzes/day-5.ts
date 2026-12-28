import type { Quiz } from './types';

export const day5Quiz: Quiz = {
  id: 'day-5',
  title: '5. Gün: Performans ve React 19',
  questions: [
    {
      id: 'measure',
      prompt: 'Bir ekranın yavaş olduğu söyleniyor. İlk adım ne olmalı?',
      options: [
        'Bütün bileşenleri memo ile sarmak',
        'React DevTools Profiler ile neyin, ne kadar sürdüğünü ölçmek',
        'React Compiler’ı açmak',
        'useEffect’leri azaltmak',
      ],
      answer: 1,
      explanation:
        'Yavaşlığın nerede olduğunu bilmeden yapılan iyileştirme çoğu zaman yanlış yere gider. Profiler hangi bileşenin render olduğunu, ne kadar sürdüğünü ve nedenini gösterir.',
    },
    {
      id: 'parent-render',
      prompt: 'Directory’nin note state’i değişiyor. memo’lu olmayan MemberRow’lar ne yapar?',
      code: `function Directory({ members }: Props) {
  const [note, setNote] = useState('');
  return (
    <>
      <NoteBox value={note} onChange={setNote} />
      {members.map((m) => (
        <MemberRow key={m.id} member={m} />
      ))}
    </>
  );
}`,
      lang: 'tsx',
      options: [
        'Render olmaz: props değişmedi',
        'Hepsi render olur',
        'Yalnızca ilki render olur',
        'Yeniden mount edilir',
      ],
      answer: 1,
      explanation:
        'Üst bileşen render olunca çocukları da render olur, props değişmemiş olsa bile. Bunu atlamak için bileşen memo ile sarılır.',
    },
    {
      id: 'memo-inline',
      prompt: 'MemberRow memo’lu, ama not yazınca yine render oluyor. En olası neden?',
      code: `<MemberRow member={member} onToggle={(id) => toggle(id)} />`,
      lang: 'tsx',
      options: [
        'memo geliştirme modunda çalışmaz',
        'onToggle her render’da yeni bir fonksiyon',
        'member bir nesne olduğu için memo hiç çalışmaz',
        'key eksik',
      ],
      answer: 1,
      explanation:
        'memo props’u Object.is ile karşılaştırır. Her render’da yazılan ok fonksiyonu yeni bir referanstır: props değişmiş sayılır. useCallback ile sabitlenir. member ise aynı nesne geldikçe eşittir.',
    },
    {
      id: 'functional-update',
      prompt: 'Bu useCallback’in bağımlılık listesi neden boş olabiliyor?',
      code: `const toggle = useCallback((id: string) => {
  setFavoriteIds((ids) =>
    ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
  );
}, []);`,
      lang: 'tsx',
      options: [
        'setFavoriteIds bağımlılık listesine hiç yazılmaz, favoriteIds de öyle',
        'Fonksiyon favoriteIds’i okumuyor: önceki değeri React veriyor',
        'useCallback bağımlılıkları kendisi bulur',
        'Boş olamaz, lint hata verir',
      ],
      answer: 1,
      explanation:
        'Önceki değerden hesaplayan güncelleme sayesinde fonksiyon dışarıdaki favoriteIds’e bakmıyor. set fonksiyonları zaten sabittir. Böylece fonksiyon hiç değişmez.',
    },
    {
      id: 'use-memo-cheap',
      prompt: 'Hangisinde useMemo gereksizdir?',
      options: [
        'Her tuşta bin satırı sıralayan hesap',
        'memo’lu bir grafiğe verilen, her render’da yeniden üretilen dizi',
        'const double = count * 2',
        'Bir effect’in bağımlılığı olan, her render’da yeni oluşan nesne',
      ],
      answer: 2,
      explanation:
        'Bir çarpma, useMemo’nun kendi maliyetinden (bağımlılık karşılaştırması, önbellek) daha ucuz. Diğer üçünde ya hesap pahalı ya da referansın aynı kalması bir şeyi atlatıyor.',
    },
    {
      id: 'compiler-bailout',
      prompt: 'React Compiler açık. Bu bileşen neden hızlanmıyor?',
      code: `function Directory({ members }: { members: Member[] }) {
  const renders = useRef(0);
  renders.current += 1;
  // …
}`,
      lang: 'tsx',
      options: [
        'Derleyici yalnızca class bileşenleri derler',
        'Render sırasında ref’e yazılıyor: derleyici bu bileşeni derlemekten vazgeçer',
        'useRef derleyiciyle kullanılamaz',
        'members bir dizi olduğu için',
      ],
      answer: 1,
      explanation:
        'Derleyici yalnızca React’in kurallarına uyan bileşeni güvenle önbelleğe alabilir. Render sırasında ref okumak ya da yazmak bu kurallardan birini çiğner; lint “Cannot access refs during render” der.',
    },
    {
      id: 'deferred-memo',
      prompt: 'useDeferredValue eklendi ama yazarken hâlâ takılıyor. Ne eksik olabilir?',
      code: `const deferredQuery = useDeferredValue(query);
// …
<SlowList query={deferredQuery} />`,
      lang: 'tsx',
      options: [
        'SlowList memo’lu değil: acil render da onu çiziyor',
        'useDeferredValue’ya bir gecikme süresi verilmemiş',
        'query bir string olduğu için çalışmaz',
        'startTransition da yazılmalı',
      ],
      answer: 0,
      explanation:
        'Acil render’da deferredQuery hâlâ eski değerdir. SlowList memo’lu değilse props’u aynı olsa da render olur, kazanç kaybolur. useDeferredValue’nun sabit bir gecikme süresi yoktur.',
    },
    {
      id: 'action-pending',
      prompt: 'React 19’da startTransition(async () => { await save(); }) çalışırken isPending ne olur?',
      options: [
        'Yalnızca ilk render boyunca true',
        'await bitene kadar true',
        'Hep false: async transition desteklenmez',
        'Hata olursa sonsuza kadar true',
      ],
      answer: 1,
      explanation:
        'React 19’da transition async olabilir; buna Action denir. İşlem sürdükçe isPending true kalır, ayrı bir isLoading state’i gerekmez.',
    },
    {
      id: 'optimistic-revert',
      prompt: 'useOptimistic ile favori eklendi, sunucu hata verdi. Yıldızı kim geri çevirir?',
      options: [
        'catch içinde setOptimistic(false) yazmak gerekir',
        'İşlem bitince React iyimser değeri gerçek state’e döndürür',
        'Sayfa yenilenince düzelir',
        'Geri dönmez',
      ],
      answer: 1,
      explanation:
        'İyimser değer yalnızca işlem sürerken geçerlidir. İşlem bitince gerçek state ne ise o görünür; başarılıysa gerçek state’i biz güncellemiştik, hata olduysa eski değer kalır.',
    },
    {
      id: 'use-promise',
      prompt: 'use(fetchMember(id)) render içinde yazılırsa ne olur?',
      options: [
        'Normal çalışır',
        'Her render’da yeni bir Promise: panel hiç bitmeyen bir beklemeye girer',
        'Yalnızca Server Component’te hata verir',
        'İstek bir kez gider, sonra önbellekten gelir',
      ],
      answer: 1,
      explanation:
        'Promise render’ın dışında oluşmalı: bir olayda, bir üst bileşende ya da önbelleğe alan bir kütüphanede. Render’da oluşturulursa her deneme yeni bir Promise bekler.',
    },
    {
      id: 'activity',
      prompt: '<Activity mode="hidden"> içindeki bileşene ne olur?',
      options: [
        'Kaldırılır, state’i silinir',
        'Ekrandan gizlenir, state’i korunur, effect’leri temizlenir',
        'Görünmeye devam eder ama tıklanamaz',
        'Effect’leri çalışmaya devam eder',
      ],
      answer: 1,
      explanation:
        'Activity bileşeni ağaçta tutar ama “uyutur”: state kalır, effect’ler kapanır, görününce yeniden kurulur. Koşullu render ise bileşeni kaldırır ve state’i kaybeder.',
    },
    {
      id: 'query-priority',
      prompt: 'Testte “Aramayı temizle” düğmesini bulmanın en iyi yolu hangisi?',
      options: [
        "screen.getByTestId('clear-button')",
        "screen.getByRole('button', { name: 'Aramayı temizle' })",
        "container.querySelector('button')",
        "screen.getByText('Aramayı temizle')",
      ],
      answer: 1,
      explanation:
        'Kullanıcının gördüğünden başlanır: rol ve erişilebilir ad. getByRole hem bulur hem gerçekten bir düğme olduğunu doğrular. Test id’si kullanıcıya görünmez, son çaredir.',
    },
  ],
};
