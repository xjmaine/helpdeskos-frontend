import type { Role } from '../types';

export const ROLES = {
  STAFF:       'STAFF',
  IT_EXPERT:   'IT_EXPERT',
  IT_MANAGER:  'IT_MANAGER',
  SUPER_ADMIN: 'SUPER_ADMIN',
} as const;

export const ROLE_LABELS: Record<Role, string> = {
  STAFF:       'Staff',
  IT_EXPERT:   'IT Expert',
  IT_MANAGER:  'IT Manager',
  SUPER_ADMIN: 'Super Admin',
};

export const IT_STAFF_ROLES: Role[] = ['IT_EXPERT', 'IT_MANAGER', 'SUPER_ADMIN'];
export const MANAGEMENT_ROLES: Role[] = ['IT_MANAGER', 'SUPER_ADMIN'];