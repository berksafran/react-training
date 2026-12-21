import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { team } from '../../shared/team';
import { renderDirectory } from './test-utils';

// Fake timers decide when 300 ms have passed. fireEvent instead of userEvent: userEvent waits on real
// timers between keystrokes and would hang here.
beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const search = () => screen.getByRole('searchbox', { name: 'İsimle ara' });
const type = (value: string) => fireEvent.change(search(), { target: { value } });
const cardNames = () => screen.queryAllByRole('article').map((card) => card.querySelector('h3')?.textContent);

describe('Kontrol noktası 3: gecikmeli arama', () => {
  it('yazılan metin input’ta hemen görünür', () => {
    renderDirectory();
    type('ilker');
    expect(search()).toHaveValue('ilker');
  });

  it('liste yazarken değil, 300 ms durduktan sonra süzülür', () => {
    renderDirectory();
    type('ilker');
    wait(299);
    expect(screen.getAllByRole('article')).toHaveLength(team.length);
    wait(1);
    expect(cardNames()).toEqual(['İlker Öztürk']);
    expect(screen.getByRole('status')).toHaveTextContent('1 kişi');
  });

  it('kimse eşleşmezse boş durum görünür, "Filtreleri temizle" aramayı ve sekmeyi sıfırlar', () => {
    renderDirectory();
    fireEvent.click(screen.getByRole('tab', { name: 'Tasarım' }));
    type('xyz');
    wait(300);
    expect(screen.getByText('Aramanızla eşleşen kimse yok.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Filtreleri temizle' }));
    wait(300);
    expect(search()).toHaveValue('');
    expect(screen.getByRole('tab', { name: 'Tümü' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(team.length);
  });
});
