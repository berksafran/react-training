import { forwardRef, type ComponentPropsWithoutRef } from 'react';

/**
 * TODO:
 * 1. Bu, React 19 öncesinin yolu: forwardRef. Hedef, `ref`'i diğer props gibi alan
 *    düz bir fonksiyon. ref'i hangi props tipi içerir: ComponentPropsWithoutRef mi, …WithRef mi?
 * 2. Hata: etikete tıklamak input'u odaklamıyor, ekran okuyucular da etiketi okumuyor.
 *    İkisi useId ve htmlFor ile bağlanır.
 */
export type SearchFieldProps = ComponentPropsWithoutRef<'input'> & { label: string };

export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { label, ...inputProps },
  ref,
) {
  return (
    <div className="search-field">
      <label>{label}</label>
      <input ref={ref} type="search" {...inputProps} />
    </div>
  );
});
