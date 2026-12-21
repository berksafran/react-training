import { useState } from 'react';
import { DEPARTMENTS, type Department, type Member } from '../../shared/team';
import { EmptyState } from './EmptyState';
import { MemberCard } from './MemberCard';
import { MemberDetail } from './MemberDetail';
import styles from './TeamDirectory.module.scss';

/**
 * 3. gün grup çalışması. Başlangıç noktası dünkü lab'in çözümü: liste, kart ve detay paneli çalışıyor.
 * Bugün dört kontrol noktası var, her birinin kendi test dosyası:
 *
 *   1. cp1-tabs       Tabs.tsx: compound <Tabs> bileşeni
 *   2. cp2-filter     Departman <select>'i yerine <Tabs> ile departman sekmeleri
 *   3. cp3-search     useDebounce.ts: arama 300 ms gecikmeyle süzsün
 *   4. cp4-favorites  FavoritesContext.tsx: favoriler kartta ve detay panelinde aynı
 *
 * Testler: `npm run day3 -- cp1` (cp2, cp3, cp4). Tarayıcıda: `npm run day3:lab`.
 * Ayrıntılar day-3/README.md'de.
 */

type DepartmentFilter = Department | 'Tümü';

/** Select'ten gelen metni tip dönüşümü (type assertion) yapmadan bilinen bir değere çevirir. */
const toDepartmentFilter = (value: string): DepartmentFilter =>
  DEPARTMENTS.find((department) => department === value) ?? 'Tümü';

export function TeamDirectory({ members }: { members: Member[] }) {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState<DepartmentFilter>('Tümü');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // Her kartta değil burada: başlık favorileri sayıyor ve bir favori filtrelemeden sonra da kalmalı.
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const needle = query.trim().toLocaleLowerCase('tr');
  const visible = members.filter(
    (member) =>
      (department === 'Tümü' || member.department === department) &&
      member.name.toLocaleLowerCase('tr').includes(needle),
  );
  const selected = members.find((member) => member.id === selectedId);

  const toggleFavorite = (id: string) =>
    setFavoriteIds((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));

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
        <label className={styles.field}>
          <span>Departman</span>
          <select value={department} onChange={(event) => setDepartment(toDepartmentFilter(event.target.value))}>
            <option>Tümü</option>
            {DEPARTMENTS.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.body}>
        {visible.length === 0 ? (
          <EmptyState onReset={resetFilters} />
        ) : (
          <ul className={styles.grid}>
            {visible.map((member) => (
              <li key={member.id}>
                <MemberCard
                  member={member}
                  isSelected={member.id === selectedId}
                  isFavorite={favoriteIds.includes(member.id)}
                  onSelect={setSelectedId}
                  onToggleFavorite={toggleFavorite}
                />
              </li>
            ))}
          </ul>
        )}
        <MemberDetail member={selected} />
      </div>
    </div>
  );
}
