// Sahte sunucu: gerçek bir API gibi gecikir ve arada bir hata verir. Testlerde bu dosya taklit edilir.
// Bu dosyayı değiştirmenize gerek yok.
import { team, type Member } from '../../../shared/team';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Favoriyi kaydeder. 800 ms sürer, beş istekten biri hata verir. */
export async function saveFavorite(id: string, isFavorite: boolean): Promise<void> {
  await wait(800);
  if (Math.random() < 0.2) throw new Error(`${id} için favori (${isFavorite}) kaydedilemedi`);
}

/** Üyenin ayrıntılarını getirir. 400–1200 ms arası sürer: hızlı tıklayınca cevaplar sırasız gelebilir. */
export async function fetchMemberDetail(id: string): Promise<Member> {
  await wait(400 + Math.random() * 800);
  const member = team.find((candidate) => candidate.id === id);
  if (!member) throw new Error(`${id} bulunamadı`);
  return member;
}
