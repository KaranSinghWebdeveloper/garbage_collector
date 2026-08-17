import { addressRepository } from './addresses.repository.js';
import { CreateAddressDto, AddressEntity } from './addresses.types.js';
import { NotFoundError } from '../../utils/errors.js';

export class AddressService {
  async getAddresses(userId: string): Promise<AddressEntity[]> {
    return await addressRepository.findByUserId(userId);
  }

  async getAddressById(id: string, userId: string): Promise<AddressEntity> {
    const addr = await addressRepository.findById(id, userId);
    if (!addr) {
      throw new NotFoundError('Address not found');
    }
    return addr;
  }

  async createAddress(userId: string, data: CreateAddressDto): Promise<AddressEntity> {
    return await addressRepository.create(userId, data);
  }

  async deleteAddress(id: string, userId: string): Promise<void> {
    const deleted = await addressRepository.softDelete(id, userId);
    if (!deleted) {
      throw new NotFoundError('Address not found');
    }
  }
}

export const addressService = new AddressService();
