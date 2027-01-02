export interface TimeBandRate {
  start: string // "HH:mm"
  end: string // "HH:mm"
  firstHalfHour?: number
  firstHour?: number
  firstTwoHours?: number
  firstFourHours?: number
  subsequentQuarterHour?: number
  subsequentHalfHour?: number
  perMinute?: number
  perEntry?: number
  maxCap?: number
}

export type MallRegion =
  | "East"
  | "North-East"
  | "North"
  | "Central"
  | "South"
  | "West"

export type VenueCategory = "mall" | "hospital" | "polyclinic" | "medical"

export interface MallRateConfig {
  id: string
  keywords: string[]
  name: string
  /** Venue category (defaults to "mall" when omitted) */
  category?: VenueCategory
  /** Street address (used as fallback metadata) */
  address?: string
  /** Verified WGS84 latitude of the carpark entrance (gantry/ramp), not building centroid */
  entranceLat?: number
  /** Verified WGS84 longitude of the carpark entrance (gantry/ramp), not building centroid */
  entranceLng?: number
  /** Human-readable entrance road hint, e.g. "Enter via East Coast Rd" */
  entranceLabel?: string
  /** Geographic region in Singapore */
  region?: MallRegion
  gracePeriodMins?: number
  weekday: TimeBandRate[]
  saturday: TimeBandRate[]
  sundayAndPh: TimeBandRate[]
  remarks?: string
}
