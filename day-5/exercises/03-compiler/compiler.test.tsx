import { readFileSync } from 'node:fs';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { team } from '../../shared/team';
import { Directory } from './Directory';
import { renderCounts } from './render-log';

const members = team.slice(0, 5);
const counts = () => members.map((member) => renderCounts.get(member.id));
const source = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8');

beforeEach(() => renderCounts.clear());

describe('Directory, React Compiler ile', () => {
  it('elle yazılmış memo, useCallback ve useMemo kalmadı', () => {
    const code = source('./Directory.tsx') + source('./MemberRow.tsx');
    // Yalnızca çağrılar sayılır: açıklama satırlarında bu kelimelerin geçmesi sorun değil.
    expect(code).not.toMatch(/\b(memo|useCallback|useMemo)\(/);
  });

  it('ekip notuna yazmak satırları yeniden render etmez', () => {
    render(<Directory members={members} />);
    fireEvent.change(screen.getByLabelText('Ekip notu'), { target: { value: 'Cuma toplantısı' } });
    expect(counts()).toEqual([1, 1, 1, 1, 1]);
  });

  it('favori düğmesi çalışır', () => {
    render(<Directory members={members} />);
    const star = screen.getByRole('button', { name: `${members[0]!.name} favori` });
    fireEvent.click(star);
    expect(star).toHaveAttribute('aria-pressed', 'true');
  });
});
