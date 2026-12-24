import type { Member } from '../../../shared/team';
import { Header } from './Header';
import { MemberList } from './MemberList';

export function Layout({ members }: { members: Member[] }) {
  return (
    <div>
      <Header />
      <main>
        <MemberList members={members} />
      </main>
    </div>
  );
}
