import { DEPARTMENTS, type DepartmentChoice } from './departments';

/** Departman seçimi. Bu dosyayı değiştirmenize gerek yok. */
export function DepartmentFilter({
  value,
  onChange,
}: {
  value: DepartmentChoice;
  onChange: (value: DepartmentChoice) => void;
}) {
  return (
    <label className="field">
      Departman
      <select value={value} onChange={(event) => onChange(event.target.value as DepartmentChoice)}>
        <option value="all">Tümü</option>
        {DEPARTMENTS.map((department) => (
          <option key={department} value={department}>
            {department}
          </option>
        ))}
      </select>
    </label>
  );
}
