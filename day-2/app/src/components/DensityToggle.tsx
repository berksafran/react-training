import { useDensity } from '../density';
import { useRenderFlash } from '../render-flash';

export function DensityToggle() {
  const { density, toggle } = useDensity();
  const flash = useRenderFlash('DensityToggle');
  return (
    <button type="button" className="ghost" ref={flash} aria-pressed={density === 'compact'} onClick={toggle}>
      Kompakt görünüm
    </button>
  );
}
