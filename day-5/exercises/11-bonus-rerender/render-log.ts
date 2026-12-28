// Testler ve ekrandaki sayaçlar her bileşenin kaç kez render edildiğini ve kaç kez sıfırdan kurulduğunu
// buradan okur. Bu dosyayı değiştirmenize gerek yok.
export const renderCounts = new Map<string, number>();
export const mountCounts = new Map<string, number>();

/** Counts one render and returns the new total, so a component can show it on screen. */
export function logRender(id: string): number {
  const count = (renderCounts.get(id) ?? 0) + 1;
  renderCounts.set(id, count);
  return count;
}

export function logMount(id: string) {
  mountCounts.set(id, (mountCounts.get(id) ?? 0) + 1);
}

export function resetCounts() {
  renderCounts.clear();
  mountCounts.clear();
}
