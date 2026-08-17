import { pickupRepository, CreatePickupData } from '../repositories/pickup.repository.js';
import { addressRepository } from '../repositories/address.repository.js';
import { AppError } from '../utils/app-error.js';
import { HTTP_STATUS, ERROR_CODES } from '../constants/index.js';
import { PickupRequestEntity, PickupStatus } from '../types/index.js';

export class PickupService {
  async createPickupRequest(data: CreatePickupData): Promise<PickupRequestEntity> {
    const address = await addressRepository.findById(data.address_id);
    if (!address || address.user_id !== data.customer_id) {
      throw new AppError('Invalid address selection for pickup request', HTTP_STATUS.BAD_REQUEST, ERROR_CODES.BAD_REQUEST);
    }

    return await pickupRepository.create(data);
  }

  async getCustomerPickups(customerId: string): Promise<PickupRequestEntity[]> {
    return await pickupRepository.findByCustomerId(customerId);
  }

  async getPickupById(id: string): Promise<PickupRequestEntity> {
    const pickup = await pickupRepository.findById(id);
    if (!pickup) {
      throw new AppError('Pickup request not found', HTTP_STATUS.NOT_FOUND, ERROR_CODES.NOT_FOUND);
    }
    return pickup;
  }

  async updateStatus(id: string, status: PickupStatus): Promise<PickupRequestEntity> {
    const pickup = await pickupRepository.findById(id);
    if (!pickup) {
      throw new AppError('Pickup request not found', HTTP_STATUS.NOT_FOUND, ERROR_CODES.NOT_FOUND);
    }

    const updated = await pickupRepository.updateStatus(id, status, {
      completed_at: status === 'COLLECTED' ? new Date() : undefined,
      cancelled_at: status === 'CANCELLED' ? new Date() : undefined,
    });
    return updated!;
  }
}

export const pickupService = new PickupService();
