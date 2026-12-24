import type { Quiz } from './types';

export const day3Quiz: Quiz = {
  id: 'day-3',
  title: '3. Gün: Hooks, State Yönetimi ve Effect’ler',
  questions: [
    {
      id: 'rules-of-hooks',
      prompt: 'React, bir bileşendeki hook’ları birbirinden nasıl ayırır?',
      options: ['Değişken adlarından', 'Çağrılma sıralarından', 'Başlangıç değerlerinden', 'Dosyadaki satır numaralarından'],
      answer: 1,
      explanation:
        'Hook’lar her render’da aynı sırayla çağrılır ve sırayla numaralı yuvalara eşlenir. Bu yüzden koşul, döngü ya da erken return içinde çağrılmazlar.',
    },
    {
      id: 'ref-vs-state',
      prompt: 'Bir zamanlayıcının id’sini render’lar arasında saklamak istiyoruz. Ekranda görünmüyor. Ne kullanırız?',
      options: ['let', 'useState', 'useRef', 'Context'],
      answer: 2,
      explanation:
        'useRef değeri render’lar arasında korur, değiştiğinde render tetiklemez. let her render’da baştan tanımlanır, useState ise gereksiz render’a yol açar.',
    },
    {
      id: 'batch',
      prompt: 'count 5 iken butona basılıyor. Ekranda kaç görünür?',
      code: `function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
}`,
      lang: 'tsx',
      options: ['5', '6', '7', 'Sonsuz döngü'],
      answer: 1,
      explanation:
        'Bu render’da count 5: iki satır da setCount(6) diyor. Önceki değere bağlı güncellemede setCount((c) => c + 1) yazılır, o zaman 7 olurdu.',
    },
    {
      id: 'mutation',
      prompt: 'Bu güncelleme neden ekrana yansımaz?',
      code: `member.skills.push('Next.js');
setMember(member);`,
      lang: 'ts',
      options: [
        'push dizinin sonuna eklemez',
        'React aynı nesneyi görünce değişiklik olmadığını varsayar',
        'setMember yalnızca string kabul eder',
        'skills readonly bir dizi',
      ],
      answer: 1,
      explanation:
        'React yeni state’i eskisiyle Object.is ile karşılaştırır. Aynı nesne geldiği için render atlanır. Yeni bir nesne gerekir: { ...member, skills: [...member.skills, "Next.js"] }.',
    },
    {
      id: 'custom-hook-state',
      prompt: 'İki bileşen aynı useToggle hook’unu çağırıyor. Ne olur?',
      options: [
        'İkisi aynı state’i paylaşır',
        'Her birinin kendi state’i olur',
        'İkinci çağrı hata verir',
        'Yalnızca ilk bileşen çalışır',
      ],
      answer: 1,
      explanation: 'Custom hook state mantığını paylaşır, state’in kendisini değil. Her çağrı kendi useState’ini açar.',
    },
    {
      id: 'derived',
      prompt: 'Filtrelenmiş üye listesini nerede tutmalıyız?',
      options: [
        'Ayrı bir state’te, effect ile güncelleyerek',
        'Bir ref’te',
        'Hiçbir yerde: render sırasında liste ve filtreden hesaplanır',
        'Global bir store’da',
      ],
      answer: 2,
      explanation:
        'Türetilmiş veri state değildir. Effect ile eşitlemek fazladan bir render ve iki kaynağın birbirinden kopma riski demek.',
    },
    {
      id: 'prop-drilling',
      prompt: 'Prop drilling nedir?',
      options: [
        'Bir bileşenin çok fazla prop alması',
        'Veriyi kullanmayan ara bileşenlerin onu yalnızca aşağı taşıması',
        'Props’un çocuk bileşende değiştirilmesi',
        'Props’ların tipsiz bırakılması',
      ],
      answer: 1,
      explanation:
        'Aradaki bileşenler veriyle ilgilenmediği halde onu bir alttakine iletmek zorunda kalır. Context bu zinciri kaldırır.',
    },
    {
      id: 'context-render',
      prompt: 'Context’in değeri değişince hangi bileşenler render olur?',
      options: [
        'Provider’ın altındaki bütün bileşenler',
        'Yalnızca Context’i okuyan bileşenler (ve onların altındakiler)',
        'Yalnızca Provider',
        'Hiçbiri, Context render tetiklemez',
      ],
      answer: 1,
      explanation:
        'Context’i okuyan her bileşen render olur, aradaki bileşenler olmaz. Bu yüzden sık değişen bir değeri herkesin okuduğu bir Context’e koymak gereksiz render’a yol açar.',
    },
    {
      id: 'reducer',
      prompt: 'Reducer fonksiyonu hakkında hangisi doğru?',
      options: [
        'İçinde istek atılabilir',
        'Gelen state’i değiştirip aynısını döndürür',
        'Eski state ve bir eylem alır, yeni state’i döndüren saf bir fonksiyondur',
        'Yalnızca Redux ile kullanılır',
      ],
      answer: 2,
      explanation:
        'Reducer saftır: yan etkisi yoktur, gelen state’e dokunmaz. Bu sayede React’siz, yalnızca fonksiyon çağırarak test edilir.',
    },
    {
      id: 'effect-needed',
      prompt: 'Hangisi için useEffect gerçekten gerekir?',
      options: [
        'Ad ve soyaddan tam ad üretmek',
        '“Kaydet”e basınca formu göndermek',
        'Favori sayısını sekme başlığına yazmak',
        'Listeyi filtrelemek',
      ],
      answer: 2,
      explanation:
        'document.title React’in dışında bir sistem; onu eşitlemek effect’in işi. Tam ad ve filtre render’da hesaplanır, form gönderimi event handler’da yapılır.',
    },
    {
      id: 'cleanup',
      prompt: 'Effect’ten döndürülen fonksiyon (cleanup) ne zaman çalışır?',
      options: [
        'Yalnızca sayfa kapanırken',
        'Effect yeniden çalışmadan önce ve bileşen ekrandan kalkarken',
        'Her render’dan önce',
        'Hiçbir zaman, yalnızca bir gelenek',
      ],
      answer: 1,
      explanation:
        'Bağımlılık değişince React önce eski effect’in cleanup’ını, sonra yenisini çalıştırır. Bileşen kalkınca da cleanup çalışır. Strict Mode geliştirmede bunu bilerek bir kez fazladan yapar.',
    },
    {
      id: 'deps',
      prompt: 'Sayfa 0 favoriyle açıldı, sonra 3 favori eklendi. Sekme başlığında ne yazar?',
      code: `useEffect(() => {
  document.title = \`\${favorites.length} favori\`;
}, []);`,
      lang: 'tsx',
      options: ['3 favori', '0 favori', 'Sonsuz döngüye girer', 'TypeScript derlemez'],
      answer: 1,
      explanation:
        'Boş liste “yalnızca ilk render’dan sonra çalış” demek: effect 0 ile bir kez çalışır, bir daha çalışmaz. Effect’in içinde okunan favorites.length listeye eklenmeli; linter da bunu uyarır.',
    },
  ],
};
