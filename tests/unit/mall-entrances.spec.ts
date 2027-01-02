import { describe, it, expect } from "vitest"
import { mapToCarparkWithDistance } from "@/lib/carpark-utils"
import { buildNavigationUrl } from "@/lib/navigation"
import {
  calculateParkingFee,
  getAllMalls,
  matchMall,
} from "@/lib/rate-engine"
import type { LtaCarpark } from "@/types"

describe("Venue catalog data integrity (251 curated SG malls, hospitals, institutes & polyclinics)", () => {
  const malls = getAllMalls()

  it("contains all 251 curated venues across all 6 SG regions and healthcare categories", () => {
    expect(malls.length).toBe(251)

    const regions = new Set(malls.map((m) => m.region))
    expect(regions.has("East")).toBe(true)
    expect(regions.has("North-East")).toBe(true)
    expect(regions.has("North")).toBe(true)
    expect(regions.has("Central")).toBe(true)
    expect(regions.has("South")).toBe(true)
    expect(regions.has("West")).toBe(true)

    const categories = new Set(malls.map((m) => m.category ?? "mall"))
    expect(categories.has("mall")).toBe(true)
    expect(categories.has("hospital")).toBe(true)
    expect(categories.has("polyclinic")).toBe(true)
    expect(categories.has("medical")).toBe(true)
  })

  it("has unique IDs, valid Singapore WGS84 entrance coordinates, entrance labels, and schedules", () => {
    const seenIds = new Set<string>()

    for (const mall of malls) {
      expect(seenIds.has(mall.id), `Duplicate mall id: ${mall.id}`).toBe(false)
      seenIds.add(mall.id)

      expect(mall.name.trim().length, `Empty name for ${mall.id}`).toBeGreaterThan(0)
      expect(mall.keywords.length, `Missing keywords for ${mall.id}`).toBeGreaterThan(0)
      expect(mall.entranceLat, `Missing entranceLat for ${mall.id}`).toBeDefined()
      expect(mall.entranceLng, `Missing entranceLng for ${mall.id}`).toBeDefined()
      expect(
        mall.entranceLat!,
        `entranceLat out of SG bounds for ${mall.id}`,
      ).toBeGreaterThanOrEqual(1.22)
      expect(
        mall.entranceLat!,
        `entranceLat out of SG bounds for ${mall.id}`,
      ).toBeLessThanOrEqual(1.47)
      expect(
        mall.entranceLng!,
        `entranceLng out of SG bounds for ${mall.id}`,
      ).toBeGreaterThanOrEqual(103.6)
      expect(
        mall.entranceLng!,
        `entranceLng out of SG bounds for ${mall.id}`,
      ).toBeLessThanOrEqual(104.05)

      expect(
        mall.entranceLabel?.trim().length,
        `Missing entranceLabel for ${mall.id}`,
      ).toBeGreaterThan(0)
      expect(mall.weekday.length, `Empty weekday schedule for ${mall.id}`).toBeGreaterThan(0)
      expect(mall.saturday.length, `Empty saturday schedule for ${mall.id}`).toBeGreaterThan(0)
      expect(
        mall.sundayAndPh.length,
        `Empty sundayAndPh schedule for ${mall.id}`,
      ).toBeGreaterThan(0)

      // Every mall must resolve via its synthesized MALL_<id> identifier
      expect(matchMall(`${mall.name} Car Park`, `MALL_${mall.id}`)?.id).toBe(mall.id)
    }
  })

  it("disambiguates Djitsun Mall Bedok vs Djitsun Mall AMK", () => {
    expect(matchMall("445 Bedok North Street 1 Djitsun Mall Bedok", "DJB")?.id).toBe(
      "DJITSUN_MALL_BEDOK",
    )
    expect(matchMall("5 Ang Mo Kio Central 2 Djitsun Mall", "DJA")?.id).toBe(
      "DJITSUN_MALL_AMK",
    )
  })
})

