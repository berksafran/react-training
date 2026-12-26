import { Profiler } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { team } from '../../shared/team';
import { MemberSearch } from './MemberSearch';

type Commit = { input: string; list: string | null; busy: string | null; stale: boolean };

/** Her commit'te ekranın o anki hali: input'taki metin, listenin süzdüğü metin, aria-busy ve soluk sınıfı. */
function renderWithCommits() {
  const commits: Commit[] = [];
  const snapshot = (): Commit => ({
    input: (document.querySelector('input[type="search"]') as HTMLInputElement | null)?.value ?? '',
    list: document.querySelector('ul')?.getAttribute('data-query') ?? null,
    busy: document.querySelector('ul')?.parentElement?.getAttribute('aria-busy') ?? null,
    stale: document.querySelector('ul')?.parentElement?.classList.contains('stale') ?? false,
  });
  render(
    <Profiler id="search" onRender={() => commits.push(snapshot())}>
      <MemberSearch members={team} />
    </Profiler>,
  );
  return commits;
}

const type = (value: string) => fireEvent.change(screen.getByLabelText('İsimle ara'), { target: { value } });

describe('MemberSearch', () => {
  it('liste sonunda yazılan metne göre süzülür', () => {
    renderWithCommits();
    type('ayşe');
    expect(screen.getByLabelText('İsimle ara')).toHaveValue('ayşe');
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Ayşe Yılmaz']);
  });

  it('input listeyi beklemeden güncellenir: önce input, sonra liste', () => {
    const commits = renderWithCommits();
    type('ayşe');
    // Acil render: input yeni metni gösteriyor, liste hâlâ eski sonuçta ve meşgul.
    expect(commits).toContainEqual(expect.objectContaining({ input: 'ayşe', list: '', busy: 'true' }));
    // Arkadan gelen render: liste de yeni metinde, artık meşgul değil.
    expect(commits.at(-1)).toEqual(expect.objectContaining({ input: 'ayşe', list: 'ayşe', busy: 'false' }));
  });

  it('liste beklerken soluk görünür, yetişince normale döner', () => {
    const commits = renderWithCommits();
    type('a');
    const waiting = commits.filter((commit) => commit.busy === 'true');
    expect(waiting.length).toBeGreaterThan(0);
    expect(waiting.every((commit) => commit.stale)).toBe(true);
    expect(commits.at(-1)?.stale).toBe(false);
  });
});
