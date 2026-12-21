import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderDirectory } from './test-utils';

const card = (name: string) => screen.getByRole('article', { name });
const detail = () => screen.getByRole('region', { name: 'Seçili üye' });

describe('Kontrol noktası 4: favoriler Context’te', () => {
  it('kartta yıldıza basınca başlıkta favori sayısı görünür', async () => {
    renderDirectory();
    expect(screen.queryByText(/favori$/)).not.toBeInTheDocument();
    await userEvent.click(within(card('Ayşe Yılmaz')).getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    expect(screen.getByText('1 favori')).toBeInTheDocument();
  });

  it('detay panelinde favori butonu var ve kartla aynı durumu gösterir', async () => {
    renderDirectory();
    await userEvent.click(within(card('Ayşe Yılmaz')).getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz' }));
    const button = within(detail()).getByRole('button', { name: 'Favorilerden çıkar' });
    expect(button).toHaveAttribute('aria-pressed', 'true');
  });

  it('detay panelinden favoriye alınca kartın yıldızı da dolar', async () => {
    renderDirectory();
    await userEvent.click(screen.getByRole('button', { name: 'Mehmet Demir' }));
    await userEvent.click(within(detail()).getByRole('button', { name: 'Favorilere ekle' }));
    expect(within(card('Mehmet Demir')).getByRole('button', { name: 'Mehmet Demir favori' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByText('1 favori')).toBeInTheDocument();
  });

  it('favoriler sekme değişince kaybolmaz', async () => {
    renderDirectory();
    await userEvent.click(within(card('Ayşe Yılmaz')).getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    await userEvent.click(screen.getByRole('tab', { name: 'Backend' }));
    await userEvent.click(screen.getByRole('tab', { name: 'Tümü' }));
    expect(within(card('Ayşe Yılmaz')).getByRole('button', { name: 'Ayşe Yılmaz favori' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByText('1 favori')).toBeInTheDocument();
  });
});
