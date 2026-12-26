'use client';

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

// error, kayıt servisine gönderilmek için var; kullanıcıya teknik ayrıntı göstermiyoruz.
export default function MembersError({ retry }: ErrorPageProps) {
  return (
    <section role="alert">
      <h1>Ekip yüklenemedi</h1>
      <p>Sunucuya şu an ulaşamıyoruz. Biraz sonra yeniden deneyin.</p>
      <button type="button" onClick={() => retry()}>
        Tekrar dene
      </button>
    </section>
  );
}
