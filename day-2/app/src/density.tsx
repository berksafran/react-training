// Card density shared through Context. Only the components that read it re-render when it changes.
import { createContext, use, useState, type ReactNode } from 'react';

export type Density = 'comfortable' | 'compact';

type DensityValue = { density: Density; toggle: () => void };

const DensityContext = createContext<DensityValue | null>(null);

export function DensityProvider({ children }: { children: ReactNode }) {
  const [density, setDensity] = useState<Density>('comfortable');
  const toggle = () => setDensity((current) => (current === 'compact' ? 'comfortable' : 'compact'));
  return <DensityContext value={{ density, toggle }}>{children}</DensityContext>;
}

export function useDensity(): DensityValue {
  const value = use(DensityContext);
  if (!value) throw new Error('useDensity must be used inside <DensityProvider>.');
  return value;
}
