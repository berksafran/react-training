// Values the global setup hands to the tests through `inject(...)`.
import 'vitest';

declare module 'vitest' {
  export interface ProvidedContext {
    apiUrl: string;
    apiLatency: number;
  }
}
