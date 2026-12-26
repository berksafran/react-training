import type { Quiz } from './types';

export const day4Quiz: Quiz = {
  id: 'day-4',
  title: '4. Gün: Next.js, App Router ve Veri',
  questions: [
    {
      id: 'dynamic-route',
      prompt: '/members/m05 adresi hangi dosyayı açar?',
      options: ['app/members/m05.tsx', 'app/members/[id]/page.tsx', 'app/members/page.tsx', 'pages/members.tsx'],
      answer: 1,
      explanation:
        'App Router’da klasörler adrestir, yalnızca page.tsx bir sayfa olur. Köşeli parantezli klasör adresin değişen parçasıdır: sayfa onu params’tan id olarak okur.',
    },
    {
      id: 'link',
      prompt: 'Layout’ta favoriler bir Context’te. Bir isme <a href> ile tıklanınca favorilere ne olur?',
      options: ['Korunur', 'Sıfırlanır: sayfa baştan yüklenir', 'Bir sonraki sayfaya kopyalanır', 'Hata verir'],
      answer: 1,
      explanation:
        '<a> tarayıcıya yeni bir sayfa yükletir: bütün JavaScript ve state baştan başlar. <Link> yalnızca değişen kısmı getirir, layout ve içindeki state korunur.',
    },
    {
      id: 'env',
      prompt: 'Bir Client Component process.env.API_KEY’i okuyor. Değeri ne olur?',
      options: [
        'Anahtarın kendisi',
        'undefined: yalnızca NEXT_PUBLIC_ ile başlayanlar tarayıcıya gider',
        'Derleme hatası',
        'Boş bir string',
      ],
      answer: 1,
      explanation:
        'NEXT_PUBLIC_ ile başlamayan değişkenler yalnızca sunucuda okunur. Bu bir korumadır: sırların tarayıcıya giden koda karışmasını önler.',
    },
    {
      id: 'strategy',
      prompt: 'Her istekte adresteki filtreye göre üretilen, taze veri gösteren bir sayfa hangi stratejiyle çizilir?',
      options: ['CSR', 'SSR', 'SSG', 'ISR'],
      answer: 1,
      explanation:
        'Server-Side Rendering: HTML her istekte sunucuda, o anki adres ve veriyle üretilir. Next bunu kendisi anlar: searchParams okuyan sayfa dinamik (ƒ) olur.',
    },
    {
      id: 'hydration',
      prompt: 'Bu bileşen ne zaman hydration hatasına yol açar?',
      code: `export function Greeting() {
  const hour = new Date().getHours();
  return <p>{hour < 12 ? 'Günaydın' : 'İyi günler'}</p>;
}`,
      lang: 'tsx',
      options: [
        'Hiçbir zaman',
        'Sunucudaki ve tarayıcıdaki saat 12.00’nin farklı yanlarındaysa',
        'Yalnızca geliştirme ortamında',
        'Her zaman',
      ],
      answer: 1,
      explanation:
        'Sunucu farklı bir saat diliminde olabilir ya da iki çizim 12.00’nin iki yanına düşebilir: metin farklı çıkar. Tarayıcıya ait değerler useSyncExternalStore gibi bir sunucu değeriyle okunur.',
    },
    {
      id: 'use-id',
      prompt: 'Bir input’un id’sini sunucuda ve tarayıcıda aynı üretmek için ne kullanılır?',
      options: ['Math.random()', 'Date.now()', 'useId()', 'Bir global sayaç'],
      answer: 2,
      explanation:
        'useId, bileşenin ağaçtaki yerinden bir id üretir: sunucuda ve tarayıcıda aynıdır. Rastgele değer iki çizimde farklı çıkar; global sayaç da istekler arasında kayar.',
    },
    {
      id: 'use-client',
      prompt: 'Hangisi Client Component olmak zorunda?',
      options: [
        'API’den listeyi çeken sayfa',
        'Tıklanınca dolan favori yıldızı',
        'Sabit altbilgi metni',
        'Veritabanından rapor üreten bileşen',
      ],
      answer: 1,
      explanation:
        'onClick ve state tarayıcıda çalışır. Ötekiler sunucuda kalabilir; veritabanına bağlanan bileşen ise sunucuda kalmak zorunda, sırrı tarayıcıya gitmesin diye.',
    },
    {
      id: 'serializable',
      prompt: 'Bir Server Component, Client Component’e hangisini props olarak veremez?',
      options: ['Bir string', 'Bir dizi nesne', 'Bir onClick fonksiyonu', 'JSX (children)'],
      answer: 2,
      explanation:
        'Sunucudan tarayıcıya giden props serileştirilir. Metin, sayı, dizi, düz nesne ve JSX geçer; sıradan bir fonksiyon geçmez. Tıklama mantığı Client Component’in içinde yazılır.',
    },
    {
      id: 'fetch-ok',
      prompt: 'API 404 döndü. fetch ne yapar?',
      options: ['Hata fırlatır', 'Normal bir Response döner, response.ok false olur', 'null döner', 'İsteği tekrarlar'],
      answer: 1,
      explanation:
        'fetch yalnızca ağ hatasında fırlatır. Durum kodunu kontrol etmek bizim işimiz: servis katmanı 404’ü null’a, diğer hataları ApiError’a çevirir.',
    },
    {
      id: 'race',
      prompt: 'Kullanıcı “a” sonra “ay” yazdı. “a”nın cevabı daha geç geldi. AbortController olmadan ekranda ne kalır?',
      options: ['“ay”ın sonuçları', '“a”nın sonuçları', 'İkisinin birleşimi', 'Boş liste'],
      answer: 1,
      explanation:
        'Son giden değil, son gelen kazanır: geç gelen “a” cevabı “ay”ınkinin üstüne yazar. Effect’in cleanup’ında controller.abort() eski isteği keser.',
    },
    {
      id: 'search-params',
      prompt: 'Departman filtresini paylaşılabilir yapmanın doğru yolu hangisi?',
      options: ['useState', 'localStorage', 'Adres: ?department=Frontend', 'Context'],
      answer: 2,
      explanation:
        'Bağlantıyı açan kişinin görmesi gereken her şey adreste olmalı. Sayfa searchParams’ı sunucuda okur, filtre bileşeni router.replace ile yazar.',
    },
    {
      id: 'error-boundary',
      prompt: 'app/members/error.tsx hakkında hangisi doğru?',
      options: [
        'Server Component olmalı',
        'Client Component olmalı ve “Tekrar dene” için retry() çağırır',
        'Uygulamanın her yerindeki hataları yakalar',
        'Hatanın mesajını kullanıcıya göstermek zorundadır',
      ],
      answer: 1,
      explanation:
        'Hata sınırı tarayıcıda da çalışmalı: Client Component. Yalnızca /members altındaki hataları yakalar, layout ayakta kalır. Teknik mesaj kullanıcıya gösterilmez.',
    },
  ],
};
