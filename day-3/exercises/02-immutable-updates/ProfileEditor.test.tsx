import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { team, type Member } from '../../shared/team';
import { ProfileEditor } from './ProfileEditor';

// A fresh copy per test: the starter mutates its input, and one test must not leak into the next.
const ayse = (): Member => structuredClone(team.find((member) => member.id === 'm01') as Member);
const skills = () =>
  within(screen.getByRole('list', { name: 'Yetenekler' }))
    .getAllByRole('listitem')
    .map((item) => item.firstChild?.textContent?.trim());

describe('ProfileEditor', () => {
  it('eklenen yetenek hemen listede görünür', async () => {
    render(<ProfileEditor initialMember={ayse()} />);
    await userEvent.type(screen.getByLabelText('Yeni yetenek'), 'Next.js');
    await userEvent.click(screen.getByRole('button', { name: 'Ekle' }));
    expect(skills()).toEqual(['React', 'TypeScript', 'CSS', 'Next.js']);
  });

  it('silinen yetenek hemen listeden kalkar', async () => {
    render(<ProfileEditor initialMember={ayse()} />);
    await userEvent.click(screen.getByRole('button', { name: 'CSS yeteneğini sil' }));
    expect(skills()).toEqual(['React', 'TypeScript']);
  });

  it('yeni şehir hemen ekranda görünür', async () => {
    render(<ProfileEditor initialMember={ayse()} />);
    await userEvent.type(screen.getByLabelText('Yeni şehir'), 'Ankara');
    await userEvent.click(screen.getByRole('button', { name: 'Taşı' }));
    expect(screen.getByText('Şehir: Ankara')).toBeInTheDocument();
  });

  it('dışarıdan verilen üyeyi değiştirmez', async () => {
    const member = ayse();
    render(<ProfileEditor initialMember={member} />);
    await userEvent.type(screen.getByLabelText('Yeni yetenek'), 'Next.js');
    await userEvent.click(screen.getByRole('button', { name: 'Ekle' }));
    expect(member.skills).toEqual(['React', 'TypeScript', 'CSS']);
  });
});
