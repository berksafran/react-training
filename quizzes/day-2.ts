import type { Quiz } from './types';

export const day2Quiz: Quiz = {
  id: 'day-2',
  title: '2. Gün · Gün sonu quiz',
  questions: [
    {
      id: 'zero-trap',
      prompt: 'Hiç favorisi olmayan kullanıcı ekranda ne görür?',
      lang: 'tsx',
      code: 'const favoriteIds: string[] = [];\n\nreturn (\n  <section>\n    {favoriteIds.length && <p>{favoriteIds.length} favori</p>}\n  </section>\n);',
      options: ['Hiçbir şey', '0', 'false', '0 favori'],
      answer: 1,
      explanation:
        '0 && … ifadesinin sonucu 0’dır ve React sayıları çizer. Yalnızca false, null ve undefined çizilmez. Doğrusu: favoriteIds.length > 0 && …',
    },
    {
      id: 'parent-render',
      prompt: 'App’in state’i değişti. Hiç props almayan Footer render olur mu?',
      lang: 'tsx',
      code: "function App() {\n  const [query, setQuery] = useState('');\n  return (\n    <>\n      <SearchBox value={query} onChange={setQuery} />\n      <Footer />\n    </>\n  );\n}",
      options: [
        'Hayır, props’u değişmedi',
        'Yalnızca StrictMode açıksa',
        'Yalnızca Footer bir Context okuyorsa',
        'Evet, üst bileşen render olunca çocukları da render olur',
      ],
      answer: 3,
      explanation:
        'React, props’un değişip değişmediğine bakmadan üst bileşenin altındaki her bileşeni yeniden render eder. Bu çoğu zaman sorun değildir: render ucuz, DOM’a yalnızca fark yazılır.',
    },
    {
      id: 'context-render',
      prompt: 'Bir Context’in değeri değişti. Hangi bileşenler bu yüzden render olur?',
      options: [
        'O Context’i okuyan bileşenler',
        'Provider’ın içindeki bütün bileşenler',
        'Yalnızca Provider’ın kendisi',
        'Hiçbiri: Context değişince sayfa yenilenmeli',
      ],
      answer: 0,
      explanation:
        'use(Context) ile değeri okuyan her bileşen render olur, aradaki bileşenler olmaz. Sabahki demoda kompakt görünümü açınca kartlar render oldu, MemberList olmadı.',
    },
    {
      id: 'let-in-component',
      prompt: 'Butona üç kez tıklandı. Ekranda ne yazar?',
      lang: 'tsx',
      code: 'function Counter() {\n  let count = 0;\n  return <button onClick={() => count++}>{count}</button>;\n}',
      options: ['3', '1', '0', 'Hata fırlatır'],
      answer: 2,
      explanation:
        'Değişken değişir ama React’in bundan haberi olmaz, yeniden render olmaz. Olsa da count her render’da yeniden 0 ile başlar. Render’lar arasında hatırlanan değer için useState.',
    },
    {
      id: 'index-key',
      prompt:
        'Her satırda bir not input’u var ve key olarak sıra numarası kullanılıyor. Liste ters çevrilince ne olur?',
      lang: 'tsx',
      code: '{members.map((member, index) => (\n  <li key={index}>\n    {member.name} <input defaultValue={member.note} />\n  </li>\n))}',
      options: [
        'İsimler yer değiştirir, notlar yerinde kalır',
        'Satırlar notlarıyla birlikte yer değiştirir',
        'React konsola key uyarısı basar',
        'Bütün notlar silinir',
      ],
      answer: 0,
      explanation:
        'React satırları key ile eşleştirir. 0 numaralı satır hâlâ 0 numara: React onu aynı satır sanıp yalnızca adını günceller, input’un DOM’daki değeri yerinde kalır. key={member.id} ile satırlar notlarıyla birlikte taşınır.',
    },
    {
      id: 'expression',
      prompt: 'Hangisi JSX’in { } içinde geçerlidir?',
      options: [
        "{if (member.isActive) 'Aktif'}",
        "{switch (role) { case 'manager': 'Yönetici' }}",
        '{for (const m of members) m.name}',
        "{member.isActive ? 'Aktif' : 'Pasif'}",
      ],
      answer: 3,
      explanation:
        '{ } yalnızca değer üreten ifadeleri (expression) kabul eder. if, for ve switch birer deyimdir (statement). Döngü için map, koşul için ternary ya da &&.',
    },
    {
      id: 'react-element',
      prompt: 'Hangi kullanım derleme hatası verir?',
      lang: 'tsx',
      code: 'type PanelProps = {\n  title: string;\n  icon: ReactElement;\n  children: ReactNode;\n};',
      options: [
        '<Panel title="Ekip" icon={<StarIcon />}>{20}</Panel>',
        '<Panel title="Ekip" icon={<span>★</span>}>{null}</Panel>',
        '<Panel title="Ekip" icon="★">metin</Panel>',
        'Hiçbiri',
      ],
      answer: 2,
      explanation:
        'icon bir ReactElement istiyor: bir JSX elemanı. "★" bir string. children ise ReactNode: sayı, metin ve null da geçerli.',
    },
    {
      id: 'layer-order',
      prompt: 'Etiket hangi renkte görünür?',
      lang: 'css',
      code: '@layer motif-ui, app;\n\n@layer motif-ui {\n  .mtf-Chip.mtf-Chip--pill { background: blue; }\n}\n\n@layer app {\n  .department-tag { background: green; }\n}',
      options: [
        'Mavi: seçicisi daha güçlü',
        'Yeşil: app katmanı sonra geliyor',
        'İkisi karışır',
        'Dosyada hangisi önce yazıldıysa',
      ],
      answer: 1,
      explanation:
        'Farklı katmanlar arasında seçici gücüne bakılmaz, yalnızca katman sırasına bakılır. Sıra ilk satırda: motif-ui önce, app sonra. Seçici gücü yalnızca aynı katmanın içinde önemlidir.',
    },
    {
      id: 'unlayered',
      prompt: 'Etiket bir <span>. Peki şimdi hangi renkte?',
      lang: 'css',
      code: '@layer motif-ui, app;\n\n@layer app {\n  .department-tag { background: green; }\n}\n\nspan { background: red; }',
      options: [
        'Yeşil: app katmanında',
        'Tarayıcıya göre değişir',
        'Yeşil: .department-tag seçicisi span’dan güçlü',
        'Kırmızı',
      ],
      answer: 3,
      explanation:
        'Katmana konmamış stiller bütün katmanlardan sonra gelir ve hepsini yener, seçicisi ne kadar zayıf olursa olsun. Eski global CSS dosyalarını da bir katmana almak bu yüzden gerekir.',
    },
    {
      id: 'virtual-dom',
      prompt: 'Bir kartta favori yıldızına tıklandı, state değişti. React tarayıcıda ne yapar?',
      options: [
        'Kartın DOM’unu silip baştan kurar',
        'Sayfayı yeniler',
        'Yeni ağacı öncekiyle karşılaştırır, DOM’a yalnızca farkı yazar',
        'Hiçbir şey yapmaz, DOM’u elle güncellemek gerekir',
      ],
      answer: 2,
      explanation:
        'Render, bileşenin yeni bir ağaç (Virtual DOM) üretmesidir. React bunu önceki ağaçla karşılaştırır ve tarayıcı DOM’una yalnızca değişen düğümü yazar. Bu örnekte yalnızca butonun metni. Kazanç hız değil, hangi DOM işleminin gerektiğini elle yönetmek zorunda kalmamak.',
    },
    {
      id: 'ref-prop',
      prompt: 'React 19’da kendi bileşeninizin içindeki input’a dışarıdan ref vermek için ne gerekir?',
      options: [
        'Bileşeni forwardRef ile sarmak şart',
        'ref’i diğer props gibi alıp input’a vermek',
        'Çocuk bileşende useRef çağırmak',
        'Fonksiyon bileşenlerine ref verilemez',
      ],
      answer: 1,
      explanation:
        'React 19’da ref fonksiyon bileşenleri için sıradan bir prop. Tipi için ComponentPropsWithRef<"input">. forwardRef hâlâ çalışıyor ama artık gerekmiyor.',
    },
    {
      id: 'state-home',
      prompt: 'Her kartta bir favori yıldızı var, başlık da favori sayısını gösterecek. Favori state’i nerede olmalı?',
      options: [
        'Kartları ve başlığı içeren ortak üst bileşende',
        'Her kartın kendi içinde',
        'Bir global değişkende',
        'Başlıkta: sayıyı o gösteriyor',
      ],
      answer: 0,
      explanation:
        'State’i ona ihtiyaç duyan en alttaki bileşene koyarız. Burada iki bileşen ihtiyaç duyuyor: kartlar ve başlık. Ortak üst bileşenleri state’i tutar, kartlara isFavorite ve onToggleFavorite props’unu verir. Lab’de tam olarak bunu yaptık.',
    },
  ],
};
