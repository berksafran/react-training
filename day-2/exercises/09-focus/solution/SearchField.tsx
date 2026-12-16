import { useId, type ComponentPropsWithRef } from 'react';

/** Bir <input>'un aldığı her prop, ref dahil, artı görünür bir etiket. */
export type SearchFieldProps = ComponentPropsWithRef<'input'> & { label: string };

// React 19: ref sıradan bir prop. forwardRef sarmalayıcısına artık gerek yok.
export function SearchField({ label, ref, ...inputProps }: SearchFieldProps) {
  // useId sayfada benzersiz, sunucuda ve tarayıcıda aynı olan bir id verir.
  const id = useId();
  return (
    <div className="search-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} ref={ref} type="search" {...inputProps} />
    </div>
  );
}
