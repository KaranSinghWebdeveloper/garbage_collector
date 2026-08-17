import { userRepository } from '../repositories/user.repository.js';
import { addressRepository, CreateAddressData } from '../repositories/address.repository.js';
import { AppError } from '../utils/app-error.js';
import { HTTP_STATUS, ERROR_CODES } from '../constants/index.js';
import { UserEntity, AddressEntity } from '../types/index.js';

export class UserService {
  async getProfile(userId: string): Promise<Omit<UserEntity, 'password_hash'>> {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new AppError('User profile not found', HTTP_STATUS.NOT_FOUND, ERROR_CODES.NOT_FOUND);
    }
    const { password_hash: _, ...profile } = user;
    return profile;
  }

  async getUserAddresses(userId: string): Promise<AddressEntity[]> {
    return await addressRepository.findByUserId(userId);
  }

  async addAddress(data: CreateAddressData): Promise<AddressEntity> {
    return await addressRepository.create(data);
  }
}

export const userService = new UserService();
