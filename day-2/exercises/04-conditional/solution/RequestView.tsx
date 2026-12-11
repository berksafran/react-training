import type { RequestState } from '../../../shared/request';
import type { Member } from '../../../shared/team';

type RequestViewProps = {
  state: RequestState<Member[]>;
  onRetry: () => void;
};

export function RequestView({ state, onRetry }: RequestViewProps) {
  switch (state.status) {
    case 'idle':
      return null;
    case 'loading':
      return <p role="status">Yükleniyor…</p>;
    case 'error':
      return (
        <div role="alert">
          <p>{state.message}</p>
          <button type="button" onClick={onRetry}>
            Tekrar dene
          </button>
        </div>
      );
    case 'success':
      return state.data.length === 0 ? (
        <p className="empty">Henüz ekip üyesi yok.</p>
      ) : (
        <ul>
          {state.data.map((member) => (
            <li key={member.id}>{member.name}</li>
          ))}
        </ul>
      );
    default: {
      // Burada case'i olmayan yeni bir durum boş bir ekran değil, derleme hatası olur.
      const unhandled: never = state;
      return unhandled;
    }
  }
}
