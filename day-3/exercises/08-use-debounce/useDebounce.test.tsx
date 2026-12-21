import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DebouncedSearch } from './DebouncedSearch';
import { useDebounce } from './useDebounce';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe('useDebounce', () => {
  it('ilk değeri hemen döndürür', () => {
    const { result } = renderHook(() => useDebounce('ay', 300));
    expect(result.current).toBe('ay');
  });

  it('değer değişince süre dolana kadar eski değeri döndürür', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), { initialProps: { value: 'a' } });
    rerender({ value: 'ay' });
    expect(result.current).toBe('a');
    wait(299);
    expect(result.current).toBe('a');
    wait(1);
    expect(result.current).toBe('ay');
  });

  it('süre dolmadan gelen her yeni değer sayacı baştan başlatır', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), { initialProps: { value: 'a' } });
    rerender({ value: 'ay' });
    wait(200);
    rerender({ value: 'ayş' });
    wait(200);
    expect(result.current).toBe('a');
    wait(100);
    expect(result.current).toBe('ayş');
  });

  it('bileşen kalkınca zamanlayıcıyı temizler', () => {
    const { rerender, unmount } = renderHook(({ value }) => useDebounce(value, 300), {
      initialProps: { value: 'a' },
    });
    rerender({ value: 'ay' });
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('DebouncedSearch', () => {
  it('hızlı yazılan bir kelime için tek bir arama yapar', () => {
    const onSearch = vi.fn();
    render(<DebouncedSearch onSearch={onSearch} />);
    const input = screen.getByRole('searchbox', { name: 'İsimle ara' });

    // Four keystrokes 50 ms apart, faster than the 300 ms debounce.
    for (const value of ['a', 'ay', 'ayş', 'ayşe']) {
      fireEvent.change(input, { target: { value } });
      wait(50);
    }
    expect(onSearch).not.toHaveBeenCalled();

    wait(300);
    expect(onSearch.mock.calls).toEqual([['ayşe']]);
  });
});
