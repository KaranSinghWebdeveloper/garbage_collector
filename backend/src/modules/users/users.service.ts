import { userRepository } from './users.repository.js';
import { NotFoundError } from '../../utils/errors.js';
import { SafeUser } from '../auth/auth.types.js';

export class UserService {
  async getProfile(userId: string): Promise<SafeUser> {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError('User not found');
    }
    const { password_hash: _, ...profile } = user;
    return profile;
  }

  async updateProfile(userId: string, data: { name?: string; phone?: string }): Promise<SafeUser> {
    const updated = await userRepository.updateProfile(userId, data.name, data.phone);
    if (!updated) {
      throw new NotFoundError('User not found');
    }
    return updated;
  }
}

export const userService = new UserService();
