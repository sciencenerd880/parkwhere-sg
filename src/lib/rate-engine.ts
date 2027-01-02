import { mallRatesData } from "@/data/mall-rates"
import type { MallRateConfig, TimeBandRate } from "@/data/mall-types"
import type { DayTypeOverride } from "@/types"

export type { MallRateConfig, TimeBandRate }

export interface RateCalculationResult {
  estimatedCost: number | null
  breakdown: string[]
  rateSummary: string
  isFree: boolean
  gracePeriodMins: number
  isMall: boolean
  mallName?: string
  mallId?: string
  entranceLabel?: string
  remarks?: string
  perEntryNudge?: string | null
  rateUnverified?: boolean
}

const MALL_DATABASE: MallRateConfig[] = mallRatesData

export function getAllMalls(): MallRateConfig[] {
  return MALL_DATABASE
}

// Known central area postal / keywords for HDB & URA
const CENTRAL_AREA_KEYWORDS = [
  "CANTONMENT",
  "DUXTON",
  "CHINATOWN",
  "ALBERT CENTRE",
  "BRAS BASAH",
  "WATERLOO",
  "QUEEN STREET",
  "ROCHOR",
  "SELEGIE",
  "TANJONG PAGAR",
  "TELOK AYER",
  "AMOY",
  "SMITH STREET",
  "KRETA AYER",
  "OUTRAM",
  "BEACH ROAD",
  "NORTH BRIDGE",
  "SOUTH BRIDGE",
  "MAXWELL",
]

