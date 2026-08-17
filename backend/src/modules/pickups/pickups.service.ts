import { pickupRepository } from './pickups.repository.js';
import { addressRepository } from '../addresses/addresses.repository.js';
import { withTransaction } from '../../database/transaction.js';
import { ALLOWED_PICKUP_TRANSITIONS } from '../../constants/statuses.js';
import { NotFoundError, ValidationError, AuthorizationError } from '../../utils/errors.js';
import { calculatePagination, createPaginatedMeta } from '../../utils/pagination.js';
import { CreatePickupDto, PickupRequestEntity } from './pickups.types.js';

export class PickupService {
  async createPickupRequest(customerId: string, data: CreatePickupDto): Promise<PickupRequestEntity> {
    const address = await addressRepository.findById(data.address_id, customerId);
    if (!address) {
      throw new ValidationError('Invalid address selected for pickup request');
    }

    return await withTransaction(async (client) => {
      const pickup = await pickupRepository.create(customerId, data, client);
      if (data.items && data.items.length > 0) {
        await pickupRepository.addItems(pickup.id, data.items, client);
      }
      return pickup;
    });
  }

  async getCustomerPickups(customerId: string, page?: number, limit?: number, status?: string) {
    const p = calculatePagination(page, limit);
    const { rows, count } = await pickupRepository.findByCustomerId(customerId, p.limit, p.offset, status);
    return {
      data: rows,
      meta: createPaginatedMeta(p.page, p.limit, count),
    };
  }

  async getPickupById(id: string, userId?: string, userRole?: string): Promise<PickupRequestEntity> {
    const pickup = await pickupRepository.findById(id);
    if (!pickup) {
      throw new NotFoundError('Pickup request not found');
    }

    if (userRole === 'CUSTOMER' && pickup.customer_id !== userId) {
      throw new AuthorizationError('You are not authorized to view this pickup request');
    }

    return pickup;
  }

  async transitionStatus(pickupId: string, targetStatus: string, actorUserId: string, actorRole: string): Promise<PickupRequestEntity> {
    const pickup = await pickupRepository.findById(pickupId);
    if (!pickup) {
      throw new NotFoundError('Pickup request not found');
    }

    const currentStatus = pickup.status;
    const allowed = ALLOWED_PICKUP_TRANSITIONS[currentStatus] || [];

    if (!allowed.includes(targetStatus)) {
      throw new ValidationError(
        `Invalid status transition from '${currentStatus}' to '${targetStatus}'. Allowed target states: ${allowed.join(', ') || 'None'}`,
      );
    }

    const extra: { final_amount?: number; completed_at?: Date; cancelled_at?: Date } = {};
    if (targetStatus === 'COLLECTED') {
      extra.completed_at = new Date();
    } else if (targetStatus === 'CANCELLED') {
      extra.cancelled_at = new Date();
    }

    const updated = await pickupRepository.updateStatus(pickupId, targetStatus, extra);
    return updated!;
  }

  async assignCollector(pickupId: string, collectorId: string): Promise<PickupRequestEntity> {
    const pickup = await pickupRepository.findById(pickupId);
    if (!pickup) {
      throw new NotFoundError('Pickup request not found');
    }

    return await withTransaction(async (client) => {
      await pickupRepository.createAssignment(pickupId, collectorId, client);
      const updated = await pickupRepository.updateStatus(pickupId, 'ASSIGNED');
      return updated!;
    });
  }
}

export const pickupService = new PickupService();
