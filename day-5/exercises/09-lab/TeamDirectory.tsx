import { useState } from 'react';
import { DEPARTMENTS, type Department, type Member } from '../../shared/team';
import { EmptyState } from './EmptyState';
import { useFavorites } from './FavoritesContext';
import { MemberCard } from './MemberCard';
import { MemberDetail } from './MemberDetail';
import { Tabs } from './Tabs';
import styles from './TeamDirectory.module.scss';

type DepartmentFilter = Department | 'Tümü';

const FILTERS: readonly DepartmentFilter[] = ['Tümü', ...DEPARTMENTS];

const toDepartmentFilter = (value: string): DepartmentFilter =>
  DEPARTMENTS.find((department) => department === value) ?? 'Tümü';

/**
 * 2. kontrol noktası. Arama kutusuna yazarken harfler geç beliriyor: her harf yirmi pahalı kartı yeniden
 * çiziyor ve input onları bekliyor.
 *
 * TODO: Listeyi useDeferredValue ile query'nin gecikmeli kopyasına göre süzün. Input hemen güncellensin,
 * liste arkadan gelsin. Liste eski sonucu gösterirken listeyi saran div'e aria-busy="true" ve styles.stale
 * sınıfını verin.
 */
export function TeamDirectory({ members }: { members: Member[] }) {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState<DepartmentFilter>('Tümü');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { ids: favoriteIds, error } = useFavorites();

  const needle = query.trim().toLocaleLowerCase('tr');
  const visible = members.filter(
    (member) =>
      (department === 'Tümü' || member.department === department) &&
      member.name.toLocaleLowerCase('tr').includes(needle),
  );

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
            <div aria-busy={false}>
              {visible.length === 0 ? (
                <EmptyState onReset={resetFilters} />
              ) : (
                <ul className={styles.grid}>
                  {visible.map((member) => (
                    <li key={member.id}>
                      <MemberCard
                        member={member}
                        isSelected={member.id === selectedId}
                        onSelect={(id) => setSelectedId(id)}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <MemberDetail memberId={selectedId} />
          </div>
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
