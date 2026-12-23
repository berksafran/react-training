import { act, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { serverThenHydrate } from '../../shared/hydrate';
import { LastUpdated } from './LastUpdated';
import { SearchField } from './SearchField';
import { ViewportBadge } from './ViewportBadge';

// Her test, Next'in yaptığını yapıyor: önce sunucuda HTML üretiyor, sonra tarayıcıda aynı bileşenle hydrate ediyor.
// `problems`, React'in o sırada bildirdiği bütün hydration hataları ve uyarıları.

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = '';
  window.innerWidth = 1024;
});

describe('02-hydration: sunucu ve tarayıcı aynı şeyi çizmeli', () => {
  it('LastUpdated: saat farkı hydration hatası vermez', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-23T09:00:00'));

    const { problems } = await serverThenHydrate(() => <LastUpdated />, {
      beforeHydrate: () => vi.setSystemTime(new Date('2026-12-23T09:00:02')),
    });

    expect(problems).toEqual([]);
    expect(screen.getByText(/Son güncelleme/)).toBeInTheDocument();
  });

  it('ViewportBadge: dar ekranda hydration hatası vermez', async () => {
    const { problems } = await serverThenHydrate(() => <ViewportBadge />, {
      beforeHydrate: () => (window.innerWidth = 500),
    });

    expect(problems).toEqual([]);
  });

  it('ViewportBadge: hydration bitince tarayıcıdaki genişliği gösterir', async () => {
    await serverThenHydrate(() => <ViewportBadge />, { beforeHydrate: () => (window.innerWidth = 500) });
    expect(screen.getByText('Mobil görünüm')).toBeInTheDocument();

    await act(async () => {
      window.innerWidth = 1200;
      window.dispatchEvent(new Event('resize'));
    });
    expect(screen.getByText('Masaüstü görünüm')).toBeInTheDocument();
  });

  it('SearchField: id sunucuda ve tarayıcıda aynı', async () => {
    const { problems } = await serverThenHydrate(() => <SearchField />);

    expect(problems).toEqual([]);
  });

  it('SearchField: etiket input’a bağlı', async () => {
    await serverThenHydrate(() => <SearchField />);

    expect(screen.getByLabelText('Ekipte ara')).toHaveAttribute('type', 'search');
  });
});
