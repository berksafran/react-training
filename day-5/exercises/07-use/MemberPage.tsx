import type { Member } from '../../shared/team';
import { MemberPanel } from './MemberPanel';

/**
 * TODO: MemberPanel'i iki sınırla sarın. Dışta ErrorBoundary: Promise reddedilirse
 * <p role="alert">Üye yüklenemedi.</p> göstersin. İçte Suspense: Promise beklenirken
 * <p>Yükleniyor…</p> göstersin.
 */
export function MemberPage({ memberPromise }: { memberPromise: Promise<Member> }) {
  return (
    <section aria-label="Üye">
      <MemberPanel memberPromise={memberPromise} />
    </section>
  );
}