describe("mapToCarparkWithDistance — Entrance pin overrides & non-LTA mall synthesis", () => {
  it("synthesizes i12 Katong Car Park with entrance pin and rates even when LTA feed is empty", () => {
    const results = mapToCarparkWithDistance(
      [],
      1.30516,
      103.90507,
      new Date("2026-09-01T14:00:00"), // Tuesday 2pm
      120,
    )

    expect(results.length).toBeGreaterThan(0)
    const i12 = results[0]
    expect(i12.carparkNo).toBe("MALL_I12_KATONG")
    expect(i12.mallName).toBe("i12 Katong")
    expect(i12.address).toBe("i12 Katong Car Park")
    expect(i12.agency).toBe("Mall")
    expect(i12.lotsAvailable).toBeNull()
    expect(i12.availabilityStatus).toBe("unknown")
    expect(i12.hasEntrancePin).toBe(true)
    expect(i12.entranceLabel).toContain("East Coast Rd")
    expect(i12.lat).toBeCloseTo(1.30544, 4)
    expect(i12.lng).toBeCloseTo(103.90521, 4)
    // 1st hr $1.09 + 4 x 15-min @ $0.32 = $2.37
    expect(i12.estimatedCost).toBe(2.37)
  })

  it("synthesizes Jewel Changi Airport Car Park at the T1/Jewel entrance", () => {
    const results = mapToCarparkWithDistance(
      [],
      1.3602,
      103.9897,
      new Date("2026-09-01T14:00:00"),
      120,
    )

    const jewel = results.find((cp) => cp.mallId === "JEWEL_CHANGI")
    expect(jewel).toBeDefined()
    expect(jewel?.lat).toBeCloseTo(1.3612, 4)
    expect(jewel?.lng).toBeCloseTo(103.98975, 4)
    expect(jewel?.hasEntrancePin).toBe(true)
    expect(jewel?.entranceLabel).toBeTruthy()
  })

  it("overrides LTA centroid coordinates for Bedok Mall with verified entrance pin without duplicating", () => {
    const ltaFeed: LtaCarpark[] = [
      {
        carParkId: "B1",
        area: "Bedok",
        development: "Bedok Mall",
        lat: 1.3247, // building centroid
        lng: 103.9302,
        availableLots: 185,
        agency: "LTA",
      },
    ]

    const results = mapToCarparkWithDistance(
      ltaFeed,
      1.3247,
      103.9302,
      new Date("2026-09-01T14:00:00"),
      120,
    )

    const bedokMatches = results.filter((cp) => cp.mallId === "BEDOK_MALL")
    expect(bedokMatches).toHaveLength(1)

    const bedok = bedokMatches[0]
    expect(bedok.carparkNo).toBe("B1")
    expect(bedok.lotsAvailable).toBe(185)
    expect(bedok.hasEntrancePin).toBe(true)
    expect(bedok.lat).toBeCloseTo(1.32436, 4)
    expect(bedok.lng).toBeCloseTo(103.9296, 4)
    expect(bedok.entranceLabel).toBeTruthy()
  })

  it("overrides LTA centroid coordinates for VivoCity without duplicating", () => {
    const ltaFeed: LtaCarpark[] = [
      {
        carParkId: "V1",
        area: "HarbourFront",
        development: "VivoCity",
        lat: 1.2644,
        lng: 103.8222,
        availableLots: 412,
        agency: "LTA",
      },
    ]

    const results = mapToCarparkWithDistance(
      ltaFeed,
      1.2644,
      103.8222,
      new Date("2026-09-01T10:00:00"),
      120,
    )

    const vivoMatches = results.filter((cp) => cp.mallId === "VIVOCITY")
    expect(vivoMatches).toHaveLength(1)
    expect(vivoMatches[0].lotsAvailable).toBe(412)
    expect(vivoMatches[0].hasEntrancePin).toBe(true)
    expect(vivoMatches[0].lat).not.toBe(1.2644)
  })

  it("surfaces representative East, North-East, and North malls within 1 km", () => {
    const probes: Array<{ lat: number; lng: number; expectedMallId: string }> = [
      { lat: 1.3728, lng: 103.9495, expectedMallId: "PASIR_RIS_MALL" },
      { lat: 1.3827, lng: 103.8925, expectedMallId: "SENGKANG_GRAND_MALL" },
      { lat: 1.4083, lng: 103.9049, expectedMallId: "ONE_PUNGGOL" },
      { lat: 1.3388, lng: 103.8705, expectedMallId: "THE_WOODLEIGH_MALL" },
      { lat: 1.3694, lng: 103.8485, expectedMallId: "AMK_HUB" },
      { lat: 1.4431, lng: 103.8297, expectedMallId: "CANBERRA_PLAZA" },
      { lat: 1.4483, lng: 103.8195, expectedMallId: "SUN_PLAZA" },
      { lat: 1.4357, lng: 103.7852, expectedMallId: "WOODS_SQUARE" },
    ]

    for (const probe of probes) {
      const results = mapToCarparkWithDistance(
        [],
        probe.lat,
        probe.lng,
        new Date("2026-09-01T14:00:00"),
        120,
      )
      expect(
        results.some((cp) => cp.mallId === probe.expectedMallId),
        `Expected ${probe.expectedMallId} near (${probe.lat}, ${probe.lng})`,
      ).toBe(true)
    }
  })
})

