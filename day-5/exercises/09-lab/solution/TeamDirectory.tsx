import { Suspense, useCallback, useDeferredValue, useState } from 'react';
import { DEPARTMENTS, type Department, type Member } from '../../../shared/team';
import { EmptyState } from './EmptyState';
import { ErrorBoundary } from './ErrorBoundary';
import { useFavorites } from './FavoritesContext';
import { MemberCard } from './MemberCard';
import detailStyles from './MemberDetail.module.scss';
import { MemberDetail } from './MemberDetail';
import { fetchMemberDetail } from './services';
import { Tabs } from './Tabs';
import styles from './TeamDirectory.module.scss';

type DepartmentFilter = Department | 'Tümü';

const FILTERS: readonly DepartmentFilter[] = ['Tümü', ...DEPARTMENTS];

const toDepartmentFilter = (value: string): DepartmentFilter =>
  DEPARTMENTS.find((department) => department === value) ?? 'Tümü';

function DetailMessage({ children, role }: { children: string; role?: 'alert' }) {
  return (
    <section className={detailStyles.panel} aria-label="Seçili üye">
      <p role={role}>{children}</p>
    </section>
  );
}

export function TeamDirectory({ members }: { members: Member[] }) {
  const [query, setQuery] = useState('');
  // Input query'yi hemen gösterir; liste deferredQuery ile arkadan, kesilebilir bir render'da gelir.
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;
  const [department, setDepartment] = useState<DepartmentFilter>('Tümü');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailPromise, setDetailPromise] = useState<Promise<Member> | null>(null);
  const { ids: favoriteIds, error } = useFavorites();

  const needle = deferredQuery.trim().toLocaleLowerCase('tr');
  const visible = members.filter(
    (member) =>
      (department === 'Tümü' || member.department === department) &&
      member.name.toLocaleLowerCase('tr').includes(needle),
  );

  // Kartlara giden fonksiyon sabit: memo'lu kartlar yalnızca isSelected değişince çizilir.
  // İstek tıklama anında başlıyor; panel o isteğin Promise'ini okuyor, eski bir cevap yeninin üstüne yazamıyor.
  const select = useCallback((id: string) => {
    setSelectedId(id);
    setDetailPromise(fetchMemberDetail(id));
  }, []);

  const resetFilters = () => {
    setQuery('');
    setDepartment('Tümü');
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Ekip Dizini</h1>
        <p role="status">{visible.length} kişi</p>
        {favoriteIds.length > 0 && <p>{favoriteIds.length} favori</p>}
      </header>
      {error && (
        <p role="alert" className={styles.alert}>
          {error}
        </p>
      )}

      <div className={styles.filters}>
        <label className={styles.field}>
          <span>İsimle ara</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
      </div>

      <Tabs value={department} onValueChange={(value) => setDepartment(toDepartmentFilter(value))}>
        <Tabs.List label="Departman">
          {FILTERS.map((name) => (
            <Tabs.Tab key={name} value={name}>
              {name}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <Tabs.Panel value={department}>
          <div className={styles.body}>
            <div aria-busy={isStale} className={isStale ? styles.stale : undefined}>
              {visible.length === 0 ? (
                <EmptyState onReset={resetFilters} />
              ) : (
                <ul className={styles.grid}>
                  {visible.map((member) => (
                    <li key={member.id}>
                      <MemberCard member={member} isSelected={member.id === selectedId} onSelect={select} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {/* key: başka biri seçilince hata sınırı sıfırlanır, panel yeniden dener. */}
            <ErrorBoundary
              key={selectedId}
              fallback={<DetailMessage role="alert">Ayrıntılar yüklenemedi.</DetailMessage>}
            >
              <Suspense fallback={<DetailMessage>Yükleniyor…</DetailMessage>}>
                <MemberDetail detailPromise={detailPromise} />
              </Suspense>
            </ErrorBoundary>
          </div>
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
