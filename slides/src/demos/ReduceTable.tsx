import { Code } from '../components/Code';

const CODE = `
const members = [
  { name: 'Ayşe', department: 'Frontend' },
  { name: 'Mehmet', department: 'Backend' },
  { name: 'Zeynep', department: 'Tasarım' },
  { name: 'İlker', department: 'Frontend' },
];

const counts = members.reduce(
  (acc, m) => ({
    ...acc,
    [m.department]: (acc[m.department] ?? 0) + 1,
  }),
  {},
);
`;

const ROWS = [
  { name: 'Ayşe', department: 'Frontend', acc: '{ Frontend: 1 }' },
  { name: 'Mehmet', department: 'Backend', acc: '{ Frontend: 1, Backend: 1 }' },
  { name: 'Zeynep', department: 'Tasarım', acc: '{ Frontend: 1, Backend: 1, Tasarım: 1 }' },
  { name: 'İlker', department: 'Frontend', acc: '{ Frontend: 2, Backend: 1, Tasarım: 1 }' },
];

/** reduce, one iteration per step: the accumulator grows row by row. Step 0 shows only the start value. */
export function ReduceTable({ step }: { step: number }) {
  return (
    <div className="reduce-demo">
      <Code code={CODE} lang="ts" size="sm" focus={['1-6,15', '2,9-12', '3,9-12', '4,9-12', '5,9-12']} step={step} />
      <table className="reduce-table">
        <thead>
          <tr>
            <th>Tur</th>
            <th>member</th>
            <th>acc (sonra)</th>
          </tr>
        </thead>
        <tbody>
          <tr className="reduce-start">
            <td>başlangıç</td>
            <td>—</td>
            <td>
              <code>{'{}'}</code>
            </td>
          </tr>
          {ROWS.map((row, i) => (
            <tr key={row.name} className={i < step ? (i === step - 1 ? 'is-current' : undefined) : 'is-hidden'}>
              <td>{i + 1}</td>
              <td>
                {row.name} · <em>{row.department}</em>
              </td>
              <td>
                <code>{row.acc}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
