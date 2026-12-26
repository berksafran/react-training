// Testler her satırın kaç kez render edildiğini buradan okur. Bu dosyayı değiştirmenize gerek yok.
export const renderCounts = new Map<string, number>();

export function logRender(id: string) {
  renderCounts.set(id, (renderCounts.get(id) ?? 0) + 1);
}
