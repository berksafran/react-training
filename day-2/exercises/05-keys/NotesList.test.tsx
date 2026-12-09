import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { team } from '../../shared/team';
import { NotesList } from './NotesList';

const members = team.slice(0, 4); // Ayşe, Mehmet, Zeynep, Çağla

describe('NotesList', () => {
  it('sıralama değişince not aynı kişinin yanında kalır', async () => {
    render(<NotesList members={members} />);
    await userEvent.type(screen.getByLabelText('Ayşe Yılmaz için not'), 'Sunumu hazırlıyor');
    await userEvent.click(screen.getByRole('button', { name: 'Z → A' }));
    expect(screen.getByLabelText('Ayşe Yılmaz için not')).toHaveValue('Sunumu hazırlıyor');
    expect(screen.getByLabelText('Zeynep Kaya için not')).toHaveValue('');
  });

  it('bir satır kaldırılınca diğer notlar yerinde kalır', async () => {
    render(<NotesList members={members} />);
    await userEvent.type(screen.getByLabelText('Mehmet Demir için not'), 'İzinde');
    const [firstRemove] = screen.getAllByRole('button', { name: 'Kaldır' });
    await userEvent.click(firstRemove!); // ilk satırı, Ayşe'yi kaldırır
    expect(screen.queryByLabelText('Ayşe Yılmaz için not')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Mehmet Demir için not')).toHaveValue('İzinde');
  });

  it('Türkçe alfabeye göre sıralar', async () => {
    render(<NotesList members={members} />);
    const names = () => screen.getAllByRole('listitem').map((li) => li.querySelector('span')?.textContent);
    expect(names()).toEqual(['Ayşe Yılmaz', 'Çağla Şahin', 'Mehmet Demir', 'Zeynep Kaya']);
    await userEvent.click(screen.getByRole('button', { name: 'Z → A' }));
    expect(names()).toEqual(['Zeynep Kaya', 'Mehmet Demir', 'Çağla Şahin', 'Ayşe Yılmaz']);
  });
});
