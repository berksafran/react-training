// solution: written by hand
// Bu alıştırmanın çözümü bileşen değil, testin kendisi. Bileşen alıştırma klasöründeki TeamFilter.tsx.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { team } from '../../../shared/team';
import { TeamFilter } from '../TeamFilter';

describe('TeamFilter', () => {
  it('ilk açılışta bütün ekibi listeler', () => {
    render(<TeamFilter members={team} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(team.length);
  });

  it('isim yazınca listeyi süzer', async () => {
    const user = userEvent.setup();
    render(<TeamFilter members={team} />);
    await user.type(screen.getByRole('searchbox', { name: 'İsimle ara' }), 'ayşe');
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Ayşe Yılmaz']);
  });

  it('kaç kişi bulunduğunu söyler', async () => {
    const user = userEvent.setup();
    render(<TeamFilter members={team} />);
    expect(screen.getByRole('status')).toHaveTextContent(`${team.length} kişi`);
    await user.type(screen.getByRole('searchbox', { name: 'İsimle ara' }), 'ayşe');
    expect(screen.getByRole('status')).toHaveTextContent('1 kişi');
  });

  it('kimse eşleşmezse boş durumu gösterir ve liste kaybolur', async () => {
    const user = userEvent.setup();
    render(<TeamFilter members={team} />);
    await user.type(screen.getByRole('searchbox', { name: 'İsimle ara' }), 'xyz');
    expect(screen.getByText('Aramanızla eşleşen kimse yok.')).toBeInTheDocument();
    expect(screen.queryByRole('list', { name: 'Ekip' })).not.toBeInTheDocument();
  });

  it('"Aramayı temizle" bütün ekibi geri getirir', async () => {
    const user = userEvent.setup();
    render(<TeamFilter members={team} />);
    const search = screen.getByRole('searchbox', { name: 'İsimle ara' });
    await user.type(search, 'xyz');
    await user.click(screen.getByRole('button', { name: 'Aramayı temizle' }));
    expect(search).toHaveValue('');
    expect(screen.getAllByRole('listitem')).toHaveLength(team.length);
  });
});
