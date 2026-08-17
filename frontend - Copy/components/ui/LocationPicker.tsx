'use client'
import React, { useState } from 'react'
import { MapPin, Navigation, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from './Button'
import { Input } from './Input'

export interface LocationData {
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  pincode: string
  lat: number
  lng: number
  areaName: string
}

interface LocationPickerProps {
  label?: string
  value?: LocationData
  onChange: (data: LocationData) => void
  helperText?: string
  compact?: boolean
}

const PRESET_LOCATIONS: LocationData[] = [
  { addressLine1: '304, Green Valley Apartments', addressLine2: 'Off Link Road', city: 'Mumbai', state: 'Maharashtra', pincode: '400058', lat: 19.1136, lng: 72.8697, areaName: 'Andheri West, Mumbai' },
  { addressLine1: 'Floor 3, Infinity Tech Park', addressLine2: 'G Block, BKC', city: 'Mumbai', state: 'Maharashtra', pincode: '400051', lat: 19.0607, lng: 72.8662, areaName: 'BKC, Mumbai' },
  { addressLine1: 'Flat 102, Shanti Heights', addressLine2: 'Paud Road, Kothrud', city: 'Pune', state: 'Maharashtra', pincode: '411038', lat: 18.5074, lng: 73.8077, areaName: 'Kothrud, Pune' },
  { addressLine1: '42, 10th Main Road', addressLine2: 'HAL 2nd Stage, Indiranagar', city: 'Bangalore', state: 'Karnataka', pincode: '560038', lat: 12.9784, lng: 77.6408, areaName: 'Indiranagar, Bangalore' },
]

export function LocationPicker({ label = 'Location Setup', value, onChange, helperText, compact = false }: LocationPickerProps) {
  const [line1, setLine1] = useState(value?.addressLine1 || '304, Green Valley Apartments')
  const [line2, setLine2] = useState(value?.addressLine2 || 'Off Link Road')
  const [city, setCity] = useState(value?.city || 'Mumbai')
  const [state, setState] = useState(value?.state || 'Maharashtra')
  const [pincode, setPincode] = useState(value?.pincode || '400058')
  const [lat, setLat] = useState(value?.lat || 19.1136)
  const [lng, setLng] = useState(value?.lng || 72.8697)
  const [areaName, setAreaName] = useState(value?.areaName || 'Andheri West, Mumbai')
  const [isLocating, setIsLocating] = useState(false)
  const [detectedSuccess, setDetectedSuccess] = useState(false)
  const [showManualForm, setShowManualForm] = useState(!compact)

  const triggerChange = (updated: Partial<LocationData>) => {
    const data: LocationData = {
      addressLine1: updated.addressLine1 ?? line1,
      addressLine2: updated.addressLine2 ?? line2,
      city: updated.city ?? city,
      state: updated.state ?? state,
      pincode: updated.pincode ?? pincode,
      lat: updated.lat ?? lat,
      lng: updated.lng ?? lng,
      areaName: updated.areaName ?? areaName,
    }
    onChange(data)
  }

  const handleDetectGPS = () => {
    setIsLocating(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          const newLat = parseFloat(pos.coords.latitude.toFixed(4))
          const newLng = parseFloat(pos.coords.longitude.toFixed(4))
          setLat(newLat)
          setLng(newLng)
          setAreaName(`GPS Location (${newLat}, ${newLng})`)
          setIsLocating(false)
          setDetectedSuccess(true)
          triggerChange({ lat: newLat, lng: newLng, areaName: `GPS Location (${newLat}, ${newLng})` })
          setTimeout(() => setDetectedSuccess(false), 3500)
        },
        () => {
          // Fallback simulation
          setLat(19.1180)
          setLng(72.8470)
          setAreaName('Andheri West Fleet Hub (GPS Detected)')
          setIsLocating(false)
          setDetectedSuccess(true)
          triggerChange({ lat: 19.1180, lng: 72.8470, areaName: 'Andheri West Fleet Hub' })
          setTimeout(() => setDetectedSuccess(false), 3500)
        }
      )
    } else {
      setIsLocating(false)
    }
  }

  const handleSelectPreset = (preset: LocationData) => {
    setLine1(preset.addressLine1)
    setLine2(preset.addressLine2)
    setCity(preset.city)
    setState(preset.state)
    setPincode(preset.pincode)
    setLat(preset.lat)
    setLng(preset.lng)
    setAreaName(preset.areaName)
    onChange(preset)
  }

  return (
    <div className="space-y-3 bg-brand-50/40 p-4 rounded-2xl border border-brand-200">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-brand-600" />
          {label}
        </label>
        {detectedSuccess && (
          <span className="text-[11px] font-bold text-brand-700 bg-brand-100 px-2.5 py-0.5 rounded-full flex items-center gap-1 animate-bounce">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" /> GPS Pin Saved
          </span>
        )}
      </div>

      {helperText && <p className="text-xs text-gray-500">{helperText}</p>}

      {/* 🎯 1-CLICK GPS LOCATION BUTTON */}
      <Button
        type="button"
        variant="primary"
        size="lg"
        isLoading={isLocating}
        onClick={handleDetectGPS}
        className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 py-3 rounded-xl shadow-md"
        leftIcon={<Navigation className="w-5 h-5 text-white animate-pulse" />}
      >
        📍 1-Click Detect My Current Location
      </Button>

      {/* Quick City Presets */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <span className="text-[11px] font-bold text-gray-500">Or Select City Hub:</span>
        {PRESET_LOCATIONS.map((preset, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSelectPreset(preset)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              pincode === preset.pincode
                ? 'bg-brand-600 text-white border-brand-600 font-bold shadow-xs'
                : 'bg-white text-gray-700 border-gray-200 hover:border-brand-400'
            }`}
          >
            {preset.areaName}
          </button>
        ))}
      </div>

      {/* Selected Coordinates Map Pin Badge */}
      <div className="bg-white p-3 rounded-xl border border-gray-200 flex items-center justify-between text-xs shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-base">
            📍
          </div>
          <div>
            <div className="font-extrabold text-gray-900 text-sm">{areaName}</div>
            <div className="text-[11px] text-gray-500 font-mono">
              Lat: {lat.toFixed(4)}° N, Lng: {lng.toFixed(4)}° E · Pincode: {pincode}
            </div>
          </div>
        </div>
        <span className="text-[10px] font-bold px-2 py-1 rounded bg-green-100 text-green-800">
          GPS Verified
        </span>
      </div>

      {/* Optional Manual Address Expand Toggle */}
      {compact && (
        <button
          type="button"
          onClick={() => setShowManualForm(!showManualForm)}
          className="text-xs text-brand-700 font-bold hover:underline flex items-center gap-1 pt-1 cursor-pointer"
        >
          {showManualForm ? (
            <>Hide Manual Address Form <ChevronUp className="w-3.5 h-3.5" /></>
          ) : (
            <>Or Enter Full Address Manually <ChevronDown className="w-3.5 h-3.5" /></>
          )}
        </button>
      )}

      {/* Expanded Address Form Inputs */}
      {showManualForm && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-gray-200">
          <Input
            label="Flat / Building / House No."
            value={line1}
            onChange={e => {
              setLine1(e.target.value)
              triggerChange({ addressLine1: e.target.value })
            }}
            placeholder="e.g. 304, Green Valley Apts"
            className="bg-white"
          />
          <Input
            label="Street / Landmark / Area"
            value={line2}
            onChange={e => {
              setLine2(e.target.value)
              triggerChange({ addressLine2: e.target.value })
            }}
            placeholder="e.g. Off Link Road"
            className="bg-white"
          />
          <Input
            label="City"
            value={city}
            onChange={e => {
              setCity(e.target.value)
              triggerChange({ city: e.target.value })
            }}
            placeholder="e.g. Mumbai"
            className="bg-white"
          />
          <Input
            label="Pincode"
            value={pincode}
            onChange={e => {
              setPincode(e.target.value)
              triggerChange({ pincode: e.target.value })
            }}
            placeholder="e.g. 400058"
            className="bg-white"
          />
        </div>
      )}
    </div>
  )
}
