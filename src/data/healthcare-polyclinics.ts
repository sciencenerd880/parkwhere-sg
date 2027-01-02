import type { MallRateConfig } from "./mall-types"

/**
 * Singapore Public Polyclinics with Dedicated On-Site or Integrated Building Carparks
 * (NHG Polyclinics, SingHealth Polyclinics, National University Polyclinics / NUP).
 *
 * STRICT INCLUSION POLICY (No Proxy Carparks):
 * - Included: Polyclinics with their OWN dedicated basement/surface carpark (9) or
 *   an integrated building carpark not yet covered elsewhere in the repo (2: Outram HPB,
 *   Tengah Parc Point).
 * - Excluded (Already Covered in malls-*.ts / hdb-carparks.json):
 *   Bedok (HEARTBEAT_BEDOK), Punggol (OASIS_TERRACES), Pasir Ris (PASIR_RIS_MALL),
 *   Sembawang (BUKIT_CANBERRA), Bukit Merah (HDB BM29).
 * - Excluded (No On-Site Public Carpark — rely on nearby HDB/URA carparks):
 *   Geylang, Hougang, Toa Payoh, Woodlands, Marine Parade, Sengkang, Tampines,
 *   Tampines North (HDB NT3), Bukit Batok, Clementi, Jurong, Queenstown.
 * - Excluded (Under Construction, TOP 2027): Kaki Bukit Polyclinic.
 */
