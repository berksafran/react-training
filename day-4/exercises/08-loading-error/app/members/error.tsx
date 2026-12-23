// Sayfa ya da altındaki bir bileşen hata fırlatınca Next, sayfanın yerine bunu gösterir. Uygulamanın geri kalanı ayakta kalır.
//
// TODO 2: Hata sınırı tarayıcıda çalışır: bu dosya bir Client Component olmalı.
// TODO 3: “Ekip yüklenemedi” başlığı ve kısa bir açıklama. Hatanın kendi mesajını ekrana basmayın:
//         içinde sunucu adresi gibi kullanıcıyı ilgilendirmeyen, hatta göstermememiz gereken ayrıntılar olabilir.
// TODO 4: “Tekrar dene” butonu: retry() sayfanın verisini yeniden ister ve sayfayı yeniden çizer.

type ErrorPageProps = {
  // Fırlatılan değer her zaman bir Error olmayabilir: unknown.
  error: unknown;
  retry: () => void;
};

export default function MembersError(_props: ErrorPageProps) {
  return null;
}
