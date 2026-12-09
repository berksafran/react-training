import type { RequestState } from '../../shared/request';
import type { Member } from '../../shared/team';

type RequestViewProps = {
  state: RequestState<Member[]>;
  onRetry: () => void;
};

/**
 * TODO: her durum için bir görünüm.
 * - idle: hiçbir şey
 * - loading: <p role="status">Yükleniyor…</p>
 * - error: mesajı ve onRetry'ı çağıran bir "Tekrar dene" butonu olan role="alert" kutusu
 * - success ve liste boş: "Henüz ekip üyesi yok."
 * - success ve kişiler var: her kişinin adı için bir <li> (key unutulmadan)
 * 1. gündeki gibi `never` kontrolü olan bir switch ile: yeni bir durum unutulamaz.
 */
export function RequestView({ state }: RequestViewProps) {
  if (state.status === 'success') {
    return <ul>{state.data.length}</ul>;
  }
  return null;
}
