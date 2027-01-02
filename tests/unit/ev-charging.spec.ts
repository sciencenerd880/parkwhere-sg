import { describe, it, expect } from "vitest"
import {
  attachEvChargingToCarparks,
  estimateEvChargeForStay,
  extractLtaEvBatchLink,
  isAllowedLtaEvBatchUrl,
  normalizeEvBatchStations,
} from "@/lib/ev-charging"
import { filterCarparks } from "@/lib/carpark-utils"
import type { CarparkWithDistance } from "@/types"

describe("EV Charging — LTA EVCBatch parsing & SSRF validation", () => {
  it("accepts only official LTA S3 batch download URLs", () => {
    const valid =
      "https://dmprod-datasets.s3.ap-southeast-1.amazonaws.com/ev-batch/2027-01-02/EVBatch-0600.json"
    expect(isAllowedLtaEvBatchUrl(valid)).toBe(true)
    expect(extractLtaEvBatchLink({ value: [{ Link: valid }] })).toBe(valid)

    expect(isAllowedLtaEvBatchUrl("https://evil.example.com/ev-batch/2027-01-02/EVBatch.json")).toBe(
      false,
    )
    expect(
      isAllowedLtaEvBatchUrl(
        "http://dmprod-datasets.s3.ap-southeast-1.amazonaws.com/ev-batch/2027-01-02/EVBatch.json",
      ),
    ).toBe(false)
    expect(extractLtaEvBatchLink({ value: [{ Link: "https://evil.example.com/x.json" }] })).toBe("")
  })

  it("normalizes LTA EVCBatch records including 'longtitude' typo, AC/DC plugs, live counts, and pricing", () => {
    const sampleBatch = {
      evLocationsData: [
        {
          locationId: "LOC-ION-1",
          name: "ION Orchard",
          address: "2 Orchard Turn, Singapore 238801",
          latitude: 1.3041,
          longtitude: 103.8318, // LTA typo
          position: "Basement 3",
          operationHours: "24/7",
          chargingPoints: [
            {
              operator: "SP Mobility",
              plugTypes: [
                {
                  plugType: "CCS2",
                  current: "DC",
                  powerRating: "120",
                  price: "0.68",
                  priceType: "kWh",
                  evIds: [
                    { evCpId: "DC-1", status: "1" },
                    { evCpId: "DC-2", status: "0" },
                  ],
                },
                {
                  plugType: "Type 2",
                  current: "AC",
                  powerRating: "7.4",
                  price: "0.59",
                  priceType: "kWh",
                  evIds: [
                    { evCpId: "AC-1", status: "Available" },
                    { evCpId: "AC-2", status: "Available" },
                  ],
                },
              ],
            },
          ],
        },
      ],
    }

    const stations = normalizeEvBatchStations(sampleBatch)
    expect(stations).toHaveLength(1)
    const st = stations[0]
    expect(st.name).toBe("ION Orchard")
    expect(st.postalCode).toBe("238801")
    expect(st.lat).toBeCloseTo(1.3041, 4)
    expect(st.lng).toBeCloseTo(103.8318, 4)
    expect(st.totalLots).toBe(4)
    expect(st.availableLots).toBe(3)
    expect(st.dcTotal).toBe(2)
    expect(st.acTotal).toBe(2)
    expect(st.hasFastDc).toBe(true)
    expect(st.maxPowerKw).toBe(120)
    expect(st.minPriceKwh).toBe(0.59)
    expect(st.maxPriceKwh).toBe(0.68)
    expect(st.operators).toEqual(["SP Mobility"])
    expect(st.position).toBe("Basement 3")
    expect(st.operationHours).toBe("24/7")
  })
})

describe("EV Charging — Spatial matching, stay estimator & EV-only filter", () => {
  const sampleStations = normalizeEvBatchStations({
    evLocationsData: [
      {
        locationId: "LOC-1",
        name: "i12 Katong",
        address: "112 East Coast Road, Singapore 428802",
        latitude: 1.3054,
        longtitude: 103.9052,
        position: "Basement 2",
        chargingPoints: [
          {
            operator: "Charge+",
            plugTypes: [
              {
                plugType: "Type 2",
                current: "AC",
                powerRating: "7.4",
                price: "0.58",
                priceType: "kWh",
                evIds: [
                  { evCpId: "C1", status: "1" },
                  { evCpId: "C2", status: "1" },
                  { evCpId: "C3", status: "0" },
                ],
              },
            ],
          },
        ],
      },
    ],
  })

  const mockCarparks: CarparkWithDistance[] = [
    {
      carparkNo: "MALL_I12_KATONG",
      address: "i12 Katong Car Park",
      lat: 1.30544,
      lng: 103.90521,
      agency: "Mall",
      distance: 0.01,
      lotsAvailable: null,
      totalLots: null,
      lastUpdated: null,
      availabilityStatus: "unknown",
      isMall: true,
      mallName: "i12 Katong",
    },
    {
      carparkNo: "FAR_HDB",
      address: "BLK 99 MARINE PARADE",
      lat: 1.309,
      lng: 103.91,
      agency: "HDB",
      distance: 0.65,
      lotsAvailable: 45,
      totalLots: null,
      lastUpdated: null,
      availabilityStatus: "healthy",
    },
  ]

  it("attaches nearby EV stations to matching carpark and filters with evOnly=true", () => {
    const attached = attachEvChargingToCarparks(
      mockCarparks,
      sampleStations,
      "2027-01-02T06:00:00.000Z",
    )

    expect(attached[0].evCharging).toBeTruthy()
    expect(attached[0].evCharging?.availableLots).toBe(2)
    expect(attached[0].evCharging?.totalLots).toBe(3)
    expect(attached[0].evCharging?.operators).toEqual(["Charge+"])
    expect(attached[1].evCharging).toBeUndefined()

    const evOnlyList = filterCarparks(attached, { evOnly: true })
    expect(evOnlyList).toHaveLength(1)
    expect(evOnlyList[0].carparkNo).toBe("MALL_I12_KATONG")
  })

  it("estimates realistic kWh and cost for stay duration with 60 kWh cap", () => {
    const attached = attachEvChargingToCarparks(mockCarparks, sampleStations)
    const ev = attached[0].evCharging!

    // 2h at 7.4 kW AC * 0.9 efficiency = 13.3 kWh * $0.58 = $7.71
    const est = estimateEvChargeForStay(ev, 120)
    expect(est).not.toBeNull()
    expect(est?.kwh).toBe(13.3)
    expect(est?.estCost).toBeCloseTo(7.71, 2)

    // 6h on a 120 kW DC charger should cap at 60 kWh
    const dcEst = estimateEvChargeForStay(
      { ...ev, hasFastDc: true, maxPowerKw: 120 },
      360,
    )
    expect(dcEst?.kwh).toBe(60)
  })
})