describe("Rate engine — Quarter-hour, per-minute, and free mall tariffs", () => {
  it("calculates Our Tampines Hub per-minute rate accurately ($0.02/min)", () => {
    const result = calculateParkingFee(
      "Our Tampines Hub Car Park",
      "MALL_OUR_TAMPINES_HUB",
      "Mall",
      new Date("2026-09-01T14:00:00"),
      120,
    )
    expect(result.isMall).toBe(true)
    expect(result.mallName).toBe("Our Tampines Hub")
    expect(result.estimatedCost).toBe(2.4)
  })

  it("calculates i12 Katong Saturday firstHalfHour + quarter-hour rate accurately", () => {
    // Saturday 2026-09-05 14:00 for 2 hours: 1st 30m $1.50 + 6 x 15m @ $0.66 = $5.46
    const result = calculateParkingFee(
      "i12 Katong Car Park",
      "MALL_I12_KATONG",
      "Mall",
      new Date("2026-09-05T14:00:00"),
      120,
    )
    expect(result.isMall).toBe(true)
    expect(result.estimatedCost).toBe(5.46)
  })

  it("calculates IKEA Tampines free parking accurately", () => {
    const result = calculateParkingFee(
      "IKEA Tampines Car Park",
      "MALL_IKEA_TAMPINES",
      "Mall",
      new Date("2026-09-01T14:00:00"),
      120,
    )
    expect(result.isMall).toBe(true)
    expect(result.isFree).toBe(true)
    expect(result.estimatedCost).toBe(0)
  })
})

describe("buildNavigationUrl — Carpark-specific deep links", () => {
  const mallCarpark = {
    lat: 1.30544,
    lng: 103.90521,
    isMall: true,
    mallName: "i12 Katong",
    address: "i12 Katong Car Park",
  }

  const hdbCarpark = {
    lat: 1.3251,
    lng: 103.9312,
    isMall: false,
    mallName: undefined,
    address: "BLK 209 NEW UPPER CHANGI ROAD",
  }

  it("routes Google Maps to '<Mall> Car Park, Singapore' POI for malls and exact lat,lng for HDB", () => {
    const mallUrl = buildNavigationUrl(mallCarpark, "google")
    expect(mallUrl).toContain("destination=i12%20Katong%20Car%20Park%2C%20Singapore")
    expect(mallUrl).toContain("travelmode=driving")

    const hdbUrl = buildNavigationUrl(hdbCarpark, "google")
    expect(hdbUrl).toBe(
      "https://www.google.com/maps/dir/?api=1&destination=1.3251,103.9312&travelmode=driving",
    )
  })

  it("routes Waze with verified entrance ll + carpark label for malls and ll-only for HDB", () => {
    const mallUrl = buildNavigationUrl(mallCarpark, "waze")
    expect(mallUrl).toBe(
      "https://waze.com/ul?ll=1.30544,103.90521&q=i12%20Katong%20Car%20Park&navigate=yes",
    )

    const hdbUrl = buildNavigationUrl(hdbCarpark, "waze")
    expect(hdbUrl).toBe("https://waze.com/ul?ll=1.3251,103.9312&navigate=yes")
  })

  it("routes Apple Maps with verified entrance daddr + q label for malls and daddr-only for HDB", () => {
    const mallUrl = buildNavigationUrl(mallCarpark, "apple")
    expect(mallUrl).toBe(
      "https://maps.apple.com/?daddr=1.30544,103.90521&q=i12%20Katong%20Car%20Park&dirflg=d",
    )

    const hdbUrl = buildNavigationUrl(hdbCarpark, "apple")
    expect(hdbUrl).toBe("https://maps.apple.com/?daddr=1.3251,103.9312&dirflg=d")
  })
})
