import type { Quiz } from './types';

export const day1Quiz: Quiz = {
  id: 'day-1',
  title: '1. Gün · Gün sonu quiz',
  questions: [
    {
      id: 'var-loop',
      prompt: 'Bu kod konsola ne yazdırır?',
      lang: 'js',
      code: 'for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}',
      options: ['0 1 2', '3 3 3', '2 2 2', 'undefined undefined undefined'],
      answer: 1,
      explanation:
        'var ile tüm döngü tek bir i paylaşır. Zamanlayıcılar döngü bittikten sonra çalışır ve o anda i = 3’tür. let ile her tur kendi i’sini alır: 0 1 2.',
    },
    {
      id: 'const-push',
      prompt: 'Hangisi doğru?',
      lang: 'js',
      code: "const team = ['Ayşe'];\nteam.push('Mehmet');",
      options: [
        'TypeError fırlatır: const değiştirilemez',
        'SyntaxError: const ile dizi tanımlanamaz',
        'push sessizce yok sayılır',
        "team artık ['Ayşe', 'Mehmet']",
      ],
      answer: 3,
      explanation:
        'const yalnızca yeniden atamayı (team = ...) engeller. Dizinin içeriği değiştirilebilir. Değişmezliği fonksiyonlarımızın disipliniyle sağlıyoruz.',
    },
    {
      id: 'shallow-copy',
      prompt: 'Son satır ne yazdırır?',
      lang: 'js',
      code: "const ayse = { name: 'Ayşe', skills: ['React'] };\nconst copy = { ...ayse };\ncopy.skills.push('Go');\nconsole.log(ayse.skills);",
      options: ["['React', 'Go']", "['React']", "['Go']", 'TypeError'],
      answer: 0,
      explanation:
        'Spread yalnızca ilk seviyeyi kopyalar. copy.skills ile ayse.skills aynı diziyi gösterir. Güvenli yol: { ...ayse, skills: [...ayse.skills, "Go"] }.',
    },
    {
      id: 'reference-equality',
      prompt: 'Hangisi true döner?',
      lang: 'js',
      code: "const a = { id: 'm01' };\nconst b = { id: 'm01' };\nconst c = a;",
      options: ['a === b', 'a === c', 'İkisi de', 'Hiçbiri'],
      answer: 1,
      explanation:
        '=== nesnelerde içeriğe değil adrese bakar. b aynı içerikte ama farklı bir nesne. c ise a ile aynı nesne.',
    },
    {
      id: 'nullish',
      prompt: 'pageSize 0 ise sayfa boyutu ne olur?',
      lang: 'js',
      code: 'const a = settings.pageSize || 20;\nconst b = settings.pageSize ?? 20;',
      options: ['a = 0, b = 0', 'a = 20, b = 20', 'a = 20, b = 0', 'a = 0, b = 20'],
      answer: 2,
      explanation:
        '|| tüm falsy değerlerde (0 dahil) varsayılana geçer. ?? yalnızca null ve undefined’da. 0 geçerli bir değerse doğru seçim ??.',
    },
    {
      id: 'and-zero',
      prompt: 'count = 0 iken bu ifade ne üretir?',
      lang: 'js',
      code: 'count && `${count} sonuç`',
      options: ["''", 'false', "'0 sonuç'", '0'],
      answer: 3,
      explanation:
        '&& ilk falsy değeri olduğu gibi döndürür: 0. React’te {count && <Liste />} bu yüzden ekrana 0 basar. Yarın göreceğiz.',
    },
    {
      id: 'sort',
      prompt: 'team.sort() çağrısından sonra hangisi doğru?',
      lang: 'js',
      code: "const team = ['Zeynep', 'Ayşe'];\nconst sorted = team.sort();",
      options: [
        'team de sıralandı ve sorted === team',
        'team değişmedi, sorted yeni bir dizi',
        'sorted undefined',
        'team boşaldı',
      ],
      answer: 0,
      explanation: 'sort diziyi yerinde sıralar ve aynı diziyi döndürür. Orijinali korumak için toSorted kullanılır.',
    },
    {
      id: 'fetch-404',
      prompt: 'Sunucu 404 döndürdüğünde ne olur?',
      lang: 'js',
      code: "try {\n  const res = await fetch('/api/members/yok');\n  console.log(res.ok);\n} catch {\n  console.log('hata');\n}",
      options: ["'hata' yazar", 'true yazar', 'false yazar', 'Hiçbir şey yazmaz'],
      answer: 2,
      explanation:
        'fetch yalnızca yanıt hiç alınamadığında (ağ hatası, kapalı sunucu, iptal) reject olur. 404 de 500 de birer yanıttır: res.ok false olur, durumu kodun kendisi kontrol etmeli. axios’tan gelenler için not: axios 2xx dışındaki her durumda hata fırlatır, fetch fırlatmaz.',
    },
    {
      id: 'promise-all',
      prompt: 'Promise.all’a verilen 3 istekten biri reject olursa ne olur?',
      options: [
        'Diğer iki sonuç döner, hatalı olan undefined olur',
        'Hepsi bitene kadar bekler, sonra hata dizisi döner',
        'Promise.all hatalı isteği otomatik tekrar dener',
        'Promise.all hemen reject olur, başarılı sonuçlar da gelmez',
      ],
      answer: 3,
      explanation:
        'Promise.all ilk hatada reject olur. Her isteğin sonucu ayrı ayrı gerekiyorsa Promise.allSettled kullanılır.',
    },
    {
      id: 'narrowing',
      prompt: 'Son satırda value’nun tipi nedir?',
      lang: 'ts',
      code: "function format(value: string | number | Date) {\n  if (typeof value === 'string') return value;\n  if (typeof value === 'number') return String(value);\n  return value;\n}",
      options: ['Date', 'string | number | Date', 'unknown', 'never'],
      answer: 0,
      explanation: 'Her if bir olasılığı eler. string ve number ayrıldıktan sonra geriye yalnızca Date kalır.',
    },
    {
      id: 'never',
      prompt: "Role tipine 'intern' eklenirse ama switch güncellenmezse ne olur?",
      lang: 'ts',
      code: "switch (role) {\n  case 'engineer': return 'Mühendis';\n  /* ... other roles ... */\n  default: return assertNever(role);\n}",
      options: [
        'Çalışma zamanında sessizce undefined döner',
        'ESLint uyarı verir ama derlenir',
        'Derleme hatası: intern, never’a atanamaz',
        'Hiçbir şey: default dalı hepsini yakalar',
      ],
      answer: 2,
      explanation:
        'Tüm durumlar ele alınırsa default dalında role’ün tipi never olur. Biri eksikse kalan tip never’a atanamaz ve derleme kırılır.',
    },
    {
      id: 'as-cast',
      prompt: 'Bu satır çalışma zamanında neyi kontrol eder?',
      lang: 'ts',
      code: 'const members = (await res.json()) as Member[];',
      options: [
        'Her kaydın Member olduğunu',
        'Hiçbir şeyi: as yalnızca derleyiciye verilen bir sözdür',
        'Yalnızca dizinin boş olmadığını',
        'Yalnızca id alanlarını',
      ],
      answer: 1,
      explanation:
        'Tipler derlemeden sonra silinir. Dışarıdan gelen veri unknown kabul edilip type guard ya da şema (Zod) ile doğrulanmalıdır.',
    },
  ],
};
