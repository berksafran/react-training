// /members/m01, /members/m02 … adreslerinin hepsi bu tek dosya: klasör adındaki [id] adresin değişen parçası.

type MemberPageProps = {
  params: Promise<{ id: string }>;
};

// TODO 2: Adresteki id'yi params'tan okuyun. Next'te params bir Promise: önce await edin.
//         ../../../lib/members'taki getMember ile üyeyi bulup gösterin: adı başlık (h1), altında unvanı ve departmanı.
// TODO 3: Böyle bir üye yoksa next/navigation'daki notFound()'u çağırın. Next bu durumda 404 sayfasını gösterir.
// TODO 4: Sayfanın altına listeye dönen bir “Ekibe dön” bağlantısı koyun.

export default async function MemberPage(_props: MemberPageProps) {
  return <h1>Üye</h1>;
}
