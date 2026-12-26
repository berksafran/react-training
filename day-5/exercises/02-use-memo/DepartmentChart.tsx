import { memo } from 'react';

// Testler grafiğin kaç kez render edildiğini buradan okur.
export const chartRenders = { count: 0 };

type DepartmentChartProps = { rows: [string, number][] };

/** Zaten memo ile sarılı: rows aynı diziyse yeniden çizilmez. Bu dosyayı değiştirmenize gerek yok. */
export const DepartmentChart = memo(function DepartmentChart({ rows }: DepartmentChartProps) {
  chartRenders.count += 1;
  return (
    <ul aria-label="Departmanlar">
      {rows.map(([department, count]) => (
        <li key={department}>
          {department}: {count}
        </li>
      ))}
    </ul>
  );
});
