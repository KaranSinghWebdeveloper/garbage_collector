'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { WASTE_TYPES, PICKUP_QUANTITIES, TIME_SLOTS, SERVICE_FEES, ROUTES } from '@/config/constants'
import { Card, Button, Badge, Input } from '@/components/ui'
import { pickupService, paymentService } from '@/services'
import { CheckCircle2, ArrowRight, ArrowLeft, Clock, MapPin, CreditCard } from 'lucide-react'

export default function RequestPickupPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [wasteType, setWasteType] = useState('MIXED')
  const [quantity, setQuantity] = useState<'SMALL' | 'MEDIUM' | 'LARGE'>('MEDIUM')
  const [scheduledDate, setScheduledDate] = useState('2024-08-17')
  const [timeSlot, setTimeSlot] = useState('6:00 AM – 10:00 AM')
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'CARD' | 'CASH'>('UPI')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [createdPickupId, setCreatedPickupId] = useState('')

  const serviceFee = SERVICE_FEES[quantity]
  const gst = serviceFee * 0.18
  const totalAmount = serviceFee + gst

  const handleCreatePickup = async () => {
    setIsSubmitting(true)
    try {
      const pickup = await pickupService.createPickup({
        wasteType: wasteType as any,
        quantity,
        addressId: 'addr-1',
        address: {
          id: 'addr-1',
          userId: 'cust-1',
          label: 'Home',
          line1: '304, Green Valley Apartments',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400058',
          isDefault: true,
        },
        scheduledDate,
        scheduledTimeSlot: timeSlot,
      })

      if (paymentMethod !== 'CASH') {
        await paymentService.processPayment({
          amount: totalAmount,
          method: paymentMethod,
          description: `Pickup Fee for ${wasteType}`,
          customerId: 'cust-1',
        })
      }

      setCreatedPickupId(pickup.id)
      setStep(6) // Success screen
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-6">
      {/* Progress Header */}
      {step < 6 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-gray-500">
            <span>Step {step} of 5</span>
            <span>
              {step === 1 && 'Select Waste Category'}
              {step === 2 && 'Select Quantity'}
              {step === 3 && 'Doorstep Address'}
              {step === 4 && 'Date & Time Window'}
              {step === 5 && 'Review & Payment'}
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-brand-600 transition-all duration-300" style={{ width: `${(step / 5) * 100}%` }} />
          </div>
        </div>
      )}

      {/* STEP 1: WASTE TYPE */}
      {step === 1 && (
        <Card className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">What waste needs to be collected?</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {WASTE_TYPES.map(wt => (
              <button
                key={wt.id}
                onClick={() => setWasteType(wt.id)}
                className={`p-4 rounded-xl border-2 text-center transition-all cursor-pointer ${
                  wasteType === wt.id ? 'border-brand-600 bg-brand-50 text-brand-900 font-bold' : 'border-gray-100 hover:border-gray-300'
                }`}
              >
                <span className="text-3xl block mb-1">{wt.icon}</span>
                <span className="text-sm font-semibold">{wt.label}</span>
              </button>
            ))}
          </div>
          <Button className="w-full" size="lg" onClick={() => setStep(2)}>
            Continue to Quantity
          </Button>
        </Card>
      )}

      {/* STEP 2: QUANTITY */}
      {step === 2 && (
        <Card className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Select estimated quantity</h2>
          <div className="space-y-3">
            {PICKUP_QUANTITIES.map(q => (
              <button
                key={q.id}
                onClick={() => setQuantity(q.id as any)}
                className={`w-full p-4 rounded-xl border-2 flex items-center justify-between transition-all cursor-pointer text-left ${
                  quantity === q.id ? 'border-brand-600 bg-brand-50' : 'border-gray-100 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{q.icon}</span>
                  <div>
                    <div className="font-bold text-gray-900">{q.label}</div>
                    <div className="text-xs text-gray-500">{q.desc}</div>
                  </div>
                </div>
                <div className="text-sm font-extrabold text-brand-700">₹{SERVICE_FEES[q.id]}</div>
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>
            <Button className="flex-1" size="lg" onClick={() => setStep(3)}>Continue to Address</Button>
          </div>
        </Card>
      )}

      {/* STEP 3: ADDRESS */}
      {step === 3 && (
        <Card className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Doorstep Pickup Address</h2>
          <div className="p-4 rounded-2xl border-2 border-brand-600 bg-brand-50 flex items-start justify-between">
            <div className="space-y-1">
              <div className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-600" /> Home Address (Default)
              </div>
              <p className="text-xs text-gray-600">304, Green Valley Apartments, Off Link Road, Mumbai – 400058</p>
            </div>
            <Badge variant="brand">Selected</Badge>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep(2)}>Back</Button>
            <Button className="flex-1" size="lg" onClick={() => setStep(4)}>Continue to Schedule</Button>
          </div>
        </Card>
      )}

      {/* STEP 4: DATE & TIME */}
      {step === 4 && (
        <Card className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Select Date & Time Window</h2>
          <Input label="Date" type="date" value={scheduledDate} onChange={e => setScheduledDate(e.target.value)} />
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">Time Window</label>
            <div className="space-y-2">
              {TIME_SLOTS.map(ts => (
                <button
                  key={ts.id}
                  onClick={() => setTimeSlot(ts.time)}
                  className={`w-full p-3.5 rounded-xl border-2 flex items-center justify-between text-sm transition-all cursor-pointer ${
                    timeSlot === ts.time ? 'border-brand-600 bg-brand-50 font-bold text-brand-900' : 'border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <span className="flex items-center gap-2"><span>{ts.icon}</span>{ts.label}</span>
                  <span className="text-xs font-semibold text-gray-500">{ts.time}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep(3)}>Back</Button>
            <Button className="flex-1" size="lg" onClick={() => setStep(5)}>Review & Pay</Button>
          </div>
        </Card>
      )}

      {/* STEP 5: REVIEW & PAYMENT */}
      {step === 5 && (
        <Card className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Review & Pay</h2>
          <div className="space-y-3 bg-gray-50 p-4 rounded-xl text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Waste Type:</span><span className="font-bold">{wasteType}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Quantity:</span><span className="font-bold">{quantity}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Scheduled:</span><span className="font-bold">{scheduledDate} ({timeSlot})</span></div>
            <div className="border-t border-gray-200 pt-2 flex justify-between font-extrabold text-base">
              <span>Total Amount:</span>
              <span className="text-brand-600">₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">Payment Method</label>
            <div className="grid grid-cols-3 gap-2">
              {['UPI', 'CARD', 'CASH'].map(pm => (
                <button
                  key={pm}
                  onClick={() => setPaymentMethod(pm as any)}
                  className={`p-3 rounded-xl border-2 text-xs font-bold transition-all cursor-pointer ${
                    paymentMethod === pm ? 'border-brand-600 bg-brand-50 text-brand-900' : 'border-gray-100 hover:border-gray-300'
                  }`}
                >
                  {pm}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep(4)}>Back</Button>
            <Button className="flex-1" size="lg" isLoading={isSubmitting} onClick={handleCreatePickup}>
              Confirm & Book Pickup
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 6: SUCCESS */}
      {step === 6 && (
        <Card className="p-8 text-center space-y-6">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-4xl">
            ✓
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900">Pickup Scheduled Successfully!</h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Your pickup ID is <span className="font-bold text-gray-800">{createdPickupId}</span>. A verified collector will arrive at your address during your selected window.
          </p>

          <div className="flex justify-center gap-3 pt-4">
            <Link href={ROUTES.tracking}>
              <Button size="lg" variant="primary">Track Pickup Live</Button>
            </Link>
            <Link href={ROUTES.app}>
              <Button size="lg" variant="secondary">Go to Dashboard</Button>
            </Link>
          </div>
        </Card>
      )}
    </div>
  )
}
