import { DEPARTMENTS } from '../../../../shared/team';
import styles from './members.module.scss';

// Filtrelerin değeri şu an üstteki sayfanın state'inde. Sayfa yenilenince ya da bağlantı paylaşılınca kayboluyor.
// 3. kontrol noktası: değerleri adresten okuyup adrese yazın (07-search-params'taki gibi). Props'lar o zaman gereksiz kalır.

type FiltersProps = {
  query: string;
  onQueryChange: (query: string) => void;
  department: string;
  onDepartmentChange: (department: string) => void;
};

export function Filters({ query, onQueryChange, department, onDepartmentChange }: FiltersProps) {
  return (
    <div role="search" className={styles.filters}>
      <label>
        İsimle ara
        <input type="search" value={query} onChange={(event) => onQueryChange(event.target.value)} />
      </label>
      <label>
        Departman
        <select value={department} onChange={(event) => onDepartmentChange(event.target.value)}>
          <option value="">Tümü</option>
          {DEPARTMENTS.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
