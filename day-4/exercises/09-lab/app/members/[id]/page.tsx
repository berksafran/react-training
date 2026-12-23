// /members/m01 gibi adreslerin sayfası.
//
// 1. kontrol noktası:
//   - params'tan id'yi okuyun, ../../../services/members'taki getMember ve getProjects ile üyeyi ve projelerini alın.
//   - Üye yoksa notFound().
//   - Gösterilecekler: ad (h1), unvan ve departman, e-posta bağlantısı, yetenekler listesi,
//     “Projeler” başlıklı bir liste (her satır: “Ekip Dizini · Teknik Sorumlu”, proje yoksa “Henüz proje yok.”),
//     yazılı favori butonu (<FavoriteButton variant="text" />) ve listeye dönen “Ekibe dön” bağlantısı.
//   - detail.module.scss'teki sınıflar hazır.

type MemberPageProps = {
  params: Promise<{ id: string }>;
};

export default async function MemberPage(_props: MemberPageProps) {
  return <h1>Üye</h1>;
}
