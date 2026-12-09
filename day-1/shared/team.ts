// Shared domain types for the team directory. Every day of the training builds on these.

export type Role = 'engineer' | 'designer' | 'manager' | 'product';

export type Department = 'Frontend' | 'Backend' | 'Mobil' | 'Tasarım' | 'Ürün';

export type Address = {
  city: string;
  district?: string;
};

export type Member = {
  id: string;
  name: string;
  email: string;
  title: string;
  role: Role;
  department: Department;
  address?: Address;
  skills: string[];
  isActive: boolean;
  startDate: string;
};

export type Project = {
  id: string;
  name: string;
  role: string;
};

export const ROLES: readonly Role[] = ['engineer', 'designer', 'manager', 'product'];

export const DEPARTMENTS: readonly Department[] = ['Frontend', 'Backend', 'Mobil', 'Tasarım', 'Ürün'];
