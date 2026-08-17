import { paymentRepository } from './payments.repository.js';
import { calculatePagination, createPaginatedMeta } from '../../utils/pagination.js';
import { NotFoundError } from '../../utils/errors.js';

export class PaymentService {
  async getUserPayments(userId: string, page?: number, limit?: number) {
    const p = calculatePagination(page, limit);
    const { rows, count } = await paymentRepository.findByUserId(userId, p.limit, p.offset);
    return {
      data: rows,
      meta: createPaginatedMeta(p.page, p.limit, count),
    };
  }

  async getPaymentById(id: string, userId: string) {
    const payment = await paymentRepository.findById(id, userId);
    if (!payment) {
      throw new NotFoundError('Payment record not found');
    }
    return payment;
  }
}

export const paymentService = new PaymentService();
