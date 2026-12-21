import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ClickCounter } from './ClickCounter';
import { Stepper } from './Stepper';
import { Stopwatch } from './Stopwatch';

describe('ClickCounter', () => {
  it('her tıklamada sayıyı ekranda bir artırır', async () => {
    render(<ClickCounter />);
    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('0 tıklama');

    await userEvent.click(button);
    await userEvent.click(button);
    await userEvent.click(button);
    expect(button).toHaveTextContent('3 tıklama');
  });
});

describe('Stepper', () => {
  it('+1 sayıyı bir artırır', async () => {
    render(<Stepper />);
    await userEvent.click(screen.getByRole('button', { name: '+1' }));
    expect(screen.getByRole('status')).toHaveTextContent('Sayaç: 1');
  });

  it('+3 sayıyı üç artırır', async () => {
    render(<Stepper />);
    await userEvent.click(screen.getByRole('button', { name: '+3' }));
    expect(screen.getByRole('status')).toHaveTextContent('Sayaç: 3');
    await userEvent.click(screen.getByRole('button', { name: '+3' }));
    expect(screen.getByRole('status')).toHaveTextContent('Sayaç: 6');
  });
});

describe('Stopwatch', () => {
  afterEach(() => vi.useRealTimers());

  const press = (name: string) => act(() => screen.getByRole('button', { name }).click());
  const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

  it('başlatınca her saniye bir artar', () => {
    vi.useFakeTimers();
    render(<Stopwatch />);
    press('Başlat');
    wait(3000);
    expect(screen.getByRole('timer')).toHaveTextContent('3 sn');
  });

  it('durdurunca saymayı bırakır', () => {
    vi.useFakeTimers();
    render(<Stopwatch />);
    press('Başlat');
    wait(3000);
    press('Durdur');
    wait(5000);
    expect(screen.getByRole('timer')).toHaveTextContent('3 sn');
  });

  it('durdurduktan sonra yeniden başlatılabilir ve kaldığı yerden devam eder', () => {
    vi.useFakeTimers();
    render(<Stopwatch />);
    press('Başlat');
    wait(2000);
    press('Durdur');
    press('Başlat');
    wait(2000);
    press('Durdur');
    wait(2000);
    expect(screen.getByRole('timer')).toHaveTextContent('4 sn');
  });
});
