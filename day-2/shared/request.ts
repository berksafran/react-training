// The request state from day 1 (09-narrowing): one discriminated union instead of separate
// isLoading / error / data flags that can contradict each other.
export type RequestState<T> =
  { status: 'idle' } | { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; message: string };
