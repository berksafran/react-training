import { forwardRef, type ComponentPropsWithoutRef } from 'react';

type SearchFieldProps = { label: string } & ComponentPropsWithoutRef<'input'>;

/**
 * React 18 zamanından kalma: ref'i alabilmek için bileşen forwardRef ile sarılmış.
 *
 * TODO: React 19'da ref sıradan bir prop. forwardRef'i kaldırın, düz bir fonksiyon bileşeni yazın.
 * Props tipini ref'i de içeren ComponentPropsWithRef<'input'> yapın.
 */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { label, ...props },
  ref,
) {
  return (
    <label>
      {label}
      <input type="search" ref={ref} {...props} />
    </label>
  );
});
