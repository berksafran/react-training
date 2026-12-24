import { useState } from 'react';
import { DEPARTMENTS, type Department, type Member } from '../../../shared/team';
import { EmptyState } from './EmptyState';
import { useFavorites } from './FavoritesContext';
import { MemberCard } from './MemberCard';
import { MemberDetail } from './MemberDetail';
import { Tabs } from './Tabs';
import styles from './TeamDirectory.module.scss';
import { useDebounce } from './useDebounce';

type DepartmentFilter = Department | 'Tümü';

const FILTERS: readonly DepartmentFilter[] = ['Tümü', ...DEPARTMENTS];

/** Sekmeden gelen metni tip dönüşümü (type assertion) yapmadan bilinen bir değere çevirir. */
const toDepartmentFilter = (value: string): DepartmentFilter =>
  DEPARTMENTS.find((department) => department === value) ?? 'Tümü';

export function TeamDirectory({ members }: { members: Member[] }) {
  const [query, setQuery] = useState('');
  // Input query'yi anında gösterir; liste kullanıcı 300 ms durunca süzülür.
  const debouncedQuery = useDebounce(query, 300);
  const [department, setDepartment] = useState<DepartmentFilter>('Tümü');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { ids: favoriteIds } = useFavorites();

  // Türetilmiş veri: state'te tutulmuyor, her render'da hesaplanıyor.
  const needle = debouncedQuery.trim().toLocaleLowerCase('tr');
  const visible = members.filter(
    (member) =>
      (department === 'Tümü' || member.department === department) &&
      member.name.toLocaleLowerCase('tr').includes(needle),
  );
  const selected = members.find((member) => member.id === selectedId);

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
        {/* Bütün sekmeler aynı listeyi süzüyor: seçili sekmenin tek bir paneli var. */}
        <Tabs.Panel value={department}>
          <div className={styles.body}>
            {visible.length === 0 ? (
              <EmptyState onReset={resetFilters} />
            ) : (
              <ul className={styles.grid}>
                {visible.map((member) => (
                  <li key={member.id}>
                    <MemberCard member={member} isSelected={member.id === selectedId} onSelect={setSelectedId} />
                  </li>
                ))}
              </ul>
            )}
            <MemberDetail member={selected} />
          </div>
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
