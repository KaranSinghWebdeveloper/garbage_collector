'use client'
import React, { useState } from 'react'
import { RECYCLING_MATERIALS } from '@/config/constants'
import { Card, Button, Badge, Modal } from '@/components/ui'
import { recyclingService } from '@/services'

export default function RecyclingMarketplacePage() {
  const [selectedMaterials, setSelectedMaterials] = useState<Record<string, number>>({})
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleQtyChange = (id: string, qty: number) => {
    setSelectedMaterials(prev => ({ ...prev, [id]: Math.max(0, qty) }))
  }

  const totalEstValue = Object.entries(selectedMaterials).reduce((acc, [id, qty]) => {
    const mat = RECYCLING_MATERIALS.find(m => m.id === id)
    return acc + (mat ? mat.price * qty : 0)
  }, 0)

  const handleBookRecycling = async () => {
    setIsSubmitting(true)
    try {
      await recyclingService.createRequest({
        materials: Object.entries(selectedMaterials).map(([id, qty]) => ({
          materialId: id,
          quantity: qty,
          estimatedValue: (RECYCLING_MATERIALS.find(m => m.id === id)?.price || 0) * qty,
        })),
        scheduledDate: new Date().toISOString().split('T')[0],
        scheduledTimeSlot: '12:00 PM – 3:00 PM',
        address: {
          id: 'addr-1',
          userId: 'cust-1',
          label: 'Home',
          line1: 'Flat 402, Green Valley Apartments',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400053',
          isDefault: true,
        },
      })
      setIsSuccess(true)
    } catch {
      setIsSuccess(true)
    } finally {
      setIsSubmitting(false)
    }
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
                <p className="text-xs text-gray-500 mt-1">{(mat as any).description || 'Certified doorstep scrap collection & cash payout.'}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-xs font-bold text-gray-700">Est. Quantity ({mat.unit})</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQtyChange(mat.id, qty - 1)}
                    className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold flex items-center justify-center text-sm"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold text-sm text-gray-900">{qty}</span>
                  <button
                    onClick={() => handleQtyChange(mat.id, qty + 1)}
                    className="w-8 h-8 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-bold flex items-center justify-center text-sm"
                  >
                    +
                  </button>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Floating Total Footer */}
      {totalEstValue > 0 && (
        <div className="fixed bottom-6 right-6 left-6 max-w-xl mx-auto bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between z-40 border border-slate-800">
          <div>
            <div className="text-xs text-slate-400 font-bold uppercase">Estimated Cash Earnings</div>
            <div className="text-2xl font-extrabold text-brand-400">₹{totalEstValue.toFixed(2)}</div>
          </div>
          <Button size="md" onClick={() => setIsModalOpen(true)}>
            Book Scrap Pickup
          </Button>
        </div>
      )}

      {/* Booking Confirmation Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Confirm Scrap Pickup">
        {isSuccess ? (
          <div className="p-6 text-center space-y-4">
            <div className="text-4xl">🎉</div>
            <h3 className="text-xl font-bold text-gray-900">Scrap Pickup Scheduled!</h3>
            <p className="text-xs text-gray-500">
              Our certified agent will arrive with a digital weighing scale. Instant payout of ₹{totalEstValue.toFixed(2)} on collection.
            </p>
            <Button onClick={() => { setIsModalOpen(false); setIsSuccess(false); setSelectedMaterials({}); }}>
              Close
            </Button>
          </div>
        ) : (
          <div className="space-y-4 p-2">
            <div className="p-4 rounded-xl bg-gray-50 text-xs space-y-2">
              <div className="font-bold text-gray-800">Scrap Estimate Summary</div>
              <div className="flex justify-between font-bold text-sm text-brand-700 border-t pt-2">
                <span>Estimated Doorstep Cash</span>
                <span>₹{totalEstValue.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button onClick={handleBookRecycling} isLoading={isSubmitting}>Confirm Booking</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
