import type { MallRateConfig } from "./mall-types"

/**
 * Singapore Public Hospitals, Community Hospitals, and National Specialty Centres
 * across all three public healthcare clusters: NHG Health, SingHealth, and NUHS.
 *
 * Rates verified against official hospital websites (nhghealth.com.sg, sgh.com.sg,
 * nccs.com.sg, nhcs.com.sg, snec.com.sg, ndcs.com.sg, cgh.com.sg, skh.com.sg,
 * kkh.com.sg, nuh.com.sg, ntfgh.com.sg, ah.com.sg, sach.org.sg) and Singapore
 * carpark directories (MoreBetter Dec 2026, Motorist.sg, SGCarmart, ParkingGoWhere).
 */
export const publicHospitalsData: MallRateConfig[] = [
  // =========================================================================
  // NHG HEALTH (National Healthcare Group)
  // =========================================================================
  {
    id: "TTSH",
    keywords: [
      "TAN TOCK SENG HOSPITAL",
      "TTSH",
      "NATIONAL NEUROSCIENCE INSTITUTE",
      "NNI",
      "NNI TTSH",
      "HEALTHCITY NOVENA",
      "11 JALAN TAN TOCK SENG",
      "308433",
    ],
    name: "Tan Tock Seng Hospital (TTSH)",
    category: "hospital",
    address: "11 Jalan Tan Tock Seng, Singapore 308433",
    entranceLat: 1.32194,
    entranceLng: 103.84833,
    entranceLabel: "Enter via Jalan Tan Tock Seng (Main TTSH Basement Carpark)",
    region: "Central",
    weekday: [
      { start: "07:00", end: "17:59", perMinute: 0.04 },
      { start: "18:00", end: "06:59", perEntry: 2.40 },
    ],
    saturday: [
      { start: "07:00", end: "17:59", perMinute: 0.04 },
      { start: "18:00", end: "06:59", perEntry: 2.40 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perEntry: 2.40 },
    ],
    remarks:
      "Main TTSH & NNI @ TTSH carpark ($2.40/hr billed per minute Mon–Sat 7am–6pm; $2.40/entry evenings & Sun/PH). Tip: TTSH Integrated Care Hub next door is cheaper by day ($1.80/hr). Motorcycles $1.20/entry.",
  },
  {
    id: "TTSH_ICH",
    keywords: [
      "TTSH INTEGRATED CARE HUB",
      "TTSH ICH",
      "INTEGRATED CARE HUB",
      "TAN TOCK SENG INTEGRATED CARE HUB",
      "1 TAN TOCK SENG LINK",
      "307382",
    ],
    name: "TTSH Integrated Care Hub (ICH)",
    category: "hospital",
    address: "1 Tan Tock Seng Link, Singapore 307382",
    entranceLat: 1.32372,
    entranceLng: 103.84649,
    entranceLabel: "Enter via Tan Tock Seng Link (ICH Basement Carpark)",
    region: "Central",
    weekday: [
      { start: "07:00", end: "17:59", perMinute: 0.03 },
      { start: "18:00", end: "06:59", perEntry: 2.40 },
    ],
    saturday: [
      { start: "07:00", end: "17:59", perMinute: 0.03 },
      { start: "18:00", end: "06:59", perEntry: 2.40 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perEntry: 2.40 },
    ],
    remarks:
      "Cheaper daytime alternative to Main TTSH ($1.80/hr billed per minute Mon–Sat 7am–6pm vs $2.40/hr at Main TTSH). Connected via HealthCity Novena campus shuttle. EV chargers at B2. Motorcycles $1.20/entry.",
  },
  {
    id: "NCID",
    keywords: [
      "NATIONAL CENTRE FOR INFECTIOUS DISEASES",
      "NCID",
      "CENTRE FOR HEALTHCARE INNOVATION",
      "CHI",
      "16 JALAN TAN TOCK SENG",
      "18 JALAN TAN TOCK SENG",
      "308442",
    ],
    name: "National Centre for Infectious Diseases (NCID)",
    category: "medical",
    address: "16 Jalan Tan Tock Seng, Singapore 308442",
    entranceLat: 1.32139,
    entranceLng: 103.84782,
    entranceLabel: "Enter via Jalan Tan Tock Seng (NCID / CHI Basement Carpark)",
    region: "Central",
    weekday: [
      { start: "07:00", end: "17:59", perMinute: 0.04 },
      { start: "18:00", end: "06:59", perEntry: 2.40 },
    ],
    saturday: [
      { start: "07:00", end: "17:59", perMinute: 0.04 },
      { start: "18:00", end: "06:59", perEntry: 2.40 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perEntry: 2.40 },
    ],
    remarks:
      "Shared NCID / CHI basement carpark ($2.40/hr billed per minute Mon–Sat 7am–6pm; $2.40/entry after 6pm & Sun/PH). EV charging stations at B3 public carpark. Motorcycles $1.20/entry.",
  },
  {
    id: "NSC",
    keywords: [
      "NATIONAL SKIN CENTRE",
      "NSC",
      "1 MANDALAY ROAD",
      "1 MANDALAY RD",
      "308205",
    ],
    name: "National Skin Centre (NSC)",
    category: "medical",
    address: "1 Mandalay Road, Singapore 308205",
    entranceLat: 1.31987,
    entranceLng: 103.84865,
    entranceLabel: "Enter via Mandalay Rd (Basement 1 Carpark)",
    region: "Central",
    weekday: [
      { start: "00:00", end: "23:59", perMinute: 0.041 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perMinute: 0.041 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perMinute: 0.041 },
    ],
    remarks:
      "Basement 1 carpark accessed via main entrance at 1 Mandalay Rd. $2.46/hr daily including Sun & PH. Motorcycles $0.70/entry.",
  },
  {
    id: "KTPH",
    keywords: [
      "KHOO TECK PUAT HOSPITAL",
      "KTPH",
      "90 YISHUN CENTRAL",
      "768828",
    ],
    name: "Khoo Teck Puat Hospital (KTPH)",
    category: "hospital",
    address: "90 Yishun Central, Singapore 768828",
    entranceLat: 1.42387,
    entranceLng: 103.83831,
    entranceLabel: "Enter via Yishun Central",
    region: "North",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", perMinute: 0.036, maxCap: 22.00 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perMinute: 0.036, maxCap: 22.00 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perMinute: 0.036, maxCap: 22.00 },
    ],
    remarks:
      "10-min grace period. $0.036/min ($2.16/hr) capped at $22.00/day (12am–11:59pm) incl. GST. Motorcycles $1.01/entry/day.",
  },
  {
    id: "YCH",
    keywords: [
      "YISHUN COMMUNITY HOSPITAL",
      "YCH",
      "2 YISHUN CENTRAL 2",
      "768024",
    ],
    name: "Yishun Community Hospital (YCH)",
    category: "hospital",
    address: "2 Yishun Central 2, Singapore 768024",
    entranceLat: 1.42375,
    entranceLng: 103.83724,
    entranceLabel: "Enter via Yishun Central 2",
    region: "North",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", perMinute: 0.036, maxCap: 22.00 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perMinute: 0.036, maxCap: 22.00 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perMinute: 0.036, maxCap: 22.00 },
    ],
    remarks:
      "Integrated with KTPH. 10-min grace period. $0.036/min ($2.16/hr) capped at $22.00/day. Motorcycles $1.01/entry/day.",
  },
  {
    id: "WOODLANDS_HEALTH",
    keywords: [
      "WOODLANDS HEALTH",
      "WOODLANDS HOSPITAL",
      "WOODLANDS HEALTH CAMPUS",
      "WH",
      "WHC",
      "17 WOODLANDS DRIVE 17",
      "17 WOODLANDS DR 17",
      "737628",
    ],
    name: "Woodlands Health (Woodlands Hospital)",
    category: "hospital",
    address: "17 Woodlands Drive 17, Singapore 737628",
    entranceLat: 1.42456,
    entranceLng: 103.79460,
    entranceLabel: "Enter via Woodlands Dr 17 (from Woodlands Ave 1)",
    region: "North",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", perMinute: 0.03, maxCap: 18.00 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perMinute: 0.03, maxCap: 18.00 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perMinute: 0.03, maxCap: 18.00 },
    ],
    remarks:
      "Basement 3 & 4 public carpark. 10-min grace period. $0.03/min ($1.80/hr) capped at $18.00/day (12am–11:59pm). Motorcycles $1.00/entry/day. Nearby HDB MSCPs at Blk 574 & Blk 588A.",
  },
  {
    id: "IMH",
    keywords: [
      "INSTITUTE OF MENTAL HEALTH",
      "IMH",
      "WOODBRIDGE HOSPITAL",
      "BUANGKOK GREEN MEDICAL PARK",
      "NAMS",
      "10 BUANGKOK VIEW",
      "539747",
    ],
    name: "Institute of Mental Health (IMH)",
    category: "hospital",
    address: "10 Buangkok View, Singapore 539747",
    entranceLat: 1.38279,
    entranceLng: 103.88354,
    entranceLabel: "Enter via Buangkok View (Buangkok Green Medical Park)",
    region: "North-East",
    weekday: [
      { start: "00:00", end: "23:59", perEntry: 0 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perEntry: 0 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perEntry: 0 },
    ],
    remarks:
      "Free parking for visitors at Buangkok Green Medical Park (Carpark G in front of Blk 9 / NAMS Clinic; surface & basement lots available).",
  },
  {
    id: "REN_CI_HOSPITAL",
    keywords: [
      "REN CI COMMUNITY HOSPITAL",
      "REN CI HOSPITAL",
      "REN CI",
      "71 IRRAWADDY ROAD",
      "71 IRRAWADDY RD",
      "329562",
    ],
    name: "Ren Ci Community Hospital",
    category: "hospital",
    address: "71 Irrawaddy Road, Singapore 329562",
    entranceLat: 1.32285,
    entranceLng: 103.84598,
    entranceLabel: "Enter via Irrawaddy Rd",
    region: "Central",
    weekday: [
      { start: "07:00", end: "17:59", firstHour: 2.50, subsequentHalfHour: 1.20 },
      { start: "18:00", end: "06:59", perEntry: 2.50 },
    ],
    saturday: [
      { start: "07:00", end: "17:59", firstHour: 2.50, subsequentHalfHour: 1.20 },
      { start: "18:00", end: "06:59", perEntry: 2.50 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perEntry: 3.00 },
    ],
    remarks:
      "Own dedicated carpark off Irrawaddy Rd (adjacent to TTSH Integrated Care Hub). Mon–Sat 7am–6pm $2.50 1st hr + $1.20/30m; evenings $2.50/entry; Sun & PH $3.00/entry.",
  },

  // =========================================================================
  // SINGHEALTH
  // =========================================================================
  {
    id: "SGH",
    keywords: [
      "SINGAPORE GENERAL HOSPITAL",
      "SGH",
      "SGH OUTRAM CAMPUS",
      "SGH CAR PARK H",
      "169608",
    ],
    name: "Singapore General Hospital (SGH) — Outram Campus",
    category: "hospital",
    address: "Outram Road, Singapore 169608",
    entranceLat: 1.27945,
    entranceLng: 103.83627,
    entranceLabel: "Enter via Hospital Blvd (OCH / SGH Emergency) or MacAlister Rd (Car Park H Open-Air)",
    region: "Central",
    weekday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    saturday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "21:59", perMinute: 0.02 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    remarks:
      "Car Park H multi-storey closed to cars on 1 Jul 2026 (open-air lots remain limited; motorcycles free at Car Park H). Visitors to SGH Blocks 1–7 are directed to sheltered SingHealth Tower / OCH (700+ lots, link bridge at L3) or SGH Emergency / NNI B2–B4. Mon–Sat $2.40/hr; Sun/PH $1.20/hr; 10pm–7am $2.18/entry.",
  },
  {
    id: "SGH_EMERGENCY_NNI",
    keywords: [
      "SGH EMERGENCY",
      "SGH A&E",
      "SGH EMERGENCY NNI",
      "NATIONAL NEUROSCIENCE INSTITUTE SGH",
      "NNI SGH",
      "1 HOSPITAL BOULEVARD",
      "1 HOSPITAL BLVD",
      "168581",
    ],
    name: "SGH Emergency / NNI Building",
    category: "hospital",
    address: "1 Hospital Boulevard, Singapore 168581",
    entranceLat: 1.27804,
    entranceLng: 103.83402,
    entranceLabel: "Enter via Hospital Blvd (Basement 2–4 Carpark)",
    region: "Central",
    weekday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    saturday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "21:59", perMinute: 0.02 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    remarks:
      "Public carpark at Basement 2, 3 & 4 serving SGH A&E (Level 3) and NNI @ SGH (Level 10). Enter via Kampong Bahru Rd or Jalan Bukit Merah into Hospital Blvd. Same SGH Campus rates ($0.04/min Mon–Sat, $0.02/min Sun/PH, $2.18/entry 10pm–7am).",
  },
  {
    id: "OCH",
    keywords: [
      "OUTRAM COMMUNITY HOSPITAL",
      "OCH",
      "SINGHEALTH TOWER",
      "10 HOSPITAL BOULEVARD",
      "10 HOSPITAL BLVD",
      "168582",
    ],
    name: "Outram Community Hospital (OCH) / SingHealth Tower",
    category: "hospital",
    address: "10 Hospital Boulevard, Singapore 168582",
    entranceLat: 1.27756,
    entranceLng: 103.83544,
    entranceLabel: "Enter via Hospital Blvd (SingHealth Tower Basement 3 & 4)",
    region: "Central",
    weekday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    saturday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "21:59", perMinute: 0.02 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    remarks:
      "Over 700 sheltered lots at Basement 3 & 4 — primary public carpark for SGH Campus with Level 3 link bridge to SGH Block 3. Mon–Sat $0.04/min ($2.40/hr); Sun & PH $0.02/min ($1.20/hr); 10pm–7am $2.18/entry.",
  },
  {
    id: "NCCS",
    keywords: [
      "NATIONAL CANCER CENTRE SINGAPORE",
      "NATIONAL CANCER CENTRE",
      "NCCS",
      "30 HOSPITAL BOULEVARD",
      "30 HOSPITAL BLVD",
      "168583",
    ],
    name: "National Cancer Centre Singapore (NCCS)",
    category: "medical",
    address: "30 Hospital Boulevard, Singapore 168583",
    entranceLat: 1.28121,
    entranceLng: 103.83782,
    entranceLabel: "Enter via Outram Rd into Hospital Blvd",
    region: "Central",
    weekday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    saturday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "21:59", perMinute: 0.02 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    remarks:
      "New NCCS building basement carpark on SGH Campus; also nearest public carpark for SNEC, DMC & Academia. Mon–Sat $0.04/min ($2.40/hr); Sun & PH $0.02/min ($1.20/hr); 10pm–7am $2.18/entry. Motorcycles $1.20/hr (max $8.16/day).",
  },
  {
    id: "NHCS",
    keywords: [
      "NATIONAL HEART CENTRE SINGAPORE",
      "NATIONAL HEART CENTRE",
      "NHCS",
      "5 HOSPITAL DRIVE",
      "5 HOSPITAL DR",
      "169609",
    ],
    name: "National Heart Centre Singapore (NHCS)",
    category: "medical",
    address: "5 Hospital Drive, Singapore 169609",
    entranceLat: 1.27856,
    entranceLng: 103.83608,
    entranceLabel: "Enter via Hospital Dr (Basement M, B1 & B2 Carpark)",
    region: "Central",
    weekday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    saturday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "21:59", perMinute: 0.02 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    remarks:
      "3 basement levels (BM, B1, B2; height limit 2.1m) with underpass link to SGH Campus. Mon–Sat $0.04/min ($2.40/hr); Sun & PH $0.02/min ($1.20/hr); 10pm–7am $2.18/entry.",
  },
  {
    id: "SNEC",
    keywords: [
      "SINGAPORE NATIONAL EYE CENTRE",
      "SNEC",
      "11 THIRD HOSPITAL AVENUE",
      "11 THIRD HOSPITAL AVE",
      "168751",
    ],
    name: "Singapore National Eye Centre (SNEC)",
    category: "medical",
    address: "11 Third Hospital Avenue, Singapore 168751",
    entranceLat: 1.28093,
    entranceLng: 103.83602,
    entranceLabel: "Valet at Third Hospital Ave; public self-parking at NCCS / NHCS Carpark",
    region: "Central",
    weekday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    saturday: [
      { start: "07:00", end: "21:59", perMinute: 0.04 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "21:59", perMinute: 0.02 },
      { start: "22:00", end: "06:59", perEntry: 2.18 },
    ],
    remarks:
      "No general public self-park in SNEC building; SNEC directs visitors to nearby NCCS or NHCS carparks ($0.04/min Mon–Sat, $0.02/min Sun/PH, $2.18/entry 10pm–7am). Designated SNEC patient valet available weekdays 7am–5:30pm ($3.06 + $0.04/min).",
  },
  {
    id: "NDCS",
    keywords: [
      "NATIONAL DENTAL CENTRE SINGAPORE",
      "NATIONAL DENTAL CENTRE",
      "NDCS",
      "HEALTH PROMOTION BOARD",
      "HPB",
      "5 SECOND HOSPITAL AVENUE",
      "5 SECOND HOSPITAL AVE",
      "3 SECOND HOSPITAL AVENUE",
      "168938",
      "168937",
    ],
    name: "National Dental Centre Singapore (NDCS)",
    category: "medical",
    address: "5 Second Hospital Avenue, Singapore 168938",
    entranceLat: 1.27931,
    entranceLng: 103.83815,
    entranceLabel: "Enter via Second Hospital Ave (shared Health Promotion Board Carpark)",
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
      "NDCS shares basement parking with Health Promotion Board (3 Second Hospital Ave). 15-min grace period. $0.055/min ($3.27–$3.30/hr incl. GST) daily. Cheaper SGH Campus parking available at NCCS or NHCS ($2.40/hr).",
  },
  {
    id: "CGH",
    keywords: [
      "CHANGI GENERAL HOSPITAL",
      "CGH",
      "CGH MEDICAL CENTRE",
      "CGH INTEGRATED BUILDING",
      "2 SIMEI STREET 3",
      "2 SIMEI ST 3",
      "529889",
    ],
    name: "Changi General Hospital (CGH)",
    category: "hospital",
    address: "2 Simei Street 3, Singapore 529889",
    entranceLat: 1.34036,
    entranceLng: 103.94911,
    entranceLabel: "Enter via Simei St 3 (Main Building / Medical Centre / Integrated Building)",
    region: "East",
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.62, subsequentQuarterHour: 0.57 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.62, subsequentQuarterHour: 0.57 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.62, subsequentQuarterHour: 0.57 },
    ],
    remarks:
      "Open 24 hrs. $1.62 for 1st hr, then $0.038/min ($2.28/hr) thereafter incl. GST, daily with no daily cap. Motorcycles $1.08/session (8:30am–8:30pm / 8:30pm–8:30am).",
  },
  {
    id: "SACH",
    keywords: [
      "ST ANDREW'S COMMUNITY HOSPITAL",
      "ST ANDREWS COMMUNITY HOSPITAL",
      "SAINT ANDREW'S COMMUNITY HOSPITAL",
      "SACH",
      "8 SIMEI STREET 3",
      "8 SIMEI ST 3",
      "529895",
    ],
    name: "St Andrew's Community Hospital (SACH)",
    category: "hospital",
    address: "8 Simei Street 3, Singapore 529895",
    entranceLat: 1.34165,
    entranceLng: 103.94883,
    entranceLabel: "Enter via Simei St 3 (Basement Carpark)",
    region: "East",
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.64, subsequentHalfHour: 0.87 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.64, subsequentHalfHour: 0.87 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.64, subsequentHalfHour: 0.87 },
    ],
    remarks:
      "Visitor carpark located at basement next to CGH. $1.64 for 1st hr, $0.87 per subsequent 30 mins daily incl. Sun & PH.",
  },
  {
    id: "SKH",
    keywords: [
      "SENGKANG GENERAL HOSPITAL",
      "SENGKANG COMMUNITY HOSPITAL",
      "SKH",
      "SKCH",
      "110 SENGKANG EAST WAY",
      "544886",
    ],
    name: "Sengkang General Hospital (SKH) & Community Hospital",
    category: "hospital",
    address: "110 Sengkang East Way, Singapore 544886",
    entranceLat: 1.39496,
    entranceLng: 103.89333,
    entranceLabel: "Enter via Sengkang East Way or Sengkang East Rd (Basement Carpark)",
    region: "North-East",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", perMinute: 0.02, maxCap: 18.00 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perMinute: 0.02, maxCap: 18.00 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perMinute: 0.02, maxCap: 18.00 },
    ],
    remarks:
      "Cheapest public general hospital parking in Singapore ($0.02/min = $1.20/hr, same as HDB!). Capped at $18.00/day; 10-min grace period. Shared campus with Sengkang Community Hospital (SKCH). SP Group EV chargers at B2/B2M. Motorcycles $0.01/min (max $5/day).",
  },
  {
    id: "KKH",
    keywords: [
      "KK WOMEN'S AND CHILDREN'S HOSPITAL",
      "KK WOMENS AND CHILDRENS HOSPITAL",
      "KK HOSPITAL",
      "KKH",
      "KANDANG KERBAU HOSPITAL",
      "100 BUKIT TIMAH ROAD",
      "100 BUKIT TIMAH RD",
      "229899",
    ],
    name: "KK Women's and Children's Hospital (KKH)",
    category: "hospital",
    address: "100 Bukit Timah Road, Singapore 229899",
    entranceLat: 1.31055,
    entranceLng: 103.84678,
    entranceLabel: "Enter via Kampong Java Rd (Basement 2 Carpark)",
    region: "Central",
    gracePeriodMins: 15,
    weekday: [
      { start: "00:00", end: "06:00", perEntry: 3.60 },
      { start: "06:01", end: "18:00", perMinute: 0.06, maxCap: 21.60 },
      { start: "18:01", end: "23:59", perEntry: 3.60 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perEntry: 3.60 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perEntry: 3.60 },
    ],
    remarks:
      "Basement 2 carpark (Pink Zone = Women's Tower, Blue Zone = Children's Tower). 15-min grace period (30-min grace weekdays 5pm–6:30pm). Weekdays 6:01am–6pm $0.06/min ($3.60/hr, cap $21.60); $3.60/block evenings/overnight & all day Sat/Sun/PH (max $25.20/day incl. blocks). Free weekday valet 9am–6pm at Children's Tower B2 (parking fee applies). Motorcycles $1.50 flat.",
  },
  {
    id: "BRIGHT_VISION_HOSPITAL",
    keywords: [
      "BRIGHT VISION COMMUNITY HOSPITAL",
      "BRIGHT VISION HOSPITAL",
      "BVCH",
      "BVH",
      "5 LORONG NAPIRI",
      "547530",
    ],
    name: "Bright Vision Community Hospital (BVCH)",
    category: "hospital",
    address: "5 Lorong Napiri, Singapore 547530",
    entranceLat: 1.37205,
    entranceLng: 103.87802,
    entranceLabel: "Enter via Lorong Napiri (off Yio Chu Kang Rd)",
    region: "North-East",
    weekday: [
      { start: "00:00", end: "23:59", perEntry: 0 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perEntry: 0 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perEntry: 0 },
    ],
    remarks:
      "Free on-site visitor parking daily including Sun & PH (limited lots; nearby HDB parking available along Serangoon North Ave 4 / Hougang Ave 9).",
  },

  // =========================================================================
  // NUHS (National University Health System)
  // =========================================================================
  {
    id: "NUH",
    keywords: [
      "NATIONAL UNIVERSITY HOSPITAL",
      "NUH",
      "NUH MEDICAL CENTRE",
      "KENT RIDGE WING",
      "NUCOHS",
      "NCIS",
      "NUHCS",
      "5 LOWER KENT RIDGE ROAD",
      "5 LOWER KENT RIDGE RD",
      "1 LOWER KENT RIDGE ROAD",
      "119074",
      "119082",
    ],
    name: "National University Hospital (NUH)",
    category: "hospital",
    address: "5 Lower Kent Ridge Road, Singapore 119074",
    entranceLat: 1.29435,
    entranceLng: 103.78315,
    entranceLabel: "Enter via Lower Kent Ridge Rd (Medical Centre / Kent Ridge Wing / NUCOHS)",
    region: "South",
    weekday: [
      { start: "00:00", end: "23:59", perMinute: 0.0375 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perMinute: 0.0375 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perMinute: 0.0375 },
    ],
    remarks:
      "Public parking at Medical Centre, Kent Ridge Wing & NUCOHS. $0.0375/min ($2.25/hr) 24/7 with no daily cap. Tip: Weekday valet at Medical Centre (7:30am–6pm) is $8 flat including parking fee — cheaper than self-parking for stays over 3.6 hrs. Motorcycles park free.",
  },
  {
    id: "NTFGH",
    keywords: [
      "NG TENG FONG GENERAL HOSPITAL",
      "JURONG COMMUNITY HOSPITAL",
      "NTFGH",
      "JCH",
      "1 JURONG EAST STREET 21",
      "1 JURONG EAST ST 21",
      "609606",
    ],
    name: "Ng Teng Fong General Hospital (NTFGH) & Jurong Community Hospital",
    category: "hospital",
    address: "1 Jurong East Street 21, Singapore 609606",
    entranceLat: 1.33341,
    entranceLng: 103.74553,
    entranceLabel: "Enter via Jurong East St 21 (Basement Carpark)",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", perMinute: 0.03, maxCap: 18.00 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perMinute: 0.03, maxCap: 18.00 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perMinute: 0.03, maxCap: 18.00 },
    ],
    remarks:
      "Shared basement carpark for NTFGH (Towers A & B) and Jurong Community Hospital (Tower C). 10-min grace period. $0.03/min ($1.80/hr) capped at $18.00/day (12am–11:59pm). Motorcycles $1.30/entry/day. Cheaper HDB parking at Blks 201–206 via link bridge.",
  },
  {
    id: "ALEXANDRA_HOSPITAL",
    keywords: [
      "ALEXANDRA HOSPITAL",
      "AH",
      "378 ALEXANDRA ROAD",
      "378 ALEXANDRA RD",
      "159964",
    ],
    name: "Alexandra Hospital (AH)",
    category: "hospital",
    address: "378 Alexandra Road, Singapore 159964",
    entranceLat: 1.28690,
    entranceLng: 103.80118,
    entranceLabel: "Enter via Alexandra Rd",
    region: "South",
    gracePeriodMins: 15,
    weekday: [
      { start: "00:00", end: "23:59", perMinute: 0.035, maxCap: 25.00 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perMinute: 0.035, maxCap: 25.00 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perMinute: 0.035, maxCap: 25.00 },
    ],
    remarks:
      "15-min grace period. $0.035/min ($2.10/hr) capped at $25.00 per day (7am–6:59am) daily incl. Sun & PH. Motorcycles $1.30/entry.",
  },
  {
    id: "JURONG_MEDICAL_CENTRE",
    keywords: [
      "JURONG MEDICAL CENTRE",
      "JMC",
      "60 JURONG WEST CENTRAL 3",
      "648346",
    ],
    name: "Jurong Medical Centre (JMC)",
    category: "medical",
    address: "60 Jurong West Central 3, Singapore 648346",
    entranceLat: 1.34075,
    entranceLng: 103.70453,
    entranceLabel: "Enter via Jurong West Central 3 (next to Frontier CC)",
    region: "West",
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 2.15, subsequentHalfHour: 1.07 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 2.15, subsequentHalfHour: 1.07 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 2.15, subsequentHalfHour: 1.07 },
    ],
    remarks:
      "$2.15 for 1st hr, $1.07 per subsequent 30 mins daily. Cheaper alternative: HDB Blk 686 MSCP directly opposite JMC ($1.20/hr).",
  },
  {
    id: "ST_LUKES_HOSPITAL",
    keywords: [
      "ST LUKE'S HOSPITAL",
      "ST LUKES HOSPITAL",
      "SAINT LUKE'S HOSPITAL",
      "SLH",
      "2 BUKIT BATOK STREET 11",
      "2 BUKIT BATOK ST 11",
      "659674",
    ],
    name: "St Luke's Hospital",
    category: "hospital",
    address: "2 Bukit Batok Street 11, Singapore 659674",
    entranceLat: 1.34947,
    entranceLng: 103.74211,
    entranceLabel: "Enter via Bukit Batok St 11",
    region: "West",
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.50, subsequentHalfHour: 0.75 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.50, subsequentHalfHour: 0.75 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.50, subsequentHalfHour: 0.75 },
    ],
    remarks:
      "Limited on-site lots at $1.50/hr daily incl. Sun & PH. Additional HDB parking available at nearby Blks 140–154 Bukit Batok St 11 ($1.20/hr).",
  },
]
