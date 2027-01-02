export interface Destination {
  lat: number
  lng: number
  name: string
  address: string
}

export interface LtaCarpark {
  carParkId: string
  agency: "HDB" | "LTA" | "URA"
  development: string
  area: string
  lat: number
  lng: number
  availableLots: number
}

export type AvailabilityStatus =
  | "healthy"
  | "limited"
  | "very_limited"
  | "full"
  | "unknown"

export type DayTypeOverride = "auto" | "weekday" | "saturday" | "sunday"

export type CarparkSortBy = "smart" | "nearest" | "cheapest" | "most_lots"

export interface EvConnectorGroup {
  plugType: string
  powerType: "AC" | "DC" | "Unknown"
  powerKw: number | null
  available: number
  total: number
  priceKwh: number | null
  operator: string
}

export interface EvChargingInfo {
  availableLots: number
  totalLots: number
  hasFastDc: boolean
  maxPowerKw: number | null
  acTotal: number
  dcTotal: number
  operators: string[]
  minPriceKwh: number | null
  maxPriceKwh: number | null
  position?: string
  operationHours?: string
  connectors: EvConnectorGroup[]
  lastUpdated: string | null
}

export interface EvStation {
  id: string
  name: string
  address: string
  postalCode: string
  lat: number
  lng: number
  availableLots: number
  totalLots: number
  hasFastDc: boolean
  maxPowerKw: number | null
  acTotal: number
  dcTotal: number
  operators: string[]
  minPriceKwh: number | null
  maxPriceKwh: number | null
  position: string
  operationHours: string
  connectors: EvConnectorGroup[]
}

export interface CarparkWithDistance {
  carparkNo: string
  address: string
  lat: number
  lng: number
  agency: string
  distance: number
  lotsAvailable: number | null
  totalLots: number | null
  lastUpdated: string | null
  availabilityStatus: AvailabilityStatus
  estimatedCost?: number | null
  rateSummary?: string
  rateBreakdown?: string[]
  isMall?: boolean
  mallName?: string
  mallId?: string
  entranceLabel?: string
  hasEntrancePin?: boolean
  remarks?: string
  gracePeriodMins?: number
  savingsVsNearbyMall?: number | null
  perEntryNudge?: string | null
  rateUnverified?: boolean
  evCharging?: EvChargingInfo | null
}

export interface OneMapSearchResult {
  lat: number
  lng: number
  name: string
  address: string
}

export interface MapViewState {
  latitude: number
  longitude: number
  zoom: number
}

export interface UserLocation {
  lat: number
  lng: number
  accuracy: number
  timestamp: number
}

export type LocationPermission = "prompt" | "granted" | "denied" | "error"

export interface ParkedCarSession {
  carparkNo: string
  address: string
  lat: number
  lng: number
  agency?: string
  parkedAt: string // ISO timestamp
  deck?: string
  lotNumber?: string
  photoUrl?: string
  notes?: string
}