export function isCentralArea(address: string, carparkNo: string): boolean {
  const upperAddr = (address + " " + carparkNo).toUpperCase()
  return CENTRAL_AREA_KEYWORDS.some((kw) => upperAddr.includes(kw))
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function matchesKeyword(text: string, keyword: string): boolean {
  const kw = keyword.trim().toUpperCase()
  // Ignore 1–2 char abbreviations (e.g. "AH", "WH", "RH") for LTA/HDB carpark matching;
  // they remain searchable in mall-search.ts without hijacking HDB carpark IDs like AH1.
  if (kw.length < 3) return false
  if (kw.length <= 5) {
    const pattern = new RegExp(`(^|[^A-Z0-9])${escapeRegex(kw)}([^A-Z0-9]|$)`)
    return pattern.test(text)
  }
  return text.includes(kw)
}

export function matchMall(
  address: string,
  carparkNo: string,
): MallRateConfig | null {
  const upperNo = carparkNo.toUpperCase()
  if (upperNo.startsWith("MALL_")) {
    const id = upperNo.slice(5)
    const byId = MALL_DATABASE.find((m) => m.id.toUpperCase() === id)
    if (byId) return byId
  }

  const text = `${address} ${carparkNo}`.toUpperCase()
  for (const mall of MALL_DATABASE) {
    if (mall.keywords.some((kw) => matchesKeyword(text, kw))) {
      return mall
    }
  }
  return null
}

function parseTimeToMinutes(timeStr: string, isEnd = false): number {
  const [h, m] = timeStr.split(":").map(Number)
  let total = h * 60 + m
  if (isEnd && m === 59) {
    total += 1
  }
  return total
}

function resolveDayOfWeek(
  arrivalDate: Date,
  dayTypeOverride: DayTypeOverride = "auto",
): number {
  if (dayTypeOverride === "sunday") return 0
  if (dayTypeOverride === "saturday") return 6
  if (dayTypeOverride === "weekday") return 2
  return arrivalDate.getDay()
}

function formatBandStartLabel(startStr: string): string {
  const [h, m] = startStr.split(":").map(Number)
  const suffix = h >= 12 ? "PM" : "AM"
  const h12 = h % 12 === 0 ? 12 : h % 12
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, "0")} ${suffix}`
}

/**
 * Calculates estimated parking fee for any Singapore carpark.
 */
export function calculateParkingFee(
  address: string,
  carparkNo: string,
  agency: string,
  arrivalDate: Date = new Date(),
  durationMinutes: number = 120,
  dayTypeOverride: DayTypeOverride = "auto",
): RateCalculationResult {
  const mall = matchMall(address, carparkNo)

  if (mall) {
    return calculateMallFee(mall, arrivalDate, durationMinutes, dayTypeOverride)
  }

  // Never silently apply HDB $0.60/30m fallback rates to unmapped LTA commercial/mall carparks
  if (agency.toUpperCase() === "LTA") {
    return {
      estimatedCost: null,
      breakdown: [
        "Private/commercial carpark — verified tariff not yet in our database.",
      ],
      rateSummary: "Rates unverified",
      isFree: false,
      gracePeriodMins: 10,
      isMall: false,
      rateUnverified: true,
      remarks:
        "Live lot count is from LTA DataMall. Check onsite gantry signage for current commercial rates.",
    }
  }

  return calculatePublicHdbUraFee(
    address,
    carparkNo,
    agency,
    arrivalDate,
    durationMinutes,
    dayTypeOverride,
  )
}

function calculateMallFee(
  mall: MallRateConfig,
  arrivalDate: Date,
  durationMinutes: number,
  dayTypeOverride: DayTypeOverride = "auto",
): RateCalculationResult {
  const grace = mall.gracePeriodMins ?? 10
  if (durationMinutes <= grace) {
    return {
      estimatedCost: 0,
      breakdown: [`Stay under ${grace} min grace period: $0.00`],
      rateSummary: `Free (< ${grace} mins)`,
      isFree: true,
      gracePeriodMins: grace,
      isMall: true,
      mallName: mall.name,
      mallId: mall.id,
      entranceLabel: mall.entranceLabel,
      remarks: mall.remarks,
    }
  }

  const dayOfWeek = resolveDayOfWeek(arrivalDate, dayTypeOverride)
  let schedule: TimeBandRate[]
  let dayLabel = "Weekday"

  if (dayOfWeek === 0) {
    schedule = mall.sundayAndPh
    dayLabel = "Sunday/PH"
  } else if (dayOfWeek === 6) {
    schedule = mall.saturday
    dayLabel = "Saturday"
  } else {
    schedule = mall.weekday
    dayLabel = "Weekday"
  }

  const arrMins = arrivalDate.getHours() * 60 + arrivalDate.getMinutes()
  
  // Find matching band
  let matchedBand: TimeBandRate | null = null
  for (const band of schedule) {
    const startMins = parseTimeToMinutes(band.start, false)
    let endMins = parseTimeToMinutes(band.end, true)
    if (endMins === 0 || endMins < startMins) endMins += 24 * 60

    let currentArr = arrMins
    if (currentArr < startMins && endMins > 24 * 60) {
      currentArr += 24 * 60
    }

    if (currentArr >= startMins && currentArr < endMins) {
      matchedBand = band
      break
    }
  }

  if (!matchedBand && schedule.length > 0) {
    matchedBand = schedule[0]
  }

  if (!matchedBand) {
    return {
      estimatedCost: 3.0,
      breakdown: ["Standard mall rate estimated: $3.00"],
      rateSummary: "Est. $3.00",
      isFree: false,
      gracePeriodMins: grace,
      isMall: true,
      mallName: mall.name,
      mallId: mall.id,
      entranceLabel: mall.entranceLabel,
      remarks: mall.remarks,
    }
  }

  const breakdown: string[] = []
  let totalCost = 0

  if (matchedBand.perEntry !== undefined) {
    totalCost = matchedBand.perEntry
    breakdown.push(
      matchedBand.perEntry === 0
        ? `${dayLabel} (${matchedBand.start}–${matchedBand.end}) Free parking`
        : `${dayLabel} (${matchedBand.start}–${matchedBand.end}) Per entry: $${matchedBand.perEntry.toFixed(2)}`,
    )
  } else if (matchedBand.perMinute !== undefined) {
    totalCost = durationMinutes * matchedBand.perMinute
    breakdown.push(
      `${durationMinutes} mins × $${matchedBand.perMinute.toFixed(3).replace(/0$/, "")}/min: $${totalCost.toFixed(2)}`,
    )
    if (matchedBand.maxCap !== undefined && totalCost > matchedBand.maxCap) {
      totalCost = matchedBand.maxCap
      breakdown.push(`Daily maximum cap applied: $${matchedBand.maxCap.toFixed(2)}`)
    }
  } else {
    let remainingMinutes = durationMinutes

    if (matchedBand.firstFourHours !== undefined) {
      totalCost += matchedBand.firstFourHours
      const blockUsed = Math.min(240, remainingMinutes)
      breakdown.push(`1st 4 hours: $${matchedBand.firstFourHours.toFixed(2)}`)
      remainingMinutes -= blockUsed
    } else if (matchedBand.firstTwoHours !== undefined) {
      totalCost += matchedBand.firstTwoHours
      const blockUsed = Math.min(120, remainingMinutes)
      breakdown.push(`1st 2 hours: $${matchedBand.firstTwoHours.toFixed(2)}`)
      remainingMinutes -= blockUsed
    } else if (matchedBand.firstHour !== undefined) {
      totalCost += matchedBand.firstHour
      const blockUsed = Math.min(60, remainingMinutes)
      breakdown.push(`1st hour: $${matchedBand.firstHour.toFixed(2)}`)
      remainingMinutes -= blockUsed
    } else if (matchedBand.firstHalfHour !== undefined) {
      totalCost += matchedBand.firstHalfHour
      const blockUsed = Math.min(30, remainingMinutes)
      breakdown.push(`1st 30 mins: $${matchedBand.firstHalfHour.toFixed(2)}`)
      remainingMinutes -= blockUsed
    }

    if (remainingMinutes > 0 && matchedBand.subsequentQuarterHour !== undefined) {
      const quarterBlocks = Math.ceil(remainingMinutes / 15)
      const subCost = quarterBlocks * matchedBand.subsequentQuarterHour
      totalCost += subCost
      breakdown.push(
        `Subsequent ${quarterBlocks * 15} mins (${quarterBlocks} × $${matchedBand.subsequentQuarterHour.toFixed(2)}): $${subCost.toFixed(2)}`,
      )
    } else if (remainingMinutes > 0 && matchedBand.subsequentHalfHour !== undefined) {
      const halfHourBlocks = Math.ceil(remainingMinutes / 30)
      const subCost = halfHourBlocks * matchedBand.subsequentHalfHour
      totalCost += subCost
      breakdown.push(
        `Subsequent ${halfHourBlocks * 30} mins (${halfHourBlocks} × $${matchedBand.subsequentHalfHour.toFixed(2)}): $${subCost.toFixed(2)}`,
      )
    }

    if (matchedBand.maxCap !== undefined && totalCost > matchedBand.maxCap) {
      totalCost = matchedBand.maxCap
      breakdown.push(`Daily maximum cap applied: $${matchedBand.maxCap.toFixed(2)}`)
    }
  }

  // Check if a cheaper flat per-entry window starts within the next 45 minutes
  let perEntryNudge: string | null = null
  if (matchedBand.perEntry === undefined) {
    for (const band of schedule) {
      if (band.perEntry === undefined) continue
      const bandStart = parseTimeToMinutes(band.start, false)
      const waitMins = bandStart - arrMins
      if (waitMins > 0 && waitMins <= 45) {
        const potentialSavings = Number((totalCost - band.perEntry).toFixed(2))
        if (potentialSavings >= 0.5) {
          perEntryNudge =
            band.perEntry === 0
              ? `Wait ${waitMins}m (${formatBandStartLabel(band.start)}) → Free parking, save $${potentialSavings.toFixed(2)}`
              : `Wait ${waitMins}m (${formatBandStartLabel(band.start)}) → $${band.perEntry.toFixed(2)}/entry, save $${potentialSavings.toFixed(2)}`
          break
        }
      }
    }
  }

  const rateSummary =
    matchedBand.perEntry !== undefined
      ? matchedBand.perEntry === 0
        ? "Free parking"
        : `$${matchedBand.perEntry.toFixed(2)}/entry`
      : matchedBand.perMinute !== undefined
        ? `$${(matchedBand.perMinute * 60).toFixed(2)}/hr`
        : matchedBand.firstFourHours !== undefined
          ? `$${matchedBand.firstFourHours.toFixed(2)} 1st 4h`
          : matchedBand.firstTwoHours !== undefined
            ? `$${matchedBand.firstTwoHours.toFixed(2)} 1st 2h`
            : matchedBand.firstHour !== undefined
              ? `$${matchedBand.firstHour.toFixed(2)} 1st hr`
              : matchedBand.firstHalfHour !== undefined
                ? `$${matchedBand.firstHalfHour.toFixed(2)} 1st 30m`
                : matchedBand.subsequentHalfHour !== undefined
                  ? `$${matchedBand.subsequentHalfHour.toFixed(2)}/30m`
                  : `$${totalCost.toFixed(2)}`

  return {
    estimatedCost: Number(totalCost.toFixed(2)),
    breakdown,
    rateSummary,
    isFree: totalCost === 0,
    gracePeriodMins: grace,
    isMall: true,
    mallName: mall.name,
    mallId: mall.id,
    entranceLabel: mall.entranceLabel,
    remarks: mall.remarks,
    perEntryNudge,
  }
}

function calculatePublicHdbUraFee(
  address: string,
  carparkNo: string,
  agency: string,
  arrivalDate: Date,
  durationMinutes: number,
  dayTypeOverride: DayTypeOverride = "auto",
): RateCalculationResult {
  const grace = 10
  if (durationMinutes <= grace) {
    return {
      estimatedCost: 0,
      breakdown: [`Stay under ${grace} min grace period: $0.00`],
      rateSummary: `Free (< ${grace} mins)`,
      isFree: true,
      gracePeriodMins: grace,
      isMall: false,
    }
  }

  const isCentral = isCentralArea(address, carparkNo)
  const dayOfWeek = resolveDayOfWeek(arrivalDate, dayTypeOverride)
  const isSunday = dayOfWeek === 0
  const breakdown: string[] = []

  // Check Sunday Free Parking (7:30am to 10:30pm) for non-central HDB
  if (isSunday && !isCentral && agency.toUpperCase() === "HDB") {
    const arrHours = arrivalDate.getHours() + arrivalDate.getMinutes() / 60
    const depHours = arrHours + durationMinutes / 60
    if (arrHours >= 7.5 && depHours <= 22.5) {
      return {
        estimatedCost: 0,
        breakdown: ["Sunday Free Parking Scheme (7:30am – 10:30pm): $0.00"],
        rateSummary: "Free (Sunday FPS)",
        isFree: true,
        gracePeriodMins: grace,
        isMall: false,
        remarks: "HDB Free Parking Scheme active on Sundays / Public Holidays.",
      }
    }
  }

  // Calculate 30-min blocks
  const numBlocks = Math.ceil(durationMinutes / 30)
  let totalCost = 0
  let dayBlocks = 0
  let normalBlocks = 0

  let curr = new Date(arrivalDate.getTime())

  for (let i = 0; i < numBlocks; i++) {
    const hours = curr.getHours() + curr.getMinutes() / 60
    const currDay =
      dayTypeOverride === "auto" ? curr.getDay() : dayOfWeek
    const isPeakCentral =
      isCentral &&
      currDay !== 0 && // Not Sunday
      hours >= 7.0 &&
      hours < 17.0 // 7am to 5pm Mon-Sat

    if (isPeakCentral) {
      totalCost += 1.20
      dayBlocks++
    } else {
      totalCost += 0.60
      normalBlocks++
    }

    curr = new Date(curr.getTime() + 30 * 60 * 1000)
  }

  // Apply HDB Night Parking Cap ($5.00 max for 10:30pm to 7:00am)
  const isNightStay =
    arrivalDate.getHours() >= 22 || arrivalDate.getHours() < 7
  if (isNightStay && totalCost > 5.0 && durationMinutes >= 300) {
    totalCost = 5.0
    breakdown.push("HDB Night Parking Cap applied (10:30pm – 7:00am): $5.00")
  } else {
    if (dayBlocks > 0) {
      breakdown.push(
        `Central Area Peak (${dayBlocks} × 30m @ $1.20): $${(dayBlocks * 1.2).toFixed(2)}`,
      )
    }
    if (normalBlocks > 0) {
      breakdown.push(
        `Standard Rate (${normalBlocks} × 30m @ $0.60): $${(normalBlocks * 0.6).toFixed(2)}`,
      )
    }
  }

  const rateSummary = dayBlocks > 0 ? "$1.20/30m" : "$0.60/30m"

  return {
    estimatedCost: Number(totalCost.toFixed(2)),
    breakdown,
    rateSummary,
    isFree: totalCost === 0,
    gracePeriodMins: grace,
    isMall: false,
    remarks: isCentral
      ? "Central Area: $1.20/30m (7am–5pm Mon–Sat), $0.60/30m other times."
      : "Standard HDB/URA: $0.60 per half hour. Night cap $5.00.",
  }
}
