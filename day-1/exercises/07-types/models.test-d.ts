import { describe, expectTypeOf, it } from 'vitest';
import type { Address, Department, Role } from '../../shared/team';
import type { ApiResponse, MemberDraft, MemberPatch, MemberPreview, SortDirection, StoredMember } from './models';

describe('tip modelleri', () => {
  it('SortDirection yalnızca iki değer alır', () => {
    expectTypeOf<SortDirection>().toEqualTypeOf<'asc' | 'desc'>();
  });

  it('MemberPreview: id, name, title', () => {
    expectTypeOf<MemberPreview>().toEqualTypeOf<{ id: string; name: string; title: string }>();
  });

  it('MemberDraft: id hariç her şey', () => {
    expectTypeOf<MemberDraft>().toEqualTypeOf<{
      name: string;
      email: string;
      title: string;
      role: Role;
      department: Department;
      address?: Address;
      skills: string[];
      isActive: boolean;
      startDate: string;
    }>();
  });

  it('MemberPatch: id yok, her alan opsiyonel', () => {
    expectTypeOf<MemberPatch>().toEqualTypeOf<{
      name?: string;
      email?: string;
      title?: string;
      role?: Role;
      department?: Department;
      address?: Address;
      skills?: string[];
      isActive?: boolean;
      startDate?: string;
    }>();
  });

  it('StoredMember: üye alanları + zaman damgaları', () => {
    expectTypeOf<StoredMember>().toHaveProperty('createdAt').toEqualTypeOf<string>();
    expectTypeOf<StoredMember>().toHaveProperty('role').toEqualTypeOf<Role>();
  });

  it('ApiResponse<T> generic bir sözleşmedir', () => {
    expectTypeOf<ApiResponse<number[]>>().toEqualTypeOf<{ data: number[]; fetchedAt: string }>();
  });
});
