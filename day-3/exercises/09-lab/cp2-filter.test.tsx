import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { DEPARTMENTS, team } from '../../shared/team';
import { renderDirectory } from './test-utils';

const cards = () => screen.queryAllByRole('article');

describe('Kontrol noktası 2: departman sekmeleri', () => {
  it('"Tümü" ve her departman için bir sekme var, select yok', () => {
    renderDirectory();
    const list = screen.getByRole('tablist', { name: 'Departman' });
    expect(
      within(list)
        .getAllByRole('tab')
        .map((tab) => tab.textContent),
    ).toEqual(['Tümü', ...DEPARTMENTS]);
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
  });

  it('başta "Tümü" seçili ve herkes listede', () => {
    renderDirectory();
    expect(screen.getByRole('tab', { name: 'Tümü' })).toHaveAttribute('aria-selected', 'true');
    expect(cards()).toHaveLength(team.length);
  });

  it('bir departman sekmesi yalnızca o departmandakileri gösterir', async () => {
    renderDirectory();
    await userEvent.click(screen.getByRole('tab', { name: 'Backend' }));
    const backend = team.filter((member) => member.department === 'Backend');
    expect(screen.getByRole('tab', { name: 'Backend' })).toHaveAttribute('aria-selected', 'true');
    expect(cards()).toHaveLength(backend.length);
    expect(screen.getByRole('status')).toHaveTextContent(`${backend.length} kişi`);
  });

  it('liste seçili sekmenin panelinde', async () => {
    renderDirectory();
    await userEvent.click(screen.getByRole('tab', { name: 'Mobil' }));
    const panel = screen.getByRole('tabpanel', { name: 'Mobil' });
    expect(within(panel).getAllByRole('article').length).toBeGreaterThan(0);
  });
});
