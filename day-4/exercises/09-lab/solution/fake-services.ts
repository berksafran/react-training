// Testlerde sahte API'ye gitmeden çalışan servis katmanı: aynı fonksiyonlar, aynı veriyle, bellekten.
// vi.fn sarmalı sayesinde testler “sayfa servisi hangi filtrelerle çağırdı?” diye de bakabiliyor.
import { vi } from 'vitest';
import projectData from '../../../../data/projects.json' with { type: 'json' };
import { team, type Member, type Project } from '../../../shared/team';
import type { MemberFilters } from './services/members';

const projects: Record<string, Project[]> = projectData;

export const getMembers = vi.fn(async ({ q, department }: MemberFilters = {}): Promise<Member[]> => {
  const needle = q?.trim().toLocaleLowerCase('tr') ?? '';
  return team.filter(
    (member) =>
      (!department || member.department === department) && member.name.toLocaleLowerCase('tr').includes(needle),
  );
});

export const getMember = vi.fn(async (id: string): Promise<Member | null> => team.find((m) => m.id === id) ?? null);

export const getProjects = vi.fn(async (id: string): Promise<Project[]> => projects[id] ?? []);
