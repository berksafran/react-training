import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { team } from '../../shared/team';
import { Directory } from './Directory';
import { renderCounts } from './render-log';

const members = team.slice(0, 5);
const [ayse, mehmet] = members;
const counts = () => members.map((member) => renderCounts.get(member.id));
const star = (name: string) => screen.getByRole('button', { name: `${name} favori` });

beforeEach(() => renderCounts.clear());

describe('Directory', () => {
  it('ilk render’da her satır bir kez çizilir', () => {
    render(<Directory members={members} />);
    expect(counts()).toEqual([1, 1, 1, 1, 1]);
  });

  it('ekip notuna yazmak satırları yeniden render etmez', () => {
    render(<Directory members={members} />);
    fireEvent.change(screen.getByLabelText('Ekip notu'), { target: { value: 'Cuma toplantısı' } });
    expect(screen.getByLabelText('Ekip notu')).toHaveValue('Cuma toplantısı');
    expect(counts()).toEqual([1, 1, 1, 1, 1]);
  });

  it('bir favori yalnızca o satırı yeniden render eder', () => {
    render(<Directory members={members} />);
    fireEvent.click(star(ayse!.name));
    expect(star(ayse!.name)).toHaveAttribute('aria-pressed', 'true');
    expect(counts()).toEqual([2, 1, 1, 1, 1]);
  });

  it('art arda iki favori ikisini de işaretli bırakır', () => {
    render(<Directory members={members} />);
    fireEvent.click(star(ayse!.name));
    fireEvent.click(star(mehmet!.name));
    expect(star(ayse!.name)).toHaveAttribute('aria-pressed', 'true');
    expect(star(mehmet!.name)).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(star(ayse!.name));
    expect(star(ayse!.name)).toHaveAttribute('aria-pressed', 'false');
  });
});
