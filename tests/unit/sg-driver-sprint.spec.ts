import { describe, it, expect } from "vitest"
import { calculateParkingFee } from "@/lib/rate-engine"
import { enrichCarparksWithRates, filterCarparks } from "@/lib/carpark-utils"
import type { CarparkWithDistance } from "@/types"

describe("SG Driver UX Sprint — Accurate Pricing, Nudges, Day Override & Sorting", () => {
  it("never applies HDB $0.60/30m fallback to unmapped LTA commercial carparks", () => {
    const result = calculateParkingFee(
      "Unmapped Commercial Tower",
      "UNMAPPED_TOWER_1",
      "LTA",
      new Date("2026-09-01T14:00:00"),
      120,
    )
    expect(result.rateUnverified).toBe(true)
    expect(result.estimatedCost).toBeNull()
    expect(result.rateSummary).toBe("Rates unverified")
  })

  it("suppresses Save badges on full (0 lots) and unverified carparks, while awarding Save badges to cheaper open malls", () => {
    const carparks: CarparkWithDistance[] = [
      {
        carparkNo: "MALL_TAMPINES_MALL",
        address: "Tampines Mall",
        lat: 1.3525,
        lng: 103.9447,
        agency: "LTA",
        distance: 0.05,
        lotsAvailable: 20,
        totalLots: null,
        lastUpdated: null,
        availabilityStatus: "limited",
      },
      {
        carparkNo: "MALL_OUR_TAMPINES_HUB",
        address: "Our Tampines Hub Car Park",
        lat: 1.3536,
        lng: 103.9395,
        agency: "Mall",
        distance: 0.35,
        lotsAvailable: null,
        totalLots: null,
        lastUpdated: null,
        availabilityStatus: "unknown",
      },
      {
        carparkNo: "FULL_HDB",
        address: "BLK 201 TAMPINES STREET 21",
        lat: 1.353,
        lng: 103.945,
        agency: "HDB",
        distance: 0.2,
        lotsAvailable: 0,
        totalLots: null,
        lastUpdated: null,
        availabilityStatus: "full",
      },
      {
        carparkNo: "UNMAPPED_MALL",
        address: "Unmapped Commercial Tower",
        lat: 1.352,
        lng: 103.944,
        agency: "LTA",
        distance: 0.1,
        lotsAvailable: 120,
        totalLots: null,
        lastUpdated: null,
        availabilityStatus: "healthy",
      },
    ]

    // Tuesday 2pm for 4 hours: Tampines Mall > Our Tampines Hub ($4.80)
    const enriched = enrichCarparksWithRates(
      carparks,
      new Date("2026-09-01T14:00:00"),
      240,
    )

    const oth = enriched.find((c) => c.carparkNo === "MALL_OUR_TAMPINES_HUB")
    const fullHdb = enriched.find((c) => c.carparkNo === "FULL_HDB")
    const unmapped = enriched.find((c) => c.carparkNo === "UNMAPPED_MALL")

    expect(oth?.savingsVsNearbyMall).toBeGreaterThanOrEqual(1)
    expect(fullHdb?.savingsVsNearbyMall).toBeNull()
    expect(unmapped?.rateUnverified).toBe(true)
    expect(unmapped?.savingsVsNearbyMall).toBeNull()
  })

  it("shows a proactive per-entry nudge when arriving shortly before a cheaper flat-entry window", () => {
    // ION Orchard Tuesday 5:45 PM for 2h ($6.00 daytime vs 6:00 PM $5.00/entry)
    // Bedok Mall Tuesday 5:45 PM for 2h ($3.15 daytime vs 6:00 PM $2.60/entry -> saves $0.55)
    const result = calculateParkingFee(
      "311 New Upper Changi Road Bedok Mall",
      "BEDOK_MALL",
      "LTA",
      new Date("2026-09-01T17:45:00"),
      120,
    )
    expect(result.perEntryNudge).toContain("Wait 15m")
    expect(result.perEntryNudge).toContain("$2.60/entry")
    expect(result.perEntryNudge).toContain("save $0.55")
  })

  it("applies dayTypeOverride='sunday' to preview HDB Sunday Free Parking on a weekday", () => {
    const result = calculateParkingFee(
      "BLK 101 JALAN DUSUN",
      "AH1",
      "HDB",
      new Date("2026-09-01T11:00:00"), // Tuesday
      120,
      "sunday",
    )
    expect(result.isFree).toBe(true)
    expect(result.estimatedCost).toBe(0)
    expect(result.rateSummary).toContain("Sunday FPS")
  })

  it("shows $0.60/30m unit rate for Central Area evening off-peak stays", () => {
    const result = calculateParkingFee(
      "NORTH BRIDGE RD OFF ST",
      "NB1",
      "URA",
      new Date("2026-09-01T18:00:00"),
      120,
    )
    expect(result.estimatedCost).toBe(2.4)
    expect(result.rateSummary).toBe("$0.60/30m")
  })

  it("filters full carparks and sorts by cheapest or most_lots", () => {
    const list: CarparkWithDistance[] = [
      {
        carparkNo: "A",
        address: "Full Near",
        lat: 1.3,
        lng: 103.8,
        agency: "HDB",
        distance: 0.1,
        lotsAvailable: 0,
        totalLots: null,
        lastUpdated: null,
        availabilityStatus: "full",
        estimatedCost: 1.2,
      },
      {
        carparkNo: "B",
        address: "Expensive Open",
        lat: 1.3,
        lng: 103.8,
        agency: "LTA",
        distance: 0.2,
        lotsAvailable: 50,
        totalLots: null,
        lastUpdated: null,
        availabilityStatus: "healthy",
        estimatedCost: 6.0,
      },
      {
        carparkNo: "C",
        address: "Cheap Open",
        lat: 1.3,
        lng: 103.8,
        agency: "HDB",
        distance: 0.4,
        lotsAvailable: 200,
        totalLots: null,
        lastUpdated: null,
        availabilityStatus: "healthy",
        estimatedCost: 2.4,
      },
    ]

    expect(filterCarparks(list, { hideFull: true }).map((c) => c.carparkNo)).toEqual([
      "B",
      "C",
    ])
    expect(
      filterCarparks(list, { sortBy: "cheapest" }).map((c) => c.carparkNo),
    ).toEqual(["C", "B", "A"])
    expect(
      filterCarparks(list, { sortBy: "most_lots" }).map((c) => c.carparkNo),
    ).toEqual(["C", "B", "A"])
    expect(
      filterCarparks(list, { sortBy: "smart" }).map((c) => c.carparkNo),
    ).toEqual(["B", "C", "A"])
  })
})
