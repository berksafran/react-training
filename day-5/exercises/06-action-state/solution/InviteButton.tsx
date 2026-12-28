import { startTransition, useActionState } from 'react';

type InviteButtonProps = {
  email: string;
  /** Davet e-postasını gönderir. Sunucu hata verirse Promise reddedilir. */
  sendInvite: (email: string) => Promise<void>;
};

type InviteState = { sent: number; error: string | null };

export function InviteButton({ email, sendInvite }: InviteButtonProps) {
  // Tek işlem, tek durum: her sonuç bir önceki durumdan hesaplanıyor, hata ve sayı birlikte güncelleniyor.
  const [state, sendAction, isPending] = useActionState(
    async (previous: InviteState): Promise<InviteState> => {
      try {
        await sendInvite(email);
        return { sent: previous.sent + 1, error: null };
      } catch {
        return { ...previous, error: 'Davet gönderilemedi.' };
      }
    },
    { sent: 0, error: null },
  );

  return (
    <div>
      {/* Form dışında çağrılan bir işlem transition içinde başlatılır. */}
      <button type="button" disabled={isPending} onClick={() => startTransition(() => sendAction())}>
        {isPending ? 'Gönderiliyor…' : 'Davet gönder'}
      </button>
      {state.sent > 0 && <p role="status">{state.sent} davet gönderildi</p>}
      {state.error && <p role="alert">{state.error}</p>}
    </div>
  );
}
