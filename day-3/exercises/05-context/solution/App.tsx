import type { Member } from '../../../shared/team';
import { FavoritesProvider } from './FavoritesContext';
import { Layout } from './Layout';

export function App({ members }: { members: Member[] }) {
  return (
    <FavoritesProvider>
      <Layout members={members} />
    </FavoritesProvider>
  );
}
