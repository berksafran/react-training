import type { Department, Member } from '../../shared/team';

// Sayfaların API ile konuştuğu tek yer. Sayfa “üyeleri getir” der, adresi, hatayı ve tipi bu katman bilir.
// Adres ortam değişkeninden: NEXT_PUBLIC_ ile başlamadığı için yalnızca sunucuda okunur, tarayıcıya gitmez.
const baseUrl = () => process.env.API_URL ?? 'http://127.0.0.1:4000';

/** Sahte API'nin hata yanıtı. Örnek: { "error": "Üye bulunamadı: m99" } */
export type ApiErrorBody = {
  error: string;
};

/** Servis katmanının fırlattığı hata: HTTP durumunu ve API'nin mesajını taşır. */
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// TODO 1: Departman verilirse yalnızca o departmanı isteyin: /api/members?department=Tasarım
//         Türkçe harfler adreste kodlanmalı. Elle birleştirmek yerine URLSearchParams kullanın.
// TODO 2: Yanıt başarısızsa (response.ok false) API'nin mesajıyla bir ApiError fırlatın.
//         Hata gövdesi ApiErrorBody biçiminde.

export async function getMembers(_department?: Department): Promise<Member[]> {
  const response = await fetch(`${baseUrl()}/api/members`);
  return response.json();
}

// TODO 3: Tek bir üye: /api/members/m01
//         404 bir arıza değil, “böyle biri yok” demek: null döndürün. Diğer hatalarda yine ApiError.

export async function getMember(_id: string): Promise<Member | null> {
  return null;
}
