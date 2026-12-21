import type { Member } from '../../shared/team';
import { Header } from './Header';
import { MemberList } from './MemberList';

type LayoutProps = {
  members: Member[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
};

export function Layout({ members, favoriteIds, onToggleFavorite }: LayoutProps) {
  return (
    <div>
      <Header favoriteCount={favoriteIds.length} />
      <main>
        <MemberList members={members} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      </main>
    </div>
  );
}
