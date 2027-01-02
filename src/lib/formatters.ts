/**
 * Human-friendly display formatters for Singapore carparks, EV operators, and distances.
 * Strips raw gov.sg / ACRA legal suffixes so every screen passes the 0.8-second glance test.
 */

const OPERATOR_BRAND_MAP: Array<[RegExp, string]> = [
  [/SP\s*MOBILITY|SP\s*GROUP/i, "SP"],
  [/SHELL/i, "Shell"],
  [/FASTPARKNCHARGE|FAST\s*PARK/i, "FastPark"],
  [/CHARGE\s*\+|CHARGEPLUS/i, "Charge+"],
  [/CDG\s*ENGIE|COMFORTDELGRO/i, "CDG Engie"],
  [/KEPPEL\s*VOLT|VOLT\s*SINGAPORE|\bVOLT\b/i, "Volt"],
  [/NOVOWATT/i, "NovoWatt"],
  [/TOTALENERGIES|BLUECHARGE/i, "Bluecharge"],
  [/TESLA/i, "Tesla"],
  [/MN\s*EV|MNEV/i, "MNEV"],
  [/POWER\s*UP/i, "PowerUp"],
  [/EVOLUTION/i, "EVolution"],
  [/GETGO/i, "GetGo"],
  [/Q\s*CHARGE/i, "Q Charge"],
  [/BLUESG/i, "BlueSG"],
  [/STARHUB/i, "StarHub"],
]

export function formatOperatorName(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) return "EV"

  for (const [pattern, label] of OPERATOR_BRAND_MAP) {
    if (pattern.test(trimmed)) return label
  }

  // Strip corporate legal suffixes (PTE. LTD., SINGAPORE, LIMITED, etc.)
  const cleaned = trimmed
    .replace(/\b(PTE\.?\s*LTD\.?|PRIVATE\s+LIMITED|LIMITED|LTD\.?|SINGAPORE|SG|HOLDINGS|SERVICES|ENERGY|MOBILITY)\b/gi, "")
    .replace(/[.,()]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()

  if (!cleaned) return trimmed.slice(0, 14)

  // Convert ALL-CAPS to clean Title Case
  if (cleaned === cleaned.toUpperCase()) {
    return cleaned
      .toLowerCase()
      .replace(/\b\w/g, (ch) => ch.toUpperCase())
  }
  return cleaned
}

const UPPERCASE_PRESERVE = new Set([
  "ION",
  "PLQ",
  "NEX",
  "IMM",
  "AMK",
  "MRT",
  "HDB",
  "URA",
  "IKEA",
  "SC",
  "II",
  "III",
  "IV",
  "MSCP",
  "CBD",
  "B1",
  "B2",
  "B3",
  "NTUC",
  "SAFRA",
  "NUS",
  "NTU",
  "SMU",
  "SGH",
  "KKH",
  "CGH",
  "KTPH",
  "TTSH",
  "NUH",
])

/**
 * Converts raw all-caps gov.sg URA/HDB strings (e.g. "ANGULLIA PARK OFF ST",
 * "BLK 700 ANG MO KIO AVENUE 6") into scannable human titles while preserving
 * curated mixed-case mall names (e.g. "i12 Katong Car Park", "ION Orchard").
 */
export function formatCarparkTitle(address: string, mallName?: string): string {
  const raw = address.trim()
  if (!raw) return mallName || "Car Park"

  // Preserve curated mixed-case names (e.g. "i12 Katong Car Park", "VivoCity")
  const hasLowercase = /[a-z]/.test(raw)
  if (hasLowercase) return raw

  // Clean URA/HDB abbreviations on all-caps strings
  let text = raw
    .replace(/\bOFF\s+ST(REET)?\b/gi, "Open-Air")
    .replace(/\bCAR\s*PARK\b/gi, "")
    .replace(/\bAVENUE\b/gi, "Ave")
    .replace(/\bROAD\b/gi, "Rd")
    .replace(/\bSTREET\b/gi, "St")
    .replace(/\bDRIVE\b/gi, "Dr")
    .replace(/\bCRESCENT\b/gi, "Cres")
    .replace(/\bCENTRAL\b/gi, "Central")
    .replace(/\bNORTH\b/gi, "North")
    .replace(/\bSOUTH\b/gi, "South")
    .replace(/\bEAST\b/gi, "East")
    .replace(/\bWEST\b/gi, "West")
    .replace(/\bBLK\b/gi, "Blk")
    .replace(/\s+/g, " ")
    .trim()

  text = text
    .split(" ")
    .map((word) => {
      if (word === "Open-Air") return word
      const upper = word.toUpperCase()
      if (UPPERCASE_PRESERVE.has(upper)) return upper
      // Preserve block numbers like "701/716" or "12A"
      if (/^\d+[A-Z]?(\/\d+[A-Z]?)?$/.test(upper)) return upper
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    })
    .join(" ")

  return text
}

/**
 * Formats distances for fast driving scan: "80m", "290m", "1.2 km".
 */
export function formatDistance(km: number): string {
  if (!Number.isFinite(km) || km < 0) return ""
  if (km < 1) {
    const meters = Math.max(10, Math.round((km * 1000) / 10) * 10)
    return `${meters}m`
  }
  return `${km.toFixed(1)} km`
}

/**
 * Cleans LTA EV plug labels ("Combo 2" -> "CCS2", "Type 2" -> "Type 2").
 */
export function formatPlugShortName(plugType: string): string {
  const upper = plugType.trim().toUpperCase()
  if (upper.includes("COMBO") || upper.includes("CCS")) return "CCS2"
  if (upper.includes("CHADEMO")) return "CHAdeMO"
  if (upper.includes("TYPE 2") || upper.includes("TYPE2")) return "Type 2"
  return plugType.trim() || "EV"
}
