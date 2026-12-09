import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { SearchField } from './SearchField';
import { TeamToolbar } from './TeamToolbar';

describe('SearchField', () => {
  it('etiket input’a bağlıdır: etikete tıklayınca input odaklanır', async () => {
    render(<SearchField label="İsimle ara" />);
    const input = screen.getByLabelText('İsimle ara');
    expect(input).toHaveAttribute('type', 'search');
    await userEvent.click(screen.getByText('İsimle ara'));
    expect(input).toHaveFocus();
  });

  it('ref’i gerçek input elementine bağlar', () => {
    const ref = createRef<HTMLInputElement>();
    render(<SearchField label="İsimle ara" ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current).toBe(screen.getByLabelText('İsimle ara'));
  });

  it('diğer input prop’larını input’a iletir', () => {
    render(<SearchField label="İsimle ara" placeholder="Örn. Ayşe" name="query" />);
    expect(screen.getByLabelText('İsimle ara')).toHaveAttribute('placeholder', 'Örn. Ayşe');
    expect(screen.getByLabelText('İsimle ara')).toHaveAttribute('name', 'query');
  });
});

describe('TeamToolbar', () => {
  it('yazılan metni onSearch’e verir', async () => {
    const onSearch = vi.fn();
    render(<TeamToolbar onSearch={onSearch} />);
    await userEvent.type(screen.getByLabelText('İsimle ara'), 'ayşe');
    expect(onSearch).toHaveBeenLastCalledWith('ayşe');
  });

  it('"Temizle" metni siler, onSearch’ü boş metinle çağırır ve odağı input’a geri verir', async () => {
    const onSearch = vi.fn();
    render(<TeamToolbar onSearch={onSearch} />);
    const input = screen.getByLabelText('İsimle ara');
    await userEvent.type(input, 'ayşe');
    await userEvent.click(screen.getByRole('button', { name: 'Temizle' }));
    expect(input).toHaveValue('');
    expect(onSearch).toHaveBeenLastCalledWith('');
    expect(input).toHaveFocus();
  });

  it('yalnızca klavyeyle de kullanılabilir: Tab ile butona gelip Enter’a basmak', async () => {
    render(<TeamToolbar onSearch={() => {}} />);
    const input = screen.getByLabelText('İsimle ara');
    await userEvent.type(input, 'ayşe');
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Temizle' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(input).toHaveValue('');
    expect(input).toHaveFocus();
  });
});
