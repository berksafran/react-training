/**
 * `fn`'in debounce edilmiş bir sürümünü döndürür: birbirine `ms`'den yakın çağrılar teke iner,
 * o da son çağrıdan `ms` sonra, son argümanlarla çalışır. Bir closure üzerine kurulu.
 */
export function debounce<Args extends unknown[]>(fn: (...args: Args) => void, ms: number): (...args: Args) => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