export const polyclinicsData: MallRateConfig[] = [
  // ── NHG Polyclinics (NHGP) ──────────────────────────────────────────────────
  {
    id: "ANG_MO_KIO_POLYCLINIC",
    keywords: [
      "ANG MO KIO POLYCLINIC",
      "AMK POLYCLINIC",
      "NHG ANG MO KIO POLYCLINIC",
      "21 ANG MO KIO CENTRAL 2",
    ],
    name: "Ang Mo Kio Polyclinic",
    category: "polyclinic",
    address: "21 Ang Mo Kio Central 2, Singapore 569666",
    entranceLat: 1.37432,
    entranceLng: 103.84568,
    entranceLabel: "Enter via Ang Mo Kio Central 2 (B1 Basement)",
    region: "North",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    remarks:
      "NHG B1 basement carpark (LHN Parking). $1.40 1st hr, $0.70/30min thereafter; 10-min grace. Open Mon–Fri 7am–8pm, Sat 7am–4pm, closed Sun/PH (vehicles parked beyond hours charged till 7am next day).",
  },
  {
    id: "KALLANG_POLYCLINIC",
    keywords: [
      "KALLANG POLYCLINIC",
      "NHG KALLANG POLYCLINIC",
      "KALLANG POLYCLINIC AND LONG TERM CARE",
      "701 SERANGOON ROAD",
      "701 SERANGOON RD",
    ],
    name: "Kallang Polyclinic",
    category: "polyclinic",
    address: "701 Serangoon Road, Singapore 328263",
    entranceLat: 1.31681,
    entranceLng: 103.85875,
    entranceLabel: "Enter via Serangoon Rd (Basement)",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    remarks:
      "NHG basement carpark (LHN Parking; co-located with Kwong Wai Shiu Hospital). $1.40 1st hr, $0.70/30min thereafter; 10-min grace.",
  },
  {
    id: "KHATIB_POLYCLINIC",
    keywords: [
      "KHATIB POLYCLINIC",
      "NHG KHATIB POLYCLINIC",
      "690 YISHUN RING ROAD",
      "690 YISHUN RING RD",
    ],
    name: "Khatib Polyclinic",
    category: "polyclinic",
    address: "690 Yishun Ring Road, Singapore 769567",
    entranceLat: 1.41819,
    entranceLng: 103.83445,
    entranceLabel: "Enter via Yishun Ring Rd (Basement)",
    region: "North",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    remarks:
      "NHG basement carpark (LHN Parking). $1.40 1st hr, $0.70/30min thereafter; 10-min grace. Open during clinic operating hours.",
  },
  {
    id: "SERANGOON_POLYCLINIC",
    keywords: [
      "SERANGOON POLYCLINIC",
      "NHG SERANGOON POLYCLINIC",
      "587 UPPER SERANGOON ROAD",
      "587 UPPER SERANGOON RD",
    ],
    name: "Serangoon Polyclinic",
    category: "polyclinic",
    address: "587 Upper Serangoon Road, Singapore 534564",
    entranceLat: 1.35081,
    entranceLng: 103.87401,
    entranceLabel: "Enter via Upper Serangoon Rd (Basement)",
    region: "North-East",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    remarks:
      "NHG basement carpark (opened Nov 2025, opposite NEX). $1.40 1st hr, $0.70/30min thereafter; 10-min grace.",
  },
  {
    id: "YISHUN_POLYCLINIC",
    keywords: [
      "YISHUN POLYCLINIC",
      "NHG YISHUN POLYCLINIC",
      "2 YISHUN AVENUE 9",
      "2 YISHUN AVE 9",
    ],
    name: "Yishun Polyclinic",
    category: "polyclinic",
    address: "2 Yishun Avenue 9, Singapore 768898",
    entranceLat: 1.43047,
    entranceLng: 103.83922,
    entranceLabel: "Enter via Yishun Ave 9 (Basement)",
    region: "North",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
    ],
    remarks:
      "NHG basement carpark (LHN Parking). $1.40 1st hr, $0.70/30min thereafter; 10-min grace.",
  },

  // ── SingHealth Polyclinics (SHP) ────────────────────────────────────────────
  {
    id: "EUNOS_POLYCLINIC",
    keywords: [
      "EUNOS POLYCLINIC",
      "SINGHEALTH EUNOS POLYCLINIC",
      "1 CHIN CHENG AVENUE",
      "1 CHIN CHENG AVE",
    ],
    name: "Eunos Polyclinic",
    category: "polyclinic",
    address: "1 Chin Cheng Avenue, Singapore 429400",
    entranceLat: 1.31733,
    entranceLng: 103.90571,
    entranceLabel: "Enter via Chin Cheng Ave (B1 Basement)",
    region: "East",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    remarks:
      "Limited B1 basement lots reserved for patients & visitors during clinic operating hours only (2x SP Mobility EV chargers on B1). Estimated standard EPS rate ($0.60/30min); check on-site gantry signage.",
  },
  {
    id: "OUTRAM_POLYCLINIC",
    keywords: [
      "OUTRAM POLYCLINIC",
      "SINGHEALTH OUTRAM POLYCLINIC",
      "HEALTH PROMOTION BOARD",
      "HPB BUILDING",
      "3 SECOND HOSPITAL AVENUE",
      "3 SECOND HOSPITAL AVE",
    ],
    name: "Outram Polyclinic (HPB Building)",
    category: "polyclinic",
    address: "3 Second Hospital Avenue, #02-00, Singapore 168937",
    entranceLat: 1.27991,
    entranceLng: 103.83817,
    entranceLabel: "Enter via Second Hospital Ave (HPB B1 Basement)",
    region: "Central",
    gracePeriodMins: 15,
    weekday: [
      { start: "00:00", end: "23:59", perMinute: 0.055 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perMinute: 0.055 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perMinute: 0.055 },
    ],
    remarks:
      "Integrated in Health Promotion Board (HPB) Building B1 basement carpark (LHN Parking). $0.055/min ($3.30/hr) 24 hrs daily; 15-min grace.",
  },

  // ── National University Polyclinics (NUP) ───────────────────────────────────
  {
    id: "BUKIT_PANJANG_POLYCLINIC",
    keywords: [
      "BUKIT PANJANG POLYCLINIC",
      "NUP BUKIT PANJANG POLYCLINIC",
      "SENJA CARE HOME",
      "50 WOODLANDS ROAD",
      "50 WOODLANDS RD",
    ],
    name: "Bukit Panjang Polyclinic",
    category: "polyclinic",
    address: "50 Woodlands Road, #03-02, Singapore 677726",
    entranceLat: 1.38287,
    entranceLng: 103.76039,
    entranceLabel: "Enter via Woodlands Rd (Basement)",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    remarks:
      "On-site basement carpark (co-located with Senja Care Home; CBM Parking). Estimated standard EPS rate ($0.60/30min); check on-site gantry signage.",
  },
  {
    id: "CHOA_CHU_KANG_POLYCLINIC",
    keywords: [
      "CHOA CHU KANG POLYCLINIC",
      "CCK POLYCLINIC",
      "NUP CHOA CHU KANG POLYCLINIC",
      "2 TECK WHYE CRESCENT",
      "2 TECK WHYE CRES",
    ],
    name: "Choa Chu Kang Polyclinic",
    category: "polyclinic",
    address: "2 Teck Whye Crescent, Singapore 688846",
    entranceLat: 1.38179,
    entranceLng: 103.75126,
    entranceLabel: "Enter via Teck Whye Cres (On-Site Surface Lot)",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    remarks:
      "On-site surface carpark (limited lots; surrounding HDB carparks also available). Estimated standard EPS rate ($0.60/30min); check on-site gantry signage.",
  },
  {
    id: "PIONEER_POLYCLINIC",
    keywords: [
      "PIONEER POLYCLINIC",
      "NUP PIONEER POLYCLINIC",
      "26 JURONG WEST STREET 61",
      "26 JURONG WEST ST 61",
    ],
    name: "Pioneer Polyclinic",
    category: "polyclinic",
    address: "26 Jurong West Street 61, Singapore 648201",
    entranceLat: 1.33856,
    entranceLng: 103.69901,
    entranceLabel: "Enter via Jurong West St 61 (B1 Basement)",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
    ],
    remarks:
      "On-site B1 basement carpark. Estimated standard EPS rate ($0.60/30min); check on-site gantry signage.",
  },
  {
    id: "TENGAH_POLYCLINIC",
    keywords: [
      "TENGAH POLYCLINIC",
      "NUP TENGAH POLYCLINIC",
      "PARC POINT",
      "302 TENGAH PARK AVENUE",
      "302 TENGAH PARK AVE",
    ],
    name: "Tengah Polyclinic (Parc Point)",
    category: "polyclinic",
    address: "302 Tengah Park Avenue, #01-04, Singapore 690302",
    entranceLat: 1.36069,
    entranceLng: 103.73882,
    entranceLabel: "Enter via Tengah Park Ave (Parc Point B1 & B2)",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    saturday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    remarks:
      "Integrated in Parc Point neighbourhood centre (opened Feb 2026) with B1 & B2 carpark (standard HDB EPS $0.60/30min, $5 overnight cap, 10-min grace).",
  },
]
