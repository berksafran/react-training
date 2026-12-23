import { team, type Member } from '../../../shared/team';

// Şimdilik veri dosyadan geliyor. 2. blokta bunu sahte API'ye giden gerçek bir servis katmanıyla değiştireceğiz.
// Fonksiyonlar yine de async: sayfalar veriyi bekleyerek okumaya şimdiden alışsın.

export async function getMembers(): Promise<Member[]> {
  return team;
}

export async function getMember(id: string): Promise<Member | undefined> {
  return team.find((member) => member.id === id);
}
