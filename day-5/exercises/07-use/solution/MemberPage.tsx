import { Suspense } from 'react';
import type { Member } from '../../../shared/team';
import { ErrorBoundary } from './ErrorBoundary';
import { MemberPanel } from './MemberPanel';

export function MemberPage({ memberPromise }: { memberPromise: Promise<Member> }) {
  return (
    <section aria-label="Üye">
      <ErrorBoundary fallback={<p role="alert">Üye yüklenemedi.</p>}>
        <Suspense fallback={<p>Yükleniyor…</p>}>
          <MemberPanel memberPromise={memberPromise} />
        </Suspense>
      </ErrorBoundary>
    </section>
  );
}
