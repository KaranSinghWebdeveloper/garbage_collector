import { UserRole } from '../../constants/roles.js';

export interface UserEntity {
  id: string;
  name: string;
  email: string;
  phone: string;
  password_hash: string;
  role: UserRole;
  status: string;
  last_login_at?: Date | null;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date | null;
}

export type SafeUser = Omit<UserEntity, 'password_hash'>;

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}
