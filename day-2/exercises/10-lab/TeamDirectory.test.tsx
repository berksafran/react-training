import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { team } from '../../shared/team';
import { TeamDirectory } from './TeamDirectory';

const cards = () => screen.queryAllByRole('article');
const cardNames = () => cards().map((card) => within(card).getByRole('heading').textContent);

afterEach(() => vi.restoreAllMocks());

describe('liste', () => {
  // Bilerek dosyanın ilk testi: React her key uyarısını bir çalıştırmada yalnızca bir kez basar.
  it('key uyarısı vermez', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<TeamDirectory members={team} />);
    expect(error.mock.calls.flat().join(' ')).not.toMatch(/unique "key" prop/);
  });

  it('her kişi için adıyla adlandırılmış bir kart çizer', () => {
    render(<TeamDirectory members={team} />);
    expect(cards()).toHaveLength(20);
    expect(screen.getByRole('article', { name: 'Ayşe Yılmaz' })).toBeInTheDocument();
  });

  it('kartta unvan ve MotifUI ile çizilmiş departman etiketi vardır', () => {
    render(<TeamDirectory members={team} />);
    const card = screen.getByRole('article', { name: 'Ayşe Yılmaz' });
    expect(within(card).getByText('Kıdemli Frontend Geliştirici')).toBeInTheDocument();
    expect(within(card).getByText('Frontend').closest('.mtf-Chip')).toBeInTheDocument();
  });

  it('kaç kişi gösterildiğini yazar', () => {
    render(<TeamDirectory members={team} />);
    expect(screen.getByRole('status')).toHaveTextContent('20 kişi');
  });
});

describe('filtreler', () => {
  it('isimle arar, Türkçe harflere duyarlıdır', async () => {
    render(<TeamDirectory members={team} />);
    await userEvent.type(screen.getByLabelText('İsimle ara'), 'ilk');
    expect(cardNames()).toEqual(['İlker Öztürk']);
    expect(screen.getByRole('status')).toHaveTextContent('1 kişi');
  });

  it('departmana göre süzer', async () => {
    render(<TeamDirectory members={team} />);
    await userEvent.selectOptions(screen.getByLabelText('Departman'), 'Tasarım');
    expect(cardNames()).toEqual(['Zeynep Kaya', 'Özge Çelik', 'Gizem Kurt']);
  });

  it('kimse kalmazsa boş durumu gösterir, "Filtreleri temizle" her şeyi geri getirir', async () => {
    render(<TeamDirectory members={team} />);
    await userEvent.selectOptions(screen.getByLabelText('Departman'), 'Mobil');
    await userEvent.type(screen.getByLabelText('İsimle ara'), 'ayşe');
    expect(cards()).toHaveLength(0);
    expect(screen.getByText('Aramanızla eşleşen kimse yok.')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Filtreleri temizle' }));
    expect(cards()).toHaveLength(20);
    expect(screen.getByLabelText('İsimle ara')).toHaveValue('');
    expect(screen.getByLabelText('Departman')).toHaveValue('Tümü');
  });
});

describe('seçim', () => {
  it('bir kişinin adına tıklayınca ayrıntıları gösterir', async () => {
    render(<TeamDirectory members={team} />);
    const detail = screen.getByRole('region', { name: 'Seçili üye' });
    expect(detail).toHaveTextContent('Ayrıntılarını görmek için bir kişinin adına tıklayın.');

    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz' }));
    expect(within(detail).getByRole('heading', { name: 'Ayşe Yılmaz' })).toBeInTheDocument();
    expect(within(detail).getByRole('link', { name: 'ayse.yilmaz@example.com' })).toBeInTheDocument();
  });

  it('yalnızca klavyeyle de seçilebilir', async () => {
    render(<TeamDirectory members={team} />);
    screen.getByRole('button', { name: 'Mehmet Demir' }).focus();
    await userEvent.keyboard('{Enter}');
    const detail = screen.getByRole('region', { name: 'Seçili üye' });
    expect(within(detail).getByRole('heading', { name: 'Mehmet Demir' })).toBeInTheDocument();
  });

  it('seçili kişinin butonu basılı görünür', async () => {
    render(<TeamDirectory members={team} />);
    const button = screen.getByRole('button', { name: 'Ayşe Yılmaz' });
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Mehmet Demir' })).toHaveAttribute('aria-pressed', 'false');
  });
});

describe('favoriler', () => {
  it('favori yokken sayı yazmaz, favori ekleyince sayar', async () => {
    render(<TeamDirectory members={team} />);
    expect(screen.queryByText(/favori$/)).not.toBeInTheDocument();
    expect(screen.queryByText('0')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    await userEvent.click(screen.getByRole('button', { name: 'Mehmet Demir favori' }));
    expect(screen.getByText('2 favori')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('filtre değişince favoriler kaybolmaz', async () => {
    render(<TeamDirectory members={team} />);
    await userEvent.click(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' }));
    await userEvent.type(screen.getByLabelText('İsimle ara'), 'mehmet');
    await userEvent.clear(screen.getByLabelText('İsimle ara'));
    expect(screen.getByRole('button', { name: 'Ayşe Yılmaz favori' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('1 favori')).toBeInTheDocument();
  });
});
