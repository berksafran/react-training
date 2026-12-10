/**
 * JSON'u getirir, ama `ms` milisaniye sonra adı 'TimeoutError' olan bir Error ile vazgeçer.
 */
export async function fetchWithTimeout(url: string, ms: number): Promise<unknown> {
  // AbortSignal.timeout, adı 'TimeoutError' olan bir DOMException ile iptal eder.
  const response = await fetch(url, { signal: AbortSignal.timeout(ms) });
  return response.json();
}
