import { Profiler } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { team } from '../../shared/team';
import { FavoritesProvider } from './FavoritesContext';
import { TeamDirectory } from './TeamDirectory';

vi.mock('./services');

type Commit = { input: string; cards: number; busy: string | null; stale: boolean };

/** Her commit'te ekranın o anki hali: input'taki metin, kart sayısı, aria-busy ve soluk sınıfı. */
async function renderWithCommits() {
  const commits: Commit[] = [];
  const snapshot = (): Commit => {
    const wrapper = document.querySelector('[aria-busy]');
    return {
      input: (document.querySelector('input[type="search"]') as HTMLInputElement | null)?.value ?? '',
      cards: document.querySelectorAll('article').length,
      busy: wrapper?.getAttribute('aria-busy') ?? null,
      stale: wrapper?.className.includes('stale') ?? false,
    };
  };
  await act(async () => {
    render(
      <Profiler id="directory" onRender={() => commits.push(snapshot())}>
        <FavoritesProvider>
          <TeamDirectory members={team} />
        </FavoritesProvider>
      </Profiler>,
    );
  });
  return commits;
}

const type = (value: string) =>
  act(async () => {
    fireEvent.change(screen.getByRole('searchbox', { name: 'İsimle ara' }), { target: { value } });
  });

describe('Kontrol noktası 2: useDeferredValue', () => {
  it('liste sonunda yazılan metne göre süzülür', async () => {
    await renderWithCommits();
    await type('ilker');
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('status')).toHaveTextContent('1 kişi');
  });

  it('input listeyi beklemeden güncellenir: önce input, sonra liste', async () => {
    const commits = await renderWithCommits();
    await type('ilker');
    expect(commits).toContainEqual(expect.objectContaining({ input: 'ilker', cards: team.length, busy: 'true' }));
    expect(commits.at(-1)).toEqual(expect.objectContaining({ input: 'ilker', cards: 1, busy: 'false' }));
  });

  it('liste beklerken soluk görünür, yetişince normale döner', async () => {
    const commits = await renderWithCommits();
    await type('ilker');
    const waiting = commits.filter((commit) => commit.busy === 'true');
    expect(waiting.length).toBeGreaterThan(0);
    expect(waiting.every((commit) => commit.stale)).toBe(true);
    expect(commits.at(-1)?.stale).toBe(false);
  });
});
