// Fonksiyon gövdeleri hazır. Her adımda any yerine tip parametresi kullanarak tip bilgisini koruyalım.
// Adımlar kolaydan zora doğru ilerliyor.

// 1. Aldığı değeri olduğu gibi döndürür. Girdi ve dönüş tipi aynı olsun. Tek tip parametre yeter.
export function identity(value: any): any {
  return value;
}

// 2. İlk elemanı, dizi boşsa undefined döndürür. Slayttaki örneği uygulayalım.
export function first(items: readonly any[]): any {
  return items[0];
}

// 3. İki farklı değeri çift olarak döndürür. İki değerin tipi birbirinden bağımsız olduğu için iki tip parametre gerekir.
export function pair(left: any, right: any): [any, any] {
  return [left, right];
}

// 4. Slayttaki ApiResponse tipini uygulayalım. data alanı bir tip parametresi alsın.
export type ApiResponse = {
  data: any;
  fetchedAt: string;
};

// 5. Veriyi ve zaman bilgisini paketler. Verinin tipini ApiResponse üzerinden koruyalım.
export function makeResponse(data: any, fetchedAt: string): ApiResponse {
  return { data, fetchedAt };
}

// 6. Kayıtlar arasından id'si eşleşeni bulur. Her kayıtta id: string olmak zorunda, ama dönüş tipi kaydın kendi tipi kalmalı.
// İpucu: T extends { id: string }
export function findById(items: readonly any[], id: string): any {
  return items.find((item) => item.id === id);
}

// 7. Nesneden verilen anahtarın değerini okur. Dönüş tipi o anahtarın gerçek tipi olsun, anahtar yalnızca nesnede olan bir alan olabilsin.
// İpucu: K extends keyof T, dönüş T[K]
export function getProperty(obj: any, key: any): any {
  return obj[key];
}
