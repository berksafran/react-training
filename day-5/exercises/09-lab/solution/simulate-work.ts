// Gerçek uygulamada bir kart avatar, etiketler ve menüyle pahalı bir bileşen. Bu fonksiyon o maliyeti
// tarayıcıda taklit eder: Profiler'da kartların süresini görürsünüz. Testlerde beklemez, yalnızca sayar.
// Bu dosyayı değiştirmenize gerek yok.

/** Testler her kartın kaç kez render edildiğini buradan okur. */
export const renderCounts = new Map<string, number>();

const COST_MS = 6;

export function simulateWork(id: string) {
  renderCounts.set(id, (renderCounts.get(id) ?? 0) + 1);
  if (import.meta.env.MODE === 'test') return;
  const end = performance.now() + COST_MS;
  while (performance.now() < end) {
    // Yavaş bir kartın render süresi.
  }
}
