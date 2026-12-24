import { render } from '@testing-library/react';
import { team } from '../../../shared/team';
import { FavoritesProvider } from './FavoritesContext';
import { TeamDirectory } from './TeamDirectory';

/** The directory as main.tsx renders it: inside FavoritesProvider, with the whole team. */
export function renderDirectory() {
  return render(
    <FavoritesProvider>
      <TeamDirectory members={team} />
    </FavoritesProvider>,
  );
}
