'use client'
import React, { useState } from 'react'
import { RECYCLING_MATERIALS } from '@/config/constants'
import { Card, Button, Badge, Modal, Input } from '@/components/ui'
import { recyclingService } from '@/services'
import { Recycle, CheckCircle2, ArrowRight } from 'lucide-react'

export default function RecyclingMarketplacePage() {
  const [selectedMaterials, setSelectedMaterials] = useState<Record<string, number>>({})
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleQtyChange = (id: string, qty: number) => {
    setSelectedMaterials(prev => ({ ...prev, [id]: Math.max(0, qty) }))
  }

  const totalEstValue = Object.entries(selectedMaterials).reduce((acc, [id, qty]) => {
    const mat = RECYCLING_MATERIALS.find(m => m.id === id)
    return acc + (mat ? mat.price * qty : 0)
  }, 0)

  const handleBookRecycling = async () => {
    await recyclingService.createRequest({
      materials: Object.entries(selectedMaterials).map(([id, qty]) => ({
        materialId: id,
        quantity: qty,
        estimatedValue: (RECYCLING_MATERIALS.find(m => m.id === id)?.price || 0) * qty,
      })),
      scheduledDate: '2024-08-18',
      scheduledTimeSlot: '12:00 PM – 3:00 PM',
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
    })
    setIsSuccess(true)
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Sell Your Recyclables</h1>
        <p className="text-sm text-gray-500">Doorstep weighing, instant digital cash payment, and certified eco-recycling.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {RECYCLING_MATERIALS.map(mat => {
          const qty = selectedMaterials[mat.id] || 0
          return (
            <Card key={mat.id} className="p-6 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{mat.icon}</span>
                  <Badge variant="brand">₹{mat.price} /{mat.unit}</Badge>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mt-3">{mat.name}</h3>
                <p className="text-xs text-gray-500 mt-1">Indicative doorstep buying rate.</p>
              </div>

              {/* Quantity selector */}
              <div className="flex items-center justify-between bg-gray-50 p-2 rounded-xl">
                <span className="text-xs font-semibold text-gray-600">Est. Weight ({mat.unit})</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQtyChange(mat.id, qty - 0.5)}
                    className="w-7 h-7 rounded-lg bg-white border border-gray-200 font-bold text-sm text-gray-700 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-gray-900">{qty}</span>
                  <button
                    onClick={() => handleQtyChange(mat.id, qty + 0.5)}
                    className="w-7 h-7 rounded-lg bg-white border border-gray-200 font-bold text-sm text-gray-700 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Floating total bar */}
      {totalEstValue > 0 && (
        <div className="fixed bottom-20 lg:bottom-8 left-4 right-4 lg:left-72 max-w-2xl mx-auto bg-gray-900 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between z-30 animate-fade-in-up">
          <div>
            <div className="text-xs text-gray-400">Estimated Total Value</div>
            <div className="text-xl font-extrabold text-brand-400">₹{totalEstValue.toFixed(2)}</div>
          </div>
          <Button variant="primary" onClick={() => setIsModalOpen(true)}>
            Schedule Collection
          </Button>
        </div>
      )}

      {/* Booking Confirmation Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Schedule Recycling Pickup">
        {isSuccess ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl">
              ✓
            </div>
            <h3 className="text-xl font-bold text-gray-900">Recycling Scheduled!</h3>
            <p className="text-xs text-gray-500">Our collector will visit your address on Aug 18 with a digital scale.</p>
            <Button className="w-full" onClick={() => setIsModalOpen(false)}>
              Done
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-3 bg-brand-50 rounded-xl text-xs text-brand-800">
              Est. Earnings: <span className="font-bold">₹{totalEstValue.toFixed(2)}</span>. Final payment will be calculated after doorstep weighing.
            </div>
            <Input label="Scheduled Date" type="date" defaultValue="2024-08-18" />
            <Input label="Preferred Time Window" defaultValue="12:00 PM – 3:00 PM" />
            <Button className="w-full" size="lg" onClick={handleBookRecycling}>
              Confirm & Book Pickup
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}
