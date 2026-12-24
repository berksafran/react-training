// Effect'e gerek yok: tam ad props'tan her render'da hesaplanır, ekranda hiçbir zaman eski değer kalmaz.
export function FullName({ first, last }: { first: string; last: string }) {
  return <h2>{`${first} ${last}`}</h2>;
}
