import { afterEach, beforeEach, describe, expect, inject, it, vi } from 'vitest';
import teamData from './team.json' with { type: 'json' };
import type { Member } from '../../shared/team';
import { cloneMember } from './cloneMember';
import { debounce } from './debounce';
import { fetchWithTimeout } from './fetchWithTimeout';
import { groupBy } from './groupBy';
import { parseMembers } from './parseMembers';

const API = inject('apiUrl');
const team = teamData as Member[];

describe('groupBy', () => {
  it('reduce ile gruplar ve Object.groupBy ile aynı sonucu verir', () => {
    const ours = groupBy(team, (m) => m.department);
    expect(ours.Tasarım?.map((m) => m.id)).toEqual(['m03', 'm08', 'm15']);
    expect(ours).toEqual({ ...Object.groupBy(team, (m) => m.department) });
  });
});

describe('debounce', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('ardışık çağrıları tek çağrıya indirir', () => {
    const search = vi.fn();
    const debounced = debounce(search, 300);
    debounced('a');
    debounced('ay');
    vi.advanceTimersByTime(200);
    debounced('ayş');
    vi.advanceTimersByTime(299);
    expect(search).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(search).toHaveBeenCalledTimes(1);
    expect(search).toHaveBeenCalledWith('ayş');
  });
});

describe('cloneMember', () => {
  it('iç içe nesneleri de kopyalar', () => {
    const original = team[0] as Member;
    const copy = cloneMember(original);
    copy.address!.city = 'Ankara';
    copy.skills.push('Go');
    expect(original.address?.city).toBe('İstanbul');
    expect(original.skills).not.toContain('Go');
  });
});

describe('fetchWithTimeout', () => {
  it('süre dolmadan gelen yanıtı döndürür', async () => {
    await expect(fetchWithTimeout(`${API}/api/departments`, 2000)).resolves.toContain('Frontend');
  });

  it('yavaş isteği iptal eder', async () => {
    await expect(fetchWithTimeout(`${API}/api/departments?delay=2000`, 100)).rejects.toMatchObject({
      name: 'TimeoutError',
    });
  });
});

describe('parseMembers', () => {
  it('şemaya uyan kayıtları döndürür', () => {
    expect(parseMembers([...team, { id: 'x' }, null, 'Ayşe'])).toHaveLength(20);
  });
});
