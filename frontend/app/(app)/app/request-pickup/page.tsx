'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { WASTE_TYPES, PICKUP_QUANTITIES, TIME_SLOTS, SERVICE_FEES, ROUTES } from '@/config/constants'
import { Card, Button, Badge, Input } from '@/components/ui'
import { pickupService, paymentService, customerService } from '@/services'
import type { Address } from '@/types'
import { ArrowRight, ArrowLeft, MapPin, AlertCircle } from 'lucide-react'

export default function RequestPickupPage() {
  const router = useRouter()
  const todayStr = new Date().toISOString().split('T')[0]
  const [step, setStep] = useState(1)
  const [wasteType, setWasteType] = useState('MIXED')
  const [quantity, setQuantity] = useState<'SMALL' | 'MEDIUM' | 'LARGE'>('MEDIUM')
  const [scheduledDate, setScheduledDate] = useState(todayStr)
  const [timeSlot, setTimeSlot] = useState<string>('6:00 AM – 10:00 AM')
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'CARD' | 'CASH'>('UPI')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [createdPickupId, setCreatedPickupId] = useState('')
  const [bookingError, setBookingError] = useState('')

  const [addresses, setAddresses] = useState<Address[]>([])
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null)

  useEffect(() => {
    async function loadAddresses() {
      const addrs = await customerService.getAddresses()
      setAddresses(addrs)
      if (addrs.length > 0) {
        setSelectedAddress(addrs.find(a => a.isDefault) || addrs[0])
      }
    }
    loadAddresses()
  }, [])

  const serviceFee = SERVICE_FEES[quantity]
  const gst = serviceFee * 0.18
  const totalAmount = serviceFee + gst

  const handleCreatePickup = async () => {
    setIsSubmitting(true)
    setBookingError('')
    try {
      const activeAddress = selectedAddress || addresses[0] || {
        id: 'e0eebc99-9c0b-4ef8-bb6d-6bb9bd380e11',
        userId: 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c11',
        label: 'Home',
        line1: 'Flat 402, Green Valley Apartments',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400053',
        isDefault: true,
      }

      const pickup = await pickupService.createPickup({
        wasteType: wasteType as any,
        quantity,
        addressId: activeAddress.id,
        address: activeAddress,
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

      setCreatedPickupId(pickup?.id || 'pk-new-101')
      setStep(6) // Success screen ONLY when request succeeds
    } catch (err: any) {
      setBookingError(err?.message || 'Failed to book pickup request. Please check your backend connection or address.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto font-sans">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={ROUTES.app}>
          <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Request Doorstep Pickup</h1>
          <p className="text-xs text-gray-500">Book on-demand collection for household dry, wet, or electronic waste.</p>
        </div>
      </div>

      {/* STEP PROGRESS BAR */}
      <div className="flex items-center justify-between gap-2 px-2">
        {[
          { s: 1, label: 'Waste Type' },
          { s: 2, label: 'Quantity' },
          { s: 3, label: 'Schedule' },
          { s: 4, label: 'Address' },
          { s: 5, label: 'Payment' },
        ].map(item => (
          <div key={item.s} className="flex-1 flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold transition-colors ${
                step === item.s
                  ? 'bg-brand-600 text-white ring-4 ring-brand-100'
                  : step > item.s
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {step > item.s ? '✓' : item.s}
            </div>
            <span className="text-[10px] font-semibold text-gray-500 mt-1 hidden sm:block">{item.label}</span>
          </div>
        ))}
      </div>

      {/* STEP 1: SELECT WASTE TYPE */}
      {step === 1 && (
        <Card className="p-6 space-y-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900">1. Select Waste Category</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WASTE_TYPES.map(wt => (
              <div
                key={wt.id}
                onClick={() => setWasteType(wt.id)}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-4 ${
                  wasteType === wt.id
                    ? 'border-brand-600 bg-brand-50/50 shadow-xs'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-3xl">{wt.icon}</div>
                <div>
                  <div className="font-bold text-gray-900 text-sm">{wt.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">Doorstep collection & eco-sorting</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-4">
            <Button size="md" onClick={() => setStep(2)} rightIcon={<ArrowRight className="w-4 h-4" />}>
              Continue to Quantity
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 2: SELECT QUANTITY */}
      {step === 2 && (
        <Card className="p-6 space-y-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900">2. Select Quantity & Bags</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {PICKUP_QUANTITIES.map(q => (
              <div
                key={q.id}
                onClick={() => setQuantity(q.id as any)}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all text-center space-y-2 ${
                  quantity === q.id
                    ? 'border-brand-600 bg-brand-50/50 shadow-xs'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl font-black text-brand-700">₹{SERVICE_FEES[q.id as keyof typeof SERVICE_FEES]}</div>
                <div className="font-bold text-gray-900 text-sm">{q.label}</div>
                <div className="text-xs text-gray-500">{q.desc}</div>
              </div>
            ))}
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button size="md" onClick={() => setStep(3)} rightIcon={<ArrowRight className="w-4 h-4" />}>
              Continue to Date & Slot
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 3: SCHEDULE DATE & TIME */}
      {step === 3 && (
        <Card className="p-6 space-y-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900">3. Select Date & Time Slot</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-2">Pickup Date</label>
              <Input
                type="date"
                value={scheduledDate}
                onChange={e => setScheduledDate(e.target.value)}
                min={todayStr}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-2">Time Slot</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {TIME_SLOTS.map(slot => (
                  <button
                    key={slot.id}
                    onClick={() => setTimeSlot(slot.time)}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      timeSlot === slot.time
                        ? 'border-brand-600 bg-brand-600 text-white shadow-xs'
                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{slot.icon}</span> {slot.label} ({slot.time})
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
            <Button size="md" onClick={() => setStep(4)} rightIcon={<ArrowRight className="w-4 h-4" />}>
              Confirm Address
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 4: ADDRESS CONFIRMATION */}
      {step === 4 && (
        <Card className="p-6 space-y-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900">4. Confirm Doorstep Address</h3>
          <div className="space-y-3">
            {addresses.length === 0 ? (
              <div className="p-4 rounded-2xl bg-gray-50 border-2 border-brand-500/30 flex items-start gap-4">
                <MapPin className="w-6 h-6 text-brand-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-gray-900">Flat 402, Green Valley Apartments</div>
                  <div className="text-xs text-gray-500">Off Link Road, Andheri West, Mumbai - 400053</div>
                  <Badge variant="brand" className="mt-2 text-[10px]">Primary Doorstep Address</Badge>
                </div>
              </div>
            ) : (
              addresses.map(addr => (
                <div
                  key={addr.id}
                  onClick={() => setSelectedAddress(addr)}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-4 ${
                    selectedAddress?.id === addr.id
                      ? 'border-brand-600 bg-brand-50/50 shadow-xs'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <MapPin className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-900">{addr.label}</span>
                      {addr.isDefault && <Badge variant="brand" className="text-[10px]">Default</Badge>}
                    </div>
                    <div className="text-xs text-gray-600">{addr.line1}, {addr.line2 ? `${addr.line2}, ` : ''}{addr.city} - {addr.pincode}</div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={() => setStep(3)}>Back</Button>
            <Button size="md" onClick={() => setStep(5)} rightIcon={<ArrowRight className="w-4 h-4" />}>
              Proceed to Payment
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 5: PAYMENT SUMMARY */}
      {step === 5 && (
        <Card className="p-6 space-y-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900">5. Payment & Order Summary</h3>

          {/* Error Banner */}
          {bookingError && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
              <span>{bookingError}</span>
            </div>
          )}

          <div className="bg-gray-50 p-4 rounded-2xl space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">Base Service Charge ({quantity})</span>
              <span className="font-bold text-gray-900">₹{serviceFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">GST (18%)</span>
              <span className="font-bold text-gray-900">₹{gst.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-3 flex justify-between text-sm font-extrabold">
              <span className="text-gray-900">Total Payable</span>
              <span className="text-brand-700">₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">Select Payment Mode</label>
            <div className="grid grid-cols-3 gap-3">
              {(['UPI', 'CARD', 'CASH'] as const).map(mode => (
                <button
                  key={mode}
                  onClick={() => setPaymentMethod(mode)}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    paymentMethod === mode
                      ? 'border-brand-600 bg-brand-50 text-brand-700'
                      : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {mode === 'UPI' ? '📲 UPI' : mode === 'CARD' ? '💳 Card' : '💵 Cash on Delivery'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={() => setStep(4)}>Back</Button>
            <Button size="lg" onClick={handleCreatePickup} isLoading={isSubmitting}>
              Confirm & Book Pickup
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 6: SUCCESS CONFIRMATION */}
      {step === 6 && (
        <Card className="p-8 text-center space-y-6 bg-gradient-to-b from-white to-green-50/50 shadow-md">
          <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto text-3xl font-extrabold">
            ✓
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-gray-900">Pickup Booked Successfully!</h2>
            <p className="text-xs text-gray-500">Your request ID is <span className="font-bold text-gray-900">{createdPickupId}</span>. A driver will be assigned shortly.</p>
          </div>

          <div className="flex items-center justify-center gap-4 pt-2">
            <Link href={ROUTES.tracking}>
              <Button size="md" variant="primary">
                Track Driver Live
              </Button>
            </Link>
            <Link href={ROUTES.appPickups}>
              <Button size="md" variant="outline">
                View My Pickups
              </Button>
            </Link>
          </div>
        </Card>
      )}
    </div>
  )
}
