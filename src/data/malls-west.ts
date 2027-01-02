import type { MallRateConfig } from "./mall-types"

/**
 * West Singapore Shopping Malls (Clementi, Buona Vista, Holland, Dover,
 * Science Park, Bukit Timah, Hillview, Bukit Panjang, Choa Chu Kang,
 * Yew Tee, Bukit Batok, Tengah, Boon Lay, Pioneer, Taman Jurong).
 *
 * Excludes malls already defined in mall-rates.ts:
 * WESTGATE, JEM, JURONG_POINT, IMM_BUILDING, THE_STAR_VISTA, BUKIT_PANJANG_PLAZA.
 * (JCube is permanently closed.)
 *
 * Rates verified against official mall websites, LTA OneMotoring (Apr 2026),
 * EVolt.sg (Oct 2026), ParkingGoWhere (May–Jun 2026), SGCarmart, Motorist.sg,
 * and HDB standard rates. Coordinates target the carpark entrance / gantry.
 */
export const westMallsData: MallRateConfig[] = [
  // =========================================================================
  // Clementi / Buona Vista / Holland / Dover / Science Park
  // =========================================================================
  {
    id: "THE_CLEMENTI_MALL",
    keywords: [
      "THE CLEMENTI MALL",
      "CLEMENTI MALL",
      "3155 COMMONWEALTH AVENUE WEST",
      "3155 COMMONWEALTH AVE WEST",
    ],
    name: "The Clementi Mall",
    category: "mall",
    address: "3155 Commonwealth Avenue West, Singapore 129588",
    entranceLat: 1.31550,
    entranceLng: 103.76457,
    entranceLabel: "Enter via Commonwealth Ave West",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.70, subsequentHalfHour: 0.85 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.70, subsequentHalfHour: 0.85 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.70, subsequentHalfHour: 0.85 },
    ],
    remarks:
      "Basement 2 carpark entered from Commonwealth Ave West (Clementi Ave 3 entrance is goods vehicles only). Flat daily rate: $1.70 1st hr, $0.85/30m.",
  },
  {
    id: "CLEMENTI_321",
    keywords: [
      "321 CLEMENTI",
      "CLEMENTI 321",
      "321 CLEMENTI AVENUE 3",
      "321 CLEMENTI AVE 3",
    ],
    name: "321 Clementi",
    category: "mall",
    address: "321 Clementi Avenue 3, Singapore 129905",
    entranceLat: 1.31202,
    entranceLng: 103.76496,
    entranceLabel: "Enter via Clementi Ave 3",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.50, subsequentHalfHour: 0.80 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.50, subsequentHalfHour: 0.80 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.50, subsequentHalfHour: 0.80 },
    ],
    remarks:
      "10-min grace period. Daily $1.50 1st hr, $0.80/subsequent 30m. Weekday lunch promo: 2 hrs free with min. $30 spend.",
  },
  {
    id: "GRANTRAL_MALL_CLEMENTI",
    keywords: [
      "GRANTRAL MALL CLEMENTI",
      "GRANTRAL MALL @ CLEMENTI",
      "CITYVIBE",
      "3151 COMMONWEALTH AVENUE WEST",
      "3151 COMMONWEALTH AVE WEST",
    ],
    name: "Grantral Mall @ Clementi",
    category: "mall",
    address: "3151 Commonwealth Avenue West, Singapore 129581",
    entranceLat: 1.31430,
    entranceLng: 103.76514,
    entranceLabel: "Enter via Commonwealth Ave West",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    saturday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "22:29", perEntry: 0 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    remarks:
      "HDB/URA parking rates ($0.60/30m, $5 overnight cap). Free parking on Sun & PH (7:00am–10:30pm). 10-min grace period.",
  },
  {
    id: "WEST_COAST_PLAZA",
    keywords: [
      "WEST COAST PLAZA",
      "154 WEST COAST ROAD",
      "154 WEST COAST RD",
      "GINZA PLAZA",
    ],
    name: "West Coast Plaza",
    category: "mall",
    address: "154 West Coast Road, Singapore 127371",
    entranceLat: 1.30364,
    entranceLng: 103.76601,
    entranceLabel: "Enter via West Coast Rd",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:00", end: "17:59", firstHour: 1.53, subsequentQuarterHour: 0.38 },
      { start: "18:00", end: "06:59", perEntry: 2.29 },
    ],
    saturday: [
      { start: "07:00", end: "17:59", firstHour: 1.64, subsequentQuarterHour: 0.41 },
      { start: "18:00", end: "06:59", perEntry: 2.45 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "17:59", firstHour: 1.64, subsequentQuarterHour: 0.41 },
      { start: "18:00", end: "06:59", perEntry: 2.45 },
    ],
    remarks:
      "Far East Mall. 10-min grace period. Weekdays $1.53 1st hr ($0.38/15m), $2.29/entry after 6pm; Weekends/PH $1.64 1st hr ($0.41/15m), $2.45/entry after 6pm.",
  },
  {
    id: "ROCHESTER_MALL",
    keywords: [
      "ROCHESTER MALL",
      "35 ROCHESTER DRIVE",
      "35 ROCHESTER DR",
      "ROCHESTER PARK",
    ],
    name: "Rochester Mall",
    category: "mall",
    address: "35 Rochester Drive, Singapore 138639",
    entranceLat: 1.30537,
    entranceLng: 103.78794,
    entranceLabel: "Enter via Rochester Dr",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.70, subsequentHalfHour: 0.85 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.70, subsequentHalfHour: 0.85 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.70, subsequentHalfHour: 0.85 },
    ],
    remarks:
      "10-min grace period. Daily flat hourly schedule: $1.70 1st hr, $0.85/subsequent 30m. Near Buona Vista MRT.",
  },
  {
    id: "ONE_HOLLAND_VILLAGE",
    keywords: [
      "ONE HOLLAND VILLAGE",
      "7 HOLLAND VILLAGE WAY",
      "ONE HOLLAND V",
    ],
    name: "One Holland Village",
    category: "mall",
    address: "7 Holland Village Way, Singapore 275748",
    entranceLat: 1.31151,
    entranceLng: 103.79347,
    entranceLabel: "Enter via Holland Village Way",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:00", end: "17:59", firstHour: 2.18, subsequentQuarterHour: 0.55 },
      { start: "18:00", end: "06:59", perEntry: 3.27 },
    ],
    saturday: [
      { start: "07:00", end: "17:59", firstHour: 2.29, subsequentQuarterHour: 0.57 },
      { start: "18:00", end: "06:59", perEntry: 3.43 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "17:59", firstHour: 2.29, subsequentQuarterHour: 0.57 },
      { start: "18:00", end: "06:59", perEntry: 3.43 },
    ],
    remarks:
      "Far East Mall. 10-min grace period. Weekdays $2.18 1st hr ($0.55/15m), $3.27/entry 6pm–7am; Weekends/PH $2.29 1st hr ($0.57/15m), $3.43/entry 6pm–7am.",
  },
  {
    id: "HOLLAND_ROAD_SHOPPING_CENTRE",
    keywords: [
      "HOLLAND ROAD SHOPPING CENTRE",
      "HOLLAND ROAD SC",
      "HOLLAND VILLAGE SHOPPING CENTRE",
      "211 HOLLAND AVENUE",
      "211 HOLLAND AVE",
    ],
    name: "Holland Road Shopping Centre",
    category: "mall",
    address: "211 Holland Avenue, Singapore 278967",
    entranceLat: 1.31026,
    entranceLng: 103.79535,
    entranceLabel: "Enter via Holland Ave",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "20:59", firstHalfHour: 2.60, subsequentHalfHour: 2.60 },
      { start: "21:00", end: "23:59", perEntry: 5.40 },
    ],
    saturday: [
      { start: "00:00", end: "20:59", firstHalfHour: 2.60, subsequentHalfHour: 2.60 },
      { start: "21:00", end: "23:59", perEntry: 6.50 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "20:59", firstHalfHour: 2.60, subsequentHalfHour: 2.60 },
      { start: "21:00", end: "23:59", perEntry: 5.40 },
    ],
    remarks:
      "Very expensive daytime rate ($2.60/30m). Mon–Thu & Sun/PH 9pm–12am: $5.40/entry; Fri–Sat & PH Eve 9pm–12am: $6.50/entry. Nearby HDB Blk 5A Holland Close is much cheaper.",
  },
  {
    id: "GENEO_SCIENCE_PARK",
    keywords: [
      "GENEO",
      "GENEO SCIENCE PARK",
      "1 SCIENCE PARK DRIVE",
      "1 SCIENCE PARK DR",
      "SINGAPORE SCIENCE PARK",
    ],
    name: "Geneo @ Singapore Science Park",
    category: "mall",
    address: "1 Science Park Drive, Singapore 118221",
    entranceLat: 1.29187,
    entranceLng: 103.78636,
    entranceLabel: "Enter via Science Park Dr",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "17:59", firstHour: 1.64, subsequentHalfHour: 1.09, maxCap: 20.00 },
      { start: "18:00", end: "23:59", perEntry: 0 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", perEntry: 0 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perEntry: 0 },
    ],
    remarks:
      "CapitaLand retail & life sciences hub next to Kent Ridge MRT. Free parking on weekday evenings (6pm–12am) and all day on Sat, Sun & PH. Weekday max cap $20.",
  },

  // =========================================================================
  // Bukit Timah / Hillview / Bukit Panjang
  // =========================================================================
  {
    id: "BUKIT_TIMAH_PLAZA",
    keywords: [
      "BUKIT TIMAH PLAZA",
      "1 JALAN ANAK BUKIT",
      "1 JLN ANAK BUKIT",
    ],
    name: "Bukit Timah Plaza",
    category: "mall",
    address: "1 Jalan Anak Bukit, Singapore 588996",
    entranceLat: 1.33868,
    entranceLng: 103.77859,
    entranceLabel: "Enter via Jalan Anak Bukit",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:30", end: "16:59", firstHour: 1.65, subsequentHalfHour: 0.83 },
      { start: "17:00", end: "07:29", perEntry: 2.85 },
    ],
    saturday: [
      { start: "07:30", end: "16:59", firstHour: 1.80, subsequentHalfHour: 0.90 },
      { start: "17:00", end: "07:29", perEntry: 2.85 },
    ],
    sundayAndPh: [
      { start: "07:30", end: "16:59", firstTwoHours: 2.85, subsequentHalfHour: 0.83 },
      { start: "17:00", end: "07:29", perEntry: 2.85 },
    ],
    remarks:
      "Level 3 & Basement MSCP (incl. 9% GST). Weekdays $1.65/hr; Sat $1.80/hr; Sun/PH $2.85 for 1st 3 hrs then $1.65/hr. Flat $2.85/entry after 5pm daily.",
  },
  {
    id: "BEAUTY_WORLD_CENTRE",
    keywords: [
      "BEAUTY WORLD CENTRE",
      "BEAUTY WORLD FOOD CENTRE",
      "144 UPPER BUKIT TIMAH ROAD",
      "144 UPPER BUKIT TIMAH RD",
    ],
    name: "Beauty World Centre",
    category: "mall",
    address: "144 Upper Bukit Timah Road, Singapore 588177",
    entranceLat: 1.34236,
    entranceLng: 103.77656,
    entranceLabel: "Enter via Upper Bukit Timah Rd service road",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.60, subsequentHalfHour: 0.80 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.60, subsequentHalfHour: 0.80 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.60, subsequentHalfHour: 0.80 },
    ],
    remarks:
      "Basement carpark entered from the service road alongside Upper Bukit Timah Rd. 10-min grace period. Daily $1.60/hr.",
  },
  {
    id: "BUKIT_TIMAH_SHOPPING_CENTRE",
    keywords: [
      "BUKIT TIMAH SHOPPING CENTRE",
      "BUKIT TIMAH SC",
      "170 UPPER BUKIT TIMAH ROAD",
      "170 UPPER BUKIT TIMAH RD",
    ],
    name: "Bukit Timah Shopping Centre",
    category: "mall",
    address: "170 Upper Bukit Timah Road, Singapore 588179",
    entranceLat: 1.34326,
    entranceLng: 103.77605,
    entranceLabel: "Enter via Upper Bukit Timah Rd service road",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:00", end: "16:59", firstHour: 2.13, subsequentHalfHour: 1.07 },
      { start: "17:00", end: "06:59", perEntry: 4.03 },
    ],
    saturday: [
      { start: "07:00", end: "16:59", firstHour: 2.13, subsequentHalfHour: 1.07 },
      { start: "17:00", end: "06:59", perEntry: 4.03 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "16:59", firstHour: 2.13, subsequentHalfHour: 1.07 },
      { start: "17:00", end: "06:59", perEntry: 4.03 },
    ],
    remarks:
      "10-min grace period. Daily 7:01am–5:00pm: $2.13/hr; 5:00pm–7:00am: $4.03/entry. Entrance along service road off Upper Bukit Timah Rd.",
  },
  {
    id: "KAP_MALL",
    keywords: [
      "KAP MALL",
      "KING ALBERT PARK MALL",
      "KING ALBERT PARK",
      "9 KING ALBERT PARK",
    ],
    name: "KAP Mall (King Albert Park)",
    category: "mall",
    address: "9 King Albert Park, Singapore 598332",
    entranceLat: 1.33684,
    entranceLng: 103.77931,
    entranceLabel: "Enter via King Albert Park",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.60, subsequentHalfHour: 0.80 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.60, subsequentHalfHour: 0.80 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.60, subsequentHalfHour: 0.80 },
    ],
    remarks:
      "10-min grace period. Daily $1.60 per hour or part thereof (Mon–Sun & PH). Basement carpark with EV chargers at B1 Lots 19–21.",
  },
  {
    id: "CORONATION_SHOPPING_PLAZA",
    keywords: [
      "CORONATION SHOPPING PLAZA",
      "CORONATION PLAZA",
      "587 BUKIT TIMAH ROAD",
      "587 BUKIT TIMAH RD",
    ],
    name: "Coronation Shopping Plaza",
    category: "mall",
    address: "587 Bukit Timah Road, Singapore 269707",
    entranceLat: 1.32384,
    entranceLng: 103.81000,
    entranceLabel: "Enter via Coronation Walk",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 2.83, subsequentHalfHour: 1.42 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 2.83, subsequentHalfHour: 1.42 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 2.83, subsequentHalfHour: 1.42 },
    ],
    remarks:
      "Entrance via Coronation Walk. Daily $2.83/hr (excl. GST; ~$3.09/hr incl. GST). Near Tan Kah Kee MRT.",
  },
  {
    id: "THE_RAIL_MALL",
    keywords: [
      "THE RAIL MALL",
      "RAIL MALL",
      "380 UPPER BUKIT TIMAH ROAD",
      "380 UPPER BUKIT TIMAH RD",
    ],
    name: "The Rail Mall",
    category: "mall",
    address: "380 Upper Bukit Timah Road, Singapore 678040",
    entranceLat: 1.35856,
    entranceLng: 103.76809,
    entranceLabel: "Enter via Jalan Asas off Upper Bukit Timah Rd",
    region: "West",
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
      "Open-air strip mall next to Rail Corridor. Carpark entered via Jalan Asas off Upper Bukit Timah Rd. Daily $1.40/hr.",
  },
  {
    id: "HILLV2",
    keywords: [
      "HILLV2",
      "HILL V2",
      "4 HILLVIEW RISE",
    ],
    name: "HillV2",
    category: "mall",
    address: "4 Hillview Rise, Singapore 667979",
    entranceLat: 1.36355,
    entranceLng: 103.76424,
    entranceLabel: "Enter via Hillview Rise",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.53, subsequentHalfHour: 0.92 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.53, subsequentHalfHour: 0.92 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.53, subsequentHalfHour: 0.92 },
    ],
    remarks:
      "Daily rate: $1.53 for 1st hr, $0.92 for every subsequent 30 mins (Mon–Sun & PH).",
  },
  {
    id: "HILLION_MALL",
    keywords: [
      "HILLION MALL",
      "HILLION",
      "17 PETIR ROAD",
      "17 PETIR RD",
    ],
    name: "Hillion Mall",
    category: "mall",
    address: "17 Petir Road, Singapore 678278",
    entranceLat: 1.37832,
    entranceLng: 103.76387,
    entranceLabel: "Enter via Petir Rd",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "17:59", firstHour: 1.48, subsequentQuarterHour: 0.48 },
      { start: "18:00", end: "22:59", perEntry: 2.85 },
      { start: "23:00", end: "23:59", firstHour: 1.48, subsequentQuarterHour: 0.48 },
    ],
    saturday: [
      { start: "00:00", end: "17:59", firstTwoHours: 2.85, subsequentQuarterHour: 0.48 },
      { start: "18:00", end: "22:59", perEntry: 2.85 },
      { start: "23:00", end: "23:59", firstTwoHours: 2.85, subsequentQuarterHour: 0.48 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "17:59", firstTwoHours: 2.85, subsequentQuarterHour: 0.48 },
      { start: "18:00", end: "22:59", perEntry: 2.85 },
      { start: "23:00", end: "23:59", firstTwoHours: 2.85, subsequentQuarterHour: 0.48 },
    ],
    remarks:
      "Integrated with Bukit Panjang MRT/LRT. 30-min grace period 7am–10am on weekdays (10 mins otherwise). $2.85/entry 6pm–11pm daily.",
  },
  {
    id: "JUNCTION_10",
    keywords: [
      "JUNCTION 10",
      "TEN MILE JUNCTION",
      "1 WOODLANDS ROAD",
      "1 WOODLANDS RD",
    ],
    name: "Junction 10",
    category: "mall",
    address: "1 Woodlands Road, Singapore 677899",
    entranceLat: 1.38061,
    entranceLng: 103.76004,
    entranceLabel: "Enter via Woodlands Rd",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.31, subsequentQuarterHour: 0.38 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstTwoHours: 2.83, subsequentQuarterHour: 0.38 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstTwoHours: 2.83, subsequentQuarterHour: 0.38 },
    ],
    remarks:
      "Weekdays $1.31 1st hr ($0.38/15m); Weekends & PH $2.83 1st 2 hrs ($0.38/15m). Entrance on Woodlands Rd.",
  },
  {
    id: "FAJAR_SHOPPING_CENTRE",
    keywords: [
      "FAJAR SHOPPING CENTRE",
      "FAJAR SC",
      "445 FAJAR ROAD",
      "446A FAJAR ROAD",
    ],
    name: "Fajar Shopping Centre",
    category: "mall",
    address: "445 Fajar Road, Singapore 670445",
    entranceLat: 1.38401,
    entranceLng: 103.77103,
    entranceLabel: "Enter via Fajar Rd (Blk 446A MSCP)",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    saturday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    remarks:
      "HDB neighbourhood centre MSCP (Blk 446A Fajar Rd). $0.60/30m daily ($12 day cap, $5 overnight cap 10:30pm–7am). Paid on Sundays/PH.",
  },
  {
    id: "GREENRIDGE_SHOPPING_CENTRE",
    keywords: [
      "GREENRIDGE SHOPPING CENTRE",
      "GREENRIDGE SC",
      "524A JELAPANG ROAD",
      "524A JELAPANG RD",
    ],
    name: "Greenridge Shopping Centre",
    category: "mall",
    address: "524A Jelapang Road, Singapore 671524",
    entranceLat: 1.38542,
    entranceLng: 103.76607,
    entranceLabel: "Enter via Jelapang Rd (HDB PDP5)",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:00", end: "11:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
      { start: "12:00", end: "13:59", perEntry: 0 },
      { start: "14:00", end: "16:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
      { start: "17:00", end: "23:59", perEntry: 1.00 },
      { start: "00:00", end: "06:59", perEntry: 2.00 },
    ],
    saturday: [
      { start: "07:00", end: "11:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
      { start: "12:00", end: "13:59", perEntry: 0 },
      { start: "14:00", end: "16:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
      { start: "17:00", end: "23:59", perEntry: 1.00 },
      { start: "00:00", end: "06:59", perEntry: 2.00 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perEntry: 1.00 },
    ],
    remarks:
      "HDB neighbourhood mall (PDP5). Free lunch parking 12pm–2pm (Mon–Sat); $1/entry after 5pm & all day Sun/PH.",
  },

  // =========================================================================
  // Choa Chu Kang / Yew Tee / Bukit Batok / Tengah
  // =========================================================================
  {
    id: "LOT_ONE",
    keywords: [
      "LOT ONE",
      "LOT ONE SHOPPERS MALL",
      "LOT 1",
      "21 CHOA CHU KANG AVENUE 4",
      "21 CHOA CHU KANG AVE 4",
    ],
    name: "Lot One Shoppers' Mall",
    category: "mall",
    address: "21 Choa Chu Kang Avenue 4, Singapore 689812",
    entranceLat: 1.38507,
    entranceLng: 103.74524,
    entranceLabel: "Enter via Choa Chu Kang Ave 4",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "17:59", firstHour: 1.35, subsequentQuarterHour: 0.45 },
      { start: "18:00", end: "23:59", perEntry: 2.65 },
    ],
    saturday: [
      { start: "00:00", end: "02:59", subsequentQuarterHour: 0.45 },
      { start: "03:00", end: "17:59", firstTwoHours: 2.65, subsequentQuarterHour: 0.45 },
      { start: "18:00", end: "23:59", perEntry: 2.65 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "02:59", subsequentQuarterHour: 0.45 },
      { start: "03:00", end: "17:59", firstTwoHours: 2.65, subsequentQuarterHour: 0.45 },
      { start: "18:00", end: "23:59", perEntry: 2.65 },
    ],
    remarks:
      "CapitaLand mall beside Choa Chu Kang MRT. 10-min grace period. Weekdays $1.35 1st hr ($0.45/15m); Weekends/PH $2.65 1st 2 hrs ($0.45/15m); $2.65/entry after 6pm daily.",
  },
  {
    id: "YEW_TEE_POINT",
    keywords: [
      "YEW TEE POINT",
      "YEWTEE POINT",
      "21 CHOA CHU KANG NORTH 6",
    ],
    name: "YewTee Point",
    category: "mall",
    address: "21 Choa Chu Kang North 6, Singapore 689578",
    entranceLat: 1.39706,
    entranceLng: 103.74666,
    entranceLabel: "Enter via Yew Tee Close",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "23:59", firstHour: 1.53, subsequentHalfHour: 0.98 },
    ],
    saturday: [
      { start: "00:00", end: "23:59", firstHour: 1.61, subsequentHalfHour: 0.98 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", firstHour: 1.61, subsequentHalfHour: 0.98 },
    ],
    remarks:
      "Entrance via Yew Tee Close (2.1m height limit). 10-min grace period. Weekdays $1.53 1st hr ($0.98/30m); Weekends/PH $1.61 1st hr ($0.98/30m). 24-hr carpark.",
  },
  {
    id: "YEW_TEE_SQUARE",
    keywords: [
      "YEW TEE SQUARE",
      "624 CHOA CHU KANG STREET 62",
      "625A CHOA CHU KANG STREET 62",
    ],
    name: "Yew Tee Square",
    category: "mall",
    address: "624 Choa Chu Kang Street 62, Singapore 680624",
    entranceLat: 1.39838,
    entranceLng: 103.74674,
    entranceLabel: "Enter via Choa Chu Kang St 62 (Blk 625A MSCP)",
    region: "West",
    gracePeriodMins: 15,
    weekday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    saturday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "22:29", perEntry: 0 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    remarks:
      "Served by adjacent HDB MSCP CKM2 (Blk 625A Choa Chu Kang St 62, 2.15m clearance). Standard HDB rates ($0.60/30m, free Sun & PH 7am–10:30pm, $5 night cap).",
  },
  {
    id: "LIMBANG_SHOPPING_CENTRE",
    keywords: [
      "LIMBANG SHOPPING CENTRE",
      "LIMBANG SC",
      "533 CHOA CHU KANG STREET 51",
      "533A CHOA CHU KANG STREET 51",
    ],
    name: "Limbang Shopping Centre",
    category: "mall",
    address: "533 Choa Chu Kang Street 51, Singapore 680533",
    entranceLat: 1.39158,
    entranceLng: 103.74337,
    entranceLabel: "Enter via Choa Chu Kang St 51 (HDB PDC5)",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:00", end: "17:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
      { start: "18:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 1.50 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    saturday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 1.50 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 1.50 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    remarks:
      "HDB neighbourhood mall MSCP (PDC5, Blk 533A). $0.60/30m; capped at $1.50 on weekday evenings (6pm–10:30pm) and weekends/PH (7am–10:30pm); $5 overnight cap.",
  },
  {
    id: "KEAT_HONG_SHOPPING_CENTRE",
    keywords: [
      "KEAT HONG SHOPPING CENTRE",
      "KEAT HONG SC",
      "253 CHOA CHU KANG AVENUE 1",
      "253A CHOA CHU KANG AVENUE 1",
    ],
    name: "Keat Hong Shopping Centre",
    category: "mall",
    address: "253 Choa Chu Kang Avenue 1, Singapore 680253",
    entranceLat: 1.37739,
    entranceLng: 103.74396,
    entranceLabel: "Enter via Choa Chu Kang Ave 1 (Blk 253A MSCP)",
    region: "West",
    gracePeriodMins: 15,
    weekday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    saturday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "22:29", perEntry: 0 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    remarks:
      "Served by HDB MSCP CK32 (Blk 253A Choa Chu Kang Ave 1, 2.0m clearance). Standard HDB rates ($0.60/30m, free Sun & PH 7am–10:30pm, $5 overnight cap).",
  },
  {
    id: "SUNSHINE_PLACE",
    keywords: [
      "SUNSHINE PLACE",
      "475 CHOA CHU KANG AVENUE 3",
      "475 CHOA CHU KANG AVE 3",
    ],
    name: "Sunshine Place",
    category: "mall",
    address: "475 Choa Chu Kang Avenue 3, Singapore 680475",
    entranceLat: 1.37789,
    entranceLng: 103.73875,
    entranceLabel: "Enter via Choa Chu Kang Ave 3 (HDB PDC4)",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    saturday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    remarks:
      "HDB neighbourhood mall basement carpark (PDC4, 2.15m clearance). $0.60/30m daily ($12 day cap, $5 overnight cap 10:30pm–7am).",
  },
  {
    id: "WEST_MALL",
    keywords: [
      "WEST MALL",
      "WESTMALL",
      "1 BUKIT BATOK CENTRAL LINK",
    ],
    name: "West Mall",
    category: "mall",
    address: "1 Bukit Batok Central Link, Singapore 658713",
    entranceLat: 1.35019,
    entranceLng: 103.74902,
    entranceLabel: "Enter via Bukit Batok Central Link",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "06:00", end: "16:59", firstTwoHours: 2.20, subsequentHalfHour: 0.70 },
      { start: "17:00", end: "05:59", perEntry: 2.95 },
    ],
    saturday: [
      { start: "06:00", end: "16:59", firstHour: 1.40, subsequentHalfHour: 0.70 },
      { start: "17:00", end: "05:59", perEntry: 2.95 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "23:59", perEntry: 2.95 },
    ],
    remarks:
      "Revised rates w.e.f. 1 Mar 2026 (incl. GST). 10-min grace period. Weekdays $2.20 1st 2 hrs ($0.70/30m); Sat $1.40 1st hr ($0.70/30m); $2.95/entry after 5pm & all day Sun/PH.",
  },
  {
    id: "LE_QUEST_MALL",
    keywords: [
      "LE QUEST MALL",
      "LE QUEST",
      "LE QUEST SHOPPING MALL",
      "4 BUKIT BATOK STREET 41",
    ],
    name: "Le Quest Mall",
    category: "mall",
    address: "4 Bukit Batok Street 41, Singapore 657991",
    entranceLat: 1.35594,
    entranceLng: 103.74116,
    entranceLabel: "Enter via Bukit Batok St 41",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "00:00", end: "05:59", firstHour: 1.00, subsequentHalfHour: 0.50 },
      { start: "06:00", end: "11:59", firstTwoHours: 1.00, subsequentHalfHour: 0.50 },
      { start: "12:00", end: "13:59", perEntry: 0 },
      { start: "14:00", end: "17:59", firstTwoHours: 1.00, subsequentHalfHour: 0.50 },
      { start: "18:00", end: "23:59", perEntry: 2.50 },
    ],
    saturday: [
      { start: "00:00", end: "05:59", firstHour: 1.00, subsequentHalfHour: 0.50 },
      { start: "06:00", end: "17:59", firstTwoHours: 1.00, subsequentHalfHour: 0.50 },
      { start: "18:00", end: "23:59", perEntry: 2.50 },
    ],
    sundayAndPh: [
      { start: "00:00", end: "05:59", firstHour: 1.00, subsequentHalfHour: 0.50 },
      { start: "06:00", end: "17:59", firstTwoHours: 1.00, subsequentHalfHour: 0.50 },
      { start: "18:00", end: "23:59", perEntry: 2.50 },
    ],
    remarks:
      "Very affordable Bukit Batok West mall: $1.00 for 1st 2 hrs ($1.00/subsequent hr) 6am–6pm; free weekday lunch parking 12pm–2pm; $2.50/entry 6pm–12am; $1.00/hr 12am–6am (excl. GST).",
  },
  {
    id: "PLANTATION_PLAZA",
    keywords: [
      "PLANTATION PLAZA",
      "TENGAH PLANTATION PLAZA",
      "127 PLANTATION CRESCENT",
      "126A TENGAH DRIVE",
    ],
    name: "Plantation Plaza",
    category: "mall",
    address: "127 Plantation Crescent, Singapore 690127",
    entranceLat: 1.35787,
    entranceLng: 103.73410,
    entranceLabel: "Enter via Plantation Cres / Tengah Dr (HDB THPP)",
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
      "Tengah's first neighbourhood centre (basement carpark Blk 128A/128B, HDB THPP). $0.60/30m daily ($5 overnight cap). Paid on Sundays & PH (no free Sunday parking).",
  },

  // =========================================================================
  // Jurong / Boon Lay / Pioneer
  // =========================================================================
  {
    id: "BOON_LAY_SHOPPING_CENTRE",
    keywords: [
      "BOON LAY SHOPPING CENTRE",
      "BOON LAY SC",
      "221 BOON LAY PLACE",
      "221 BOON LAY PL",
    ],
    name: "Boon Lay Shopping Centre",
    category: "mall",
    address: "221 Boon Lay Place, Singapore 640221",
    entranceLat: 1.34543,
    entranceLng: 103.71339,
    entranceLabel: "Enter via Boon Lay Pl (HDB BL8)",
    region: "West",
    gracePeriodMins: 15,
    weekday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    saturday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "22:29", perEntry: 0 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    remarks:
      "HDB neighbourhood centre carpark (BL8 / Blk 221 Boon Lay Pl). Standard HDB rates: $0.60/30m, free Sun & PH (7am–10:30pm), $5 overnight cap.",
  },
  {
    id: "GEK_POH_SHOPPING_CENTRE",
    keywords: [
      "GEK POH SHOPPING CENTRE",
      "GEK POH SC",
      "GEK POH VILLE",
      "762 JURONG WEST STREET 75",
      "762A JURONG WEST STREET 75",
    ],
    name: "Gek Poh Shopping Centre",
    category: "mall",
    address: "762 Jurong West Street 75, Singapore 640762",
    entranceLat: 1.34896,
    entranceLng: 103.69791,
    entranceLabel: "Enter via Jurong West St 75 (HDB PDJ7)",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:00", end: "22:29", perMinute: 0.02, maxCap: 12.00 },
      { start: "22:30", end: "06:59", perMinute: 0.02, maxCap: 5.00 },
    ],
    saturday: [
      { start: "07:00", end: "22:29", perMinute: 0.02, maxCap: 12.00 },
      { start: "22:30", end: "06:59", perMinute: 0.02, maxCap: 5.00 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "22:29", perMinute: 0.02, maxCap: 12.00 },
      { start: "22:30", end: "06:59", perMinute: 0.02, maxCap: 5.00 },
    ],
    remarks:
      "HDB neighbourhood mall MSCP (PDJ7, Blk 762A Jurong West St 75, 2.0m clearance). $0.02/min ($1.20/hr), $12 day cap, $5 overnight cap.",
  },
  {
    id: "PIONEER_MALL",
    keywords: [
      "PIONEER MALL",
      "638 JURONG WEST STREET 61",
      "638A JURONG WEST STREET 61",
    ],
    name: "Pioneer Mall",
    category: "mall",
    address: "638 Jurong West Street 61, Singapore 640638",
    entranceLat: 1.34201,
    entranceLng: 103.69758,
    entranceLabel: "Enter via Jurong West St 61 (HDB JM31)",
    region: "West",
    gracePeriodMins: 15,
    weekday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    saturday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 12.00 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    remarks:
      "HDB neighbourhood mall MSCP (JM31, Blk 638A Jurong West St 61, 2.15m clearance). Non-central HDB rates: $0.60/30m, $12 day cap, $5 overnight cap.",
  },
  {
    id: "TAMAN_JURONG_SHOPPING_CENTRE",
    keywords: [
      "TAMAN JURONG SHOPPING CENTRE",
      "TAMAN JURONG SC",
      "399 YUNG SHENG ROAD",
      "399 YUNG SHENG RD",
    ],
    name: "Taman Jurong Shopping Centre",
    category: "mall",
    address: "399 Yung Sheng Road, Singapore 610399",
    entranceLat: 1.33472,
    entranceLng: 103.72042,
    entranceLabel: "Enter via Yung Sheng Rd (HDB PDJ3)",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      { start: "07:00", end: "11:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
      { start: "12:00", end: "13:59", perEntry: 0 },
      { start: "14:00", end: "17:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60 },
      { start: "18:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 1.50 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    saturday: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 1.50 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    sundayAndPh: [
      { start: "07:00", end: "22:29", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 1.50 },
      { start: "22:30", end: "06:59", firstHalfHour: 0.60, subsequentHalfHour: 0.60, maxCap: 5.00 },
    ],
    remarks:
      "HDB neighbourhood mall basement carpark (PDJ3, 2.1m clearance). 10-min grace period. Free lunch 12pm–2pm (Mon–Fri, excl. PH); $0.60/30m capped at $1.50 weekday evenings & weekends/PH; $5 overnight cap.",
  },
]
