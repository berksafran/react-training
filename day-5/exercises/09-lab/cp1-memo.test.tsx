import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { team } from '../../shared/team';
import { renderCounts } from './simulate-work';
import { click, renderDirectory, type } from './test-utils';

vi.mock('./services');

const visibleIds = () =>
  screen
    .getAllByRole('article')
    .map((card) => team.find((member) => member.name === within(card).getAllByRole('button')[0]!.textContent)!.id);
const counts = (ids: string[]) => ids.map((id) => renderCounts.get(id));

describe('Kontrol noktası 1: memo', () => {
  it('ilk açılışta her kart bir kez çizilir', async () => {
    await renderDirectory();
    expect(new Set(counts(team.map((member) => member.id)))).toEqual(new Set([1]));
  });

  it('aramaya yazmak, listede kalan kartları yeniden çizmez', async () => {
    await renderDirectory();
    await type(screen.getByRole('searchbox', { name: 'İsimle ara' }), 'a');
    const stillVisible = visibleIds();
    expect(stillVisible.length).toBeGreaterThan(1);
    expect(stillVisible.length).toBeLessThan(team.length);
    expect(new Set(counts(stillVisible))).toEqual(new Set([1]));
  });

  it('bir kişiyi seçmek yalnızca o kartı yeniden çizer', async () => {
    await renderDirectory();
    const [first, ...others] = team;
    await click(screen.getByRole('button', { name: first!.name }));
    expect(renderCounts.get(first!.id)).toBe(2);
    expect(new Set(counts(others.map((member) => member.id)))).toEqual(new Set([1]));
  });

  it('başka birini seçince yalnızca eski ve yeni seçili kart çizilir', async () => {
    await renderDirectory();
    const [first, second, ...others] = team;
    await click(screen.getByRole('button', { name: first!.name }));
    await click(screen.getByRole('button', { name: second!.name }));
    expect(renderCounts.get(first!.id)).toBe(3);
    expect(renderCounts.get(second!.id)).toBe(2);
    expect(new Set(counts(others.map((member) => member.id)))).toEqual(new Set([1]));
  });
});
