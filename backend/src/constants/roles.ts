export const ROLES = {
  CUSTOMER: 'CUSTOMER',
  COLLECTOR: 'COLLECTOR',
  ADMIN: 'ADMIN',
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];
