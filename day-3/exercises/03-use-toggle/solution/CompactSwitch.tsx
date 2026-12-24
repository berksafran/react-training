import { useToggle } from './useToggle';

export function CompactSwitch() {
  const [isCompact, toggle] = useToggle(true);

  return (
    <button type="button" role="switch" aria-checked={isCompact} onClick={toggle}>
      Kompakt görünüm
    </button>
  );
}
