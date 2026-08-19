'use client'
import React, { useState } from 'react'
import { MapPin, Navigation, CheckCircle2, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react'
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

// --- Reverse geocode using OpenStreetMap Nominatim (free, no API key needed) ---
async function reverseGeocode(lat: number, lng: number): Promise<Partial<LocationData>> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`
    const res = await fetch(url, {
      headers: { 'Accept-Language': 'en', 'User-Agent': 'GarbageCollectApp/1.0' },
    })
    if (!res.ok) throw new Error('Geocoding failed')
    const data = await res.json()
    const addr = data.address || {}

    // Extract fields from Nominatim response
    const road = addr.road || addr.pedestrian || addr.footway || ''
    const suburb = addr.suburb || addr.neighbourhood || addr.village || addr.locality || ''
    const city =
      addr.city || addr.town || addr.municipality || addr.county || addr.state_district || ''
    const state = addr.state || ''
    const pincode = addr.postcode || ''

    // Build human-readable lines
    const addressLine1 = [addr.house_number, road].filter(Boolean).join(', ') || suburb || road || 'Detected Location'
    const addressLine2 = suburb && suburb !== addressLine1 ? suburb : road && road !== addressLine1 ? road : ''
    const areaName = [suburb || road, city].filter(Boolean).join(', ') || data.display_name?.split(',').slice(0, 2).join(', ') || `${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E`

    return { addressLine1, addressLine2, city, state, pincode, areaName }
  } catch {
    return {
      addressLine1: 'Detected Location',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      areaName: `${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E`,
    }
  }
}

export function LocationPicker({ label = 'Location Setup', value, onChange, helperText, compact = false }: LocationPickerProps) {
  const [line1, setLine1] = useState(value?.addressLine1 || '')
  const [line2, setLine2] = useState(value?.addressLine2 || '')
  const [city, setCity] = useState(value?.city || '')
  const [state, setState] = useState(value?.state || '')
  const [pincode, setPincode] = useState(value?.pincode || '')
  const [lat, setLat] = useState(value?.lat || 0)
  const [lng, setLng] = useState(value?.lng || 0)
  const [areaName, setAreaName] = useState(value?.areaName || '')
  const [isLocating, setIsLocating] = useState(false)
  const [detectedSuccess, setDetectedSuccess] = useState(false)
  const [gpsError, setGpsError] = useState<string | null>(null)
  const [showManualForm, setShowManualForm] = useState(!compact)

  const applyLocation = (data: LocationData) => {
    setLine1(data.addressLine1)
    setLine2(data.addressLine2)
    setCity(data.city)
    setState(data.state)
    setPincode(data.pincode)
    setLat(data.lat)
    setLng(data.lng)
    setAreaName(data.areaName)
    onChange(data)
  }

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
    setGpsError(null)
    setIsLocating(true)

    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported by your browser.')
      setIsLocating(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const newLat = parseFloat(pos.coords.latitude.toFixed(6))
        const newLng = parseFloat(pos.coords.longitude.toFixed(6))

        // Show coords immediately while reverse geocoding
        setLat(newLat)
        setLng(newLng)
        setAreaName(`Fetching address for ${newLat.toFixed(4)}°N, ${newLng.toFixed(4)}°E...`)

        // Reverse geocode via OpenStreetMap Nominatim
        const geocoded = await reverseGeocode(newLat, newLng)

        const resolved: LocationData = {
          lat: newLat,
          lng: newLng,
          addressLine1: geocoded.addressLine1 || 'Detected Location',
          addressLine2: geocoded.addressLine2 || '',
          city: geocoded.city || '',
          state: geocoded.state || '',
          pincode: geocoded.pincode || '',
          areaName: geocoded.areaName || `${newLat.toFixed(4)}°N, ${newLng.toFixed(4)}°E`,
        }

        applyLocation(resolved)
        setIsLocating(false)
        setDetectedSuccess(true)
        setTimeout(() => setDetectedSuccess(false), 4000)
      },
      (err) => {
        setIsLocating(false)
        // Show a helpful error — no Mumbai fallback
        if (err.code === err.PERMISSION_DENIED) {
          setGpsError('Location permission denied. Please allow location access in your browser settings and try again.')
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          setGpsError('Location unavailable. Ensure GPS/Location services are enabled on your device.')
        } else if (err.code === err.TIMEOUT) {
          setGpsError('Location request timed out. Please try again.')
        } else {
          setGpsError('Could not detect location. Please enter your address manually below.')
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    )
  }

  const handleSelectPreset = (preset: LocationData) => {
    applyLocation(preset)
  }

  const hasLocation = lat !== 0 && lng !== 0

  return (
    <div className="space-y-3 bg-brand-50/40 p-4 rounded-2xl border border-brand-200">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-brand-600" />
          {label}
        </label>
        {detectedSuccess && (
          <span className="text-[11px] font-bold text-brand-700 bg-brand-100 px-2.5 py-0.5 rounded-full flex items-center gap-1 animate-bounce">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" /> Location Detected!
          </span>
        )}
      </div>

      {helperText && <p className="text-xs text-gray-500">{helperText}</p>}

      {/* 🎯 GPS DETECT BUTTON */}
      <Button
        type="button"
        variant="primary"
        size="lg"
        isLoading={isLocating}
        onClick={handleDetectGPS}
        className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 py-3 rounded-xl shadow-md"
        leftIcon={<Navigation className="w-5 h-5 text-white animate-pulse" />}
      >
        {isLocating ? 'Detecting your real location…' : '📍 1-Click Detect My Current Location'}
      </Button>

      {/* GPS Error */}
      {gpsError && (
        <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-500" />
          <span>{gpsError}</span>
        </div>
      )}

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

      {/* Detected Location Summary */}
      {hasLocation && (
        <div className="bg-white p-3 rounded-xl border border-gray-200 flex items-center justify-between text-xs shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-base">
              📍
            </div>
            <div>
              <div className="font-extrabold text-gray-900 text-sm">{areaName}</div>
              <div className="text-[11px] text-gray-500 font-mono">
                {lat.toFixed(4)}° N, {lng.toFixed(4)}° E{pincode ? ` · PIN: ${pincode}` : ''}
              </div>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-1 rounded bg-green-100 text-green-800">
            GPS Verified
          </span>
        </div>
      )}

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

      {/* Expanded Address Form Inputs — auto-filled from GPS, editable */}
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
            placeholder="e.g. New Delhi"
            className="bg-white"
          />
          <Input
            label="State"
            value={state}
            onChange={e => {
              setState(e.target.value)
              triggerChange({ state: e.target.value })
            }}
            placeholder="e.g. Delhi"
            className="bg-white"
          />
          <Input
            label="Pincode"
            value={pincode}
            onChange={e => {
              setPincode(e.target.value)
              triggerChange({ pincode: e.target.value })
            }}
            placeholder="e.g. 110001"
            className="bg-white"
          />
          <div className="flex items-end gap-2">
            <Input
              label="Latitude"
              value={lat !== 0 ? lat.toFixed(6) : ''}
              readOnly
              placeholder="Auto-detected"
              className="bg-gray-50 text-gray-500 text-xs font-mono"
            />
            <Input
              label="Longitude"
              value={lng !== 0 ? lng.toFixed(6) : ''}
              readOnly
              placeholder="Auto-detected"
              className="bg-gray-50 text-gray-500 text-xs font-mono"
            />
          </div>
        </div>
      )}
    </div>
  )
}
