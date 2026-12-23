import { fireEvent, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FavoriteCount } from './app/FavoriteCount';
import MembersPage from './app/members/page';
import { resetNavigation } from './fake-navigation';
import { getMembers } from './fake-services';
import { isClientComponent, renderInApp } from './test-utils';

vi.mock('./services/members', () => import('./fake-services'));
vi.mock('next/navigation', () => import('./fake-navigation'));
afterEach(resetNavigation);

const noFilters = { searchParams: Promise.resolve({}) };

describe('cp2: liste sunucuda', () => {
  it('liste sayfası bir Server Component', () => {
    expect(isClientComponent('./app/members/page.tsx')).toBe(false);
  });

  it('kart da sunucuda kalır, tarayıcıya yalnızca favori butonu gider', () => {
    expect(isClientComponent('./app/members/MemberCard.tsx')).toBe(false);
    expect(isClientComponent('./app/members/FavoriteButton.tsx')).toBe(true);
  });

  it('sayfa async: ekibi servis katmanından alır ve bütün kartları çizer', async () => {
    const page = MembersPage(noFilters);
    expect(page).toBeInstanceOf(Promise);

    renderInApp(await page);
    expect(getMembers).toHaveBeenCalled();
    expect(screen.getAllByRole('article')).toHaveLength(20);
    expect(screen.getByText('20 kişi')).toBeInTheDocument();
  });

  it('başlıktaki favori sayısı ile kartlar aynı favorileri görür', async () => {
    renderInApp(
      <>
        <FavoriteCount />
        {await MembersPage(noFilters)}
      </>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Zeynep Kaya favori' }));

    expect(screen.getByText('★ 1 favori')).toBeInTheDocument();
  });
});
