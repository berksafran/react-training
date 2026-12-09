import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createCounter, createIdGenerator, logIndexesLater, once } from './closures.js';

describe('createCounter', () => {
  it('başlangıç değerinden sayar', () => {
    const counter = createCounter(5);
    counter.increment();
    counter.increment();
    counter.decrement();
    expect(counter.value()).toBe(6);
  });

  it('başlangıç değeri verilmezse 0’dan başlar', () => {
    expect(createCounter().value()).toBe(0);
  });

  it('iki sayaç birbirini etkilemez', () => {
    const a = createCounter();
    const b = createCounter();
    a.increment();
    expect(a.value()).toBe(1);
    expect(b.value()).toBe(0);
  });

  it('değer dışarıdan değiştirilemez', () => {
    const counter = createCounter(1);
    counter.count = 100;
    expect(counter.value()).toBe(1);
  });
});

describe('createIdGenerator', () => {
  it('ön ekli ve sıralı id üretir', () => {
    const nextId = createIdGenerator('m');
    expect([nextId(), nextId(), nextId()]).toEqual(['m-1', 'm-2', 'm-3']);
  });

  it('her üretecin kendi sırası vardır', () => {
    const members = createIdGenerator('m');
    const projects = createIdGenerator('p');
    members();
    members();
    expect(projects()).toBe('p-1');
  });
});

describe('once', () => {
  it('fonksiyonu yalnızca bir kez çalıştırır ve ilk sonucu saklar', () => {
    const load = vi.fn((x) => x * 2);
    const loadOnce = once(load);
    expect(loadOnce(2)).toBe(4);
    expect(loadOnce(10)).toBe(4);
    expect(load).toHaveBeenCalledTimes(1);
  });
});

describe('logIndexesLater', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('zamanlayıcılar çalıştığında 0, 1, 2 yazar', () => {
    const log = vi.fn();
    logIndexesLater(3, log);
    vi.runAllTimers();
    expect(log.mock.calls.map(([value]) => value)).toEqual([0, 1, 2]);
  });
});
