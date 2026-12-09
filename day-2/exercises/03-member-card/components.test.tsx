import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { team, type Member } from '../../shared/team';
import { MemberCard } from './MemberCard';
import { Panel } from './Panel';
import { QuickSearch } from './QuickSearch';

const ayse = team.find((m) => m.id === 'm01') as Member;

describe('MemberCard', () => {
  it('kartı kişinin adıyla adlandırır', () => {
    render(<MemberCard member={ayse} onSelect={() => {}} />);
    expect(screen.getByRole('article', { name: 'Ayşe Yılmaz' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Ayşe Yılmaz' })).toBeInTheDocument();
  });

  it('"Profili aç" onSelect’i kişinin id’siyle çağırır', async () => {
    const onSelect = vi.fn();
    render(<MemberCard member={ayse} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button', { name: 'Profili aç' }));
    expect(onSelect).toHaveBeenCalledExactlyOnceWith('m01');
  });

  it('verilen children’ı kartın içinde gösterir', () => {
    render(
      <MemberCard member={ayse} onSelect={() => {}}>
        <button type="button">Favorilere ekle</button>
      </MemberCard>,
    );
    const card = screen.getByRole('article', { name: 'Ayşe Yılmaz' });
    expect(within(card).getByRole('button', { name: 'Favorilere ekle' })).toBeInTheDocument();
  });
});

describe('Panel', () => {
  it('başlığı, ikonu ve içeriği gösterir', () => {
    render(
      <Panel title="Ekip" icon={<span data-testid="icon">★</span>}>
        <p>20 kişi</p>
      </Panel>,
    );
    const panel = screen.getByRole('region', { name: 'Ekip' });
    expect(within(panel).getByRole('heading', { name: 'Ekip' })).toBeInTheDocument();
    expect(within(panel).getByTestId('icon')).toBeInTheDocument();
    expect(within(panel).getByText('20 kişi')).toBeInTheDocument();
  });
});

describe('QuickSearch', () => {
  it('Enter’a basınca boşlukları kırpılmış metinle onSearch’ü çağırır', async () => {
    const onSearch = vi.fn();
    render(<QuickSearch onSearch={onSearch} />);
    await userEvent.type(screen.getByLabelText('Hızlı arama'), '  Ayşe  {Enter}');
    expect(onSearch).toHaveBeenCalledExactlyOnceWith('Ayşe');
  });

  it('tarayıcının formu gönderip sayfayı yenilemesini engeller', () => {
    render(<QuickSearch onSearch={() => {}} />);
    // Handler preventDefault() çağırdıysa fireEvent false döndürür.
    expect(fireEvent.submit(screen.getByRole('search'))).toBe(false);
  });
});
