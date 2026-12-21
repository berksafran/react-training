import { Profiler, type ReactNode } from 'react';
import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Clock } from './Clock';
import { FavoritesTitle } from './FavoritesTitle';
import { FullName } from './FullName';
import { SearchLogger } from './SearchLogger';

afterEach(() => vi.useRealTimers());

describe('FavoritesTitle', () => {
  it('sayı değişince sekme başlığını günceller', () => {
    const { rerender } = render(<FavoritesTitle count={0} />);
    expect(document.title).toBe('0 favori · Ekip Dizini');
    rerender(<FavoritesTitle count={3} />);
    expect(document.title).toBe('3 favori · Ekip Dizini');
  });
});

describe('Clock', () => {
  it('her saniye yenilenir', () => {
    vi.useFakeTimers({ now: new Date(2026, 11, 22, 9, 0, 0) });
    render(<Clock />);
    expect(screen.getByText('09:00:00')).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByText('09:00:01')).toBeInTheDocument();
  });

  it('ekrandan kalkınca zamanlayıcıyı durdurur', () => {
    vi.useFakeTimers();
    const { unmount } = render(<Clock />);
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('FullName', () => {
  it('her değişiklikte tek render ile doğru adı gösterir', () => {
    let commits = 0;
    const counted = (node: ReactNode) => (
      <Profiler id="name" onRender={() => (commits += 1)}>
        {node}
      </Profiler>
    );
    const { rerender } = render(counted(<FullName first="Ayşe" last="Yılmaz" />));
    expect(screen.getByRole('heading')).toHaveTextContent('Ayşe Yılmaz');
    expect(commits).toBe(1);

    rerender(counted(<FullName first="Ayşe" last="Kaya" />));
    expect(screen.getByRole('heading')).toHaveTextContent('Ayşe Kaya');
    expect(commits).toBe(2);
  });
});

describe('SearchLogger', () => {
  it('arama değişince güncel departmanla kayıt atar', () => {
    const onSearch = vi.fn();
    const { rerender } = render(<SearchLogger query="" department="Tümü" onSearch={onSearch} />);
    rerender(<SearchLogger query="ay" department="Tümü" onSearch={onSearch} />);
    expect(onSearch).toHaveBeenLastCalledWith('ay', 'Tümü');
  });

  it('yalnızca departman değişince kayıt atmaz', () => {
    const onSearch = vi.fn();
    const { rerender } = render(<SearchLogger query="ay" department="Tümü" onSearch={onSearch} />);
    expect(onSearch).toHaveBeenCalledTimes(1);
    rerender(<SearchLogger query="ay" department="Frontend" onSearch={onSearch} />);
    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it('departman değiştikten sonraki aramada yeni departmanı kaydeder', () => {
    const onSearch = vi.fn();
    const { rerender } = render(<SearchLogger query="ay" department="Tümü" onSearch={onSearch} />);
    rerender(<SearchLogger query="ay" department="Frontend" onSearch={onSearch} />);
    rerender(<SearchLogger query="ayş" department="Frontend" onSearch={onSearch} />);
    expect(onSearch).toHaveBeenLastCalledWith('ayş', 'Frontend');
  });

  it('üst bileşen her render’da yeni bir onSearch verse de fazladan kayıt atmaz', () => {
    const calls: string[] = [];
    const { rerender } = render(<SearchLogger query="ay" department="Tümü" onSearch={(q) => calls.push(q)} />);
    rerender(<SearchLogger query="ay" department="Tümü" onSearch={(q) => calls.push(q)} />);
    expect(calls).toEqual(['ay']);
  });
});
