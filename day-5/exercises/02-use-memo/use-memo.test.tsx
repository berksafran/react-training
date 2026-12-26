import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { team } from '../../shared/team';
import { chartRenders } from './DepartmentChart';
import { statsRuns } from './stats';
import { TeamStats } from './TeamStats';

const toggle = () => fireEvent.click(screen.getByRole('button', { name: 'Kompakt görünüm' }));

beforeEach(() => {
  statsRuns.count = 0;
  chartRenders.count = 0;
});

describe('TeamStats', () => {
  it('aktif üye sayısını ve departmanları gösterir', () => {
    render(<TeamStats members={team} />);
    const active = team.filter((member) => member.isActive).length;
    expect(screen.getByText(`${active} aktif üye`)).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Departmanlar' })).toHaveTextContent('Frontend');
  });

  it('görünümü değiştirmek istatistiği yeniden hesaplamaz', () => {
    render(<TeamStats members={team} />);
    toggle();
    toggle();
    expect(screen.getByRole('button', { name: 'Kompakt görünüm' })).toHaveAttribute('aria-pressed', 'false');
    expect(statsRuns.count).toBe(1);
  });

  it('görünümü değiştirmek grafiği yeniden çizmez', () => {
    render(<TeamStats members={team} />);
    toggle();
    expect(chartRenders.count).toBe(1);
  });

  it('üye listesi değişince yeniden hesaplar ve grafiği günceller', () => {
    const { rerender } = render(<TeamStats members={team} />);
    rerender(<TeamStats members={team.slice(0, 3)} />);
    expect(statsRuns.count).toBe(2);
    expect(chartRenders.count).toBe(2);
  });
});
