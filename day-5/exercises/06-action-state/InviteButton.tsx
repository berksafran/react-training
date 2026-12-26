import { useState } from 'react';

type InviteButtonProps = {
  email: string;
  /** Davet e-postasını gönderir. Sunucu hata verirse Promise reddedilir. */
  sendInvite: (email: string) => Promise<void>;
};

/**
 * Hata bildirimleri:
 * - "Düğmeye iki kez basınca iki davet gidiyor."
 * - "Bir kez hata alınca, sonraki gönderim başarılı olsa da hata yazısı ekranda kalıyor."
 * - "Gönderirken hiçbir şey olmuyor gibi görünüyor."
 *
 * Üç ayrı state, her biri elle güncelleniyor ve birbirini unutuyor.
 *
 * TODO: useActionState ile tek bir işlem fonksiyonu yazın: bir önceki durumu alıp yeni durumu döndürsün
 * ({ sent, error }). Düğmeye basınca işlemi startTransition içinde çağırın. Bekleme durumu useActionState'in
 * üçüncü değeri: beklerken düğme devre dışı kalsın ve "Gönderiliyor…" yazsın.
 */
export function InviteButton({ email, sendInvite }: InviteButtonProps) {
  const [sent, setSent] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const send = async () => {
    try {
      await sendInvite(email);
      setSent(sent + 1);
    } catch {
      setError('Davet gönderilemedi.');
    }
  };

  return (
    <div>
      <button type="button" onClick={send}>
        Davet gönder
      </button>
      {sent > 0 && <p role="status">{sent} davet gönderildi</p>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
