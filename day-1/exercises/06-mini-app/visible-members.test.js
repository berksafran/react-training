import { describe, expect, it } from 'vitest';
import teamData from './team.json' with { type: 'json' };
import { frozenCopy } from '../../shared/test-utils.js';
import { getVisibleMembers } from './visible-members.js';

const team = () => frozenCopy(teamData);
const defaults = { query: '', department: 'Tümü', sort: 'asc', onlyActive: true };

describe('getVisibleMembers', () => {
  it('varsayılan durumda aktif herkesi isme göre sıralar', () => {
    const result = getVisibleMembers(team(), defaults);
    expect(result).toHaveLength(17);
    expect(result[0].name).toBe('Ayşe Yılmaz');
  });

  it('pasifleri de gösterebilir', () => {
    expect(getVisibleMembers(team(), { ...defaults, onlyActive: false })).toHaveLength(20);
  });

  it('departman, arama ve sıralamayı birlikte uygular', () => {
    const result = getVisibleMembers(team(), { ...defaults, department: 'Frontend', query: 'geliştirici', sort: 'desc' });
    expect(result.map((m) => m.id)).toEqual(['m17', 'm10', 'm20', 'm01']);
  });

  it('girdiyi değiştirmez', () => {
    const members = team();
    getVisibleMembers(members, { ...defaults, sort: 'desc' });
    expect(members[0].id).toBe('m01');
  });
});
