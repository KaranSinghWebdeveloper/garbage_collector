import { delay } from '@/lib/utils'
import { mockPayments } from '@/mock'
import type { Payment, PaymentMethod } from '@/types'

const payments: Payment[] = [...mockPayments]

export const paymentService = {
  async getPayments(customerId: string): Promise<Payment[]> {
    await delay(400)
    return payments.filter(p => p.customerId === customerId)
  },

  async processPayment(data: { amount: number; method: PaymentMethod; description: string; customerId: string }): Promise<Payment> {
    await delay(1500) // Simulate payment processing
    if (Math.random() < 0.05) throw new Error('Payment declined. Please try again.')
    const payment: Payment = {
      id: 'pay-' + Date.now().toString(36).toUpperCase(),
      customerId: data.customerId,
      amount: data.amount,
      method: data.method,
      status: 'SUCCESS',
      description: data.description,
      transactionId: 'TXN' + Date.now().toString().slice(-6),
      createdAt: new Date().toISOString(),
    }
    payments.unshift(payment)
    return payment
  },

  async getAllPayments(): Promise<Payment[]> {
    await delay(400)
    return payments
  },
}
