/**
 * JSON'u getirir, ama `ms` milisaniye sonra adı 'TimeoutError' olan bir Error ile vazgeçer.
 * AbortController (ya da AbortSignal.timeout) ile.
 */
export async function fetchWithTimeout(url: string, ms: number): Promise<unknown> {
  throw new Error('TODO: fetchWithTimeout');
}
