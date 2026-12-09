// Recursively freezes a value so any mutation attempt throws in strict mode (ES modules are strict).
export function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const key of Object.keys(value)) deepFreeze(value[key]);
  }
  return value;
}

// Returns a frozen deep copy, so tests never share state with each other.
export function frozenCopy(value) {
  return deepFreeze(structuredClone(value));
}
