import { Profiler, type ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { team } from '../../shared/team';
import { MemberSearch } from './MemberSearch';

/** Counts how many times React commits the tree: one commit = one render the user could see. */
function renderCounted(ui: ReactNode) {
  const commits = { count: 0 };
  const wrap = (node: ReactNode) => (
    <Profiler id="search" onRender={() => (commits.count += 1)}>
      {node}
    </Profiler>
  );
  const view = render(wrap(ui));
  return { commits, rerender: (next: ReactNode) => view.rerender(wrap(next)) };
}

const names = () => screen.queryAllByRole('listitem').map((item) => item.textContent);

describe('MemberSearch', () => {
  it('ilk çizimde bütün listeyi gösterir, ikinci bir render gerekmez', () => {
    const { commits } = renderCounted(<MemberSearch members={team} />);
    expect(screen.getByRole('status')).toHaveTextContent('20 kişi');
    expect(commits.count).toBe(1);
  });

  it('her tuş vuruşunda yalnızca bir kez render olur', async () => {
    const { commits } = renderCounted(<MemberSearch members={team} />);
    const before = commits.count;
    await userEvent.type(screen.getByRole('searchbox', { name: 'İsimle ara' }), 'ay');
    expect(commits.count - before).toBe(2);
  });

  it('Türkçe harflerle arar', async () => {
    renderCounted(<MemberSearch members={team} />);
    await userEvent.type(screen.getByRole('searchbox'), 'ilker');
    expect(names()).toEqual(['İlker Öztürk']);
  });

  it('liste değişince sonuç da değişir', async () => {
    const { rerender } = renderCounted(<MemberSearch members={team} />);
    await userEvent.type(screen.getByRole('searchbox'), 'ay');
    const before = names();
    expect(before).toContain('Ayşe Yılmaz');

    rerender(<MemberSearch members={team.filter((member) => member.id !== 'm01')} />);
    expect(names()).not.toContain('Ayşe Yılmaz');
    expect(names()).toHaveLength(before.length - 1);
  });
});
