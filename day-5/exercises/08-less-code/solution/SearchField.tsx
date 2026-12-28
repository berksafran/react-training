import type { ComponentPropsWithRef } from 'react';

type SearchFieldProps = { label: string } & ComponentPropsWithRef<'input'>;

// ref artık props'un bir parçası: ...props ile input'a geçiyor.
export function SearchField({ label, ...props }: SearchFieldProps) {
  return (
    <label>
      {label}
      <input type="search" {...props} />
    </label>
  );
}
