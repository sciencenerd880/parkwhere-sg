import { getAllMalls } from "@/lib/rate-engine"
import type { OneMapSearchResult } from "@/types"

function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ")
}

/**
 * Instantly searches all curated Singapore malls (104+ malls) by name, keyword,
 * street address, postal code, or entrance road hint — with zero network latency.
 *
 * Results use each mall's verified carpark entrance coordinates (`entranceLat`/`entranceLng`)
 * so selecting a mall centers directly on its carpark entrance area.
 */
export function searchLocalMalls(
  query: string,
  limit = 6,
): OneMapSearchResult[] {
  const q = normalize(query)
  if (q.length < 2) return []

  const tokens = q.split(" ").filter(Boolean)
  const scored: Array<{ score: number; result: OneMapSearchResult }> = []

  for (const mall of getAllMalls()) {
    if (mall.entranceLat === undefined || mall.entranceLng === undefined) {
      continue
    }

    const nameNorm = normalize(mall.name)
    const addressNorm = normalize(mall.address ?? "")
    const entranceNorm = normalize(mall.entranceLabel ?? "")
    const keywordsNorm = mall.keywords.map(normalize)
    const haystack = [nameNorm, addressNorm, entranceNorm, ...keywordsNorm].join(" ")

    let score = 0
    if (nameNorm === q || keywordsNorm.includes(q)) {
      score = 100
    } else if (nameNorm.startsWith(q)) {
      score = 90
    } else if (keywordsNorm.some((kw) => kw.startsWith(q))) {
      score = 80
    } else if (nameNorm.includes(q)) {
      score = 70
    } else if (addressNorm.includes(q) || keywordsNorm.some((kw) => kw.includes(q))) {
      score = 60
    } else if (tokens.length > 1 && tokens.every((t) => haystack.includes(t))) {
      score = 50
    }

    if (score > 0) {
      scored.push({
        score,
        result: {
          lat: mall.entranceLat,
          lng: mall.entranceLng,
          name: mall.name,
          address: mall.address ?? `${mall.name}, Singapore`,
        },
      })
    }
  }

  return scored
    .sort((a, b) => b.score - a.score || a.result.name.localeCompare(b.result.name))
    .slice(0, limit)
    .map((entry) => entry.result)
}

/**
 * Merges instant local mall matches ahead of remote geocoder results,
 * deduplicating entries that share the same normalized name or are within ~40m.
 */
export function mergeSearchResults(
  local: OneMapSearchResult[],
  remote: OneMapSearchResult[],
  maxTotal = 8,
): OneMapSearchResult[] {
  const merged: OneMapSearchResult[] = [...local]

  for (const item of remote) {
    if (merged.length >= maxTotal) break

    const itemName = normalize(item.name || item.address)
    const isDuplicate = merged.some((existing) => {
      const existingName = normalize(existing.name || existing.address)
      if (existingName && itemName && existingName === itemName) return true
      const nearSamePoint =
        Math.abs(existing.lat - item.lat) < 0.0004 &&
        Math.abs(existing.lng - item.lng) < 0.0004
      return nearSamePoint && existingName.includes(itemName.slice(0, 6))
    })

    if (!isDuplicate) {
      merged.push(item)
    }
  }

  return merged.slice(0, maxTotal)
}
