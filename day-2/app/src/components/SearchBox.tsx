import { useRenderFlash } from '../render-flash';

type SearchBoxProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchBox({ value, onChange }: SearchBoxProps) {
  const flash = useRenderFlash('SearchBox');
  return (
    <label className="search" ref={flash}>
      <span>İsimle ara</span>
      <input type="search" value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
