import { act, render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { team, type Member } from '../../shared/team';
import { CompactSwitch } from './CompactSwitch';
import { MemberDetails } from './MemberDetails';
import { useToggle } from './useToggle';

describe('useToggle', () => {
  it('varsayılan olarak false ile başlar', () => {
    const { result } = renderHook(() => useToggle());
    expect(result.current[0]).toBe(false);
  });

  it('verilen başlangıç değerini kullanır', () => {
    const { result } = renderHook(() => useToggle(true));
    expect(result.current[0]).toBe(true);
  });

  it('ikinci eleman değeri her çağrıda tersine çevirir', () => {
    const { result } = renderHook(() => useToggle());
    act(() => result.current[1]());
    expect(result.current[0]).toBe(true);
    act(() => result.current[1]());
    expect(result.current[0]).toBe(false);
  });

  it('aynı olay içinde iki kez çağrılınca başa döner', () => {
    const { result } = renderHook(() => useToggle());
    act(() => {
      result.current[1]();
      result.current[1]();
    });
    expect(result.current[0]).toBe(false);
  });
});

describe('hook’u kullanan bileşenler', () => {
  const ayse = team.find((member) => member.id === 'm01') as Member;

  it('MemberDetails yetenekleri açıp kapatır', async () => {
    render(<MemberDetails member={ayse} />);
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Detayları göster' }));
    expect(screen.getByRole('list', { name: 'Ayşe Yılmaz yetenekleri' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Detayları gizle' }));
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('CompactSwitch açık başlar ve tıklanınca kapanır', async () => {
    render(<CompactSwitch />);
    const toggle = screen.getByRole('switch', { name: 'Kompakt görünüm' });
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'false');
  });
});
