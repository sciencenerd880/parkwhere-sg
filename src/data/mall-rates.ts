import type { MallRateConfig, TimeBandRate } from "./mall-types"
import { eastMallsData } from "./malls-east"
import { northEastMallsData } from "./malls-northeast"
import { northMallsData } from "./malls-north"
import { westMallsData } from "./malls-west"
import { centralOrchardMallsData } from "./malls-central-orchard"
import { centralSouthMallsData } from "./malls-central-south"
import { publicHospitalsData } from "./healthcare-hospitals-public"
import { privateHospitalsData } from "./healthcare-hospitals-private"
import { polyclinicsData } from "./healthcare-polyclinics"

export type { MallRateConfig, TimeBandRate }

const coreMallRatesData: MallRateConfig[] = [
  {
    id: "BEDOK_MALL",
    keywords: ["BEDOK MALL", "311 NEW UPPER CHANGI ROAD", "311 NEW UPPER CHANGI"],
    name: "Bedok Mall",
    address: "311 New Upper Changi Road, Singapore 467360",
    entranceLat: 1.32436,
    entranceLng: 103.9296,
    entranceLabel: "Enter via New Upper Changi Rd",
    region: "East",
    gracePeriodMins: 15,
    weekday: [
      {
        start: "00:00",
        end: "17:59",
        firstHour: 1.55,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 2.60,
      },
    ],
    saturday: [
      {
        start: "00:00",
        end: "17:59",
        firstHour: 1.55,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 2.60,
      },
    ],
    sundayAndPh: [
      {
        start: "00:00",
        end: "17:59",
        firstHour: 1.55,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 2.60,
      },
    ],
    remarks: "15-min grace period. $2.60 per entry after 6:00 PM every day.",
  },
  {
    id: "VIVOCITY",
    keywords: ["VIVOCITY", "HARBOURFRONT", "1 HARBOURFRONT WALK"],
    name: "VivoCity",
    address: "1 HarbourFront Walk, Singapore 098585",
    entranceLat: 1.26493,
    entranceLng: 103.82265,
    entranceLabel: "Enter via HarbourFront Walk / Sentosa Gateway",
    region: "South",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "17:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "06:59",
        perEntry: 3.50,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "17:59",
        firstHour: 2.20,
        subsequentHalfHour: 1.10,
      },
      {
        start: "18:00",
        end: "06:59",
        perEntry: 4.00,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "17:59",
        firstHour: 2.20,
        subsequentHalfHour: 1.10,
      },
      {
        start: "18:00",
        end: "06:59",
        perEntry: 4.00,
      },
    ],
    remarks: "10-min grace period. $3.50 per entry after 6:00 PM (Mon–Fri), $4.00 on weekends.",
  },
  {
    id: "ION_ORCHARD",
    keywords: ["ION ORCHARD", "2 ORCHARD TURN"],
    name: "ION Orchard",
    address: "2 Orchard Turn, Singapore 238801",
    entranceLat: 1.30468,
    entranceLng: 103.83175,
    entranceLabel: "Enter via Orchard Turn / Paterson Rd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "08:00",
        end: "17:00",
        firstHour: 3.00,
        subsequentHalfHour: 1.50,
      },
      {
        start: "17:00",
        end: "08:00",
        perEntry: 5.00,
      },
    ],
    saturday: [
      {
        start: "08:00",
        end: "18:00",
        firstHour: 3.50,
        subsequentHalfHour: 1.75,
      },
      {
        start: "18:00",
        end: "08:00",
        perEntry: 5.50,
      },
    ],
    sundayAndPh: [
      {
        start: "08:00",
        end: "18:00",
        firstHour: 3.50,
        subsequentHalfHour: 1.75,
      },
      {
        start: "18:00",
        end: "08:00",
        perEntry: 5.50,
      },
    ],
    remarks: "$5.00 per entry after 5:00 PM (Mon–Fri). Free parking perks with minimum spend on ION+ Rewards.",
  },
  {
    id: "NGEE_ANN_CITY",
    keywords: ["NGEE ANN CITY", "TAKASHIMAYA", "391 ORCHARD ROAD"],
    name: "Ngee Ann City (Takashimaya)",
    address: "391 Orchard Road, Singapore 238872",
    entranceLat: 1.30295,
    entranceLng: 103.83422,
    entranceLabel: "Enter via Orchard Rd / Ngee Ann City Ramp",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "08:00",
        end: "17:00",
        firstHour: 3.00,
        subsequentHalfHour: 1.50,
      },
      {
        start: "17:00",
        end: "08:00",
        perEntry: 4.50,
      },
    ],
    saturday: [
      {
        start: "08:00",
        end: "17:00",
        firstHour: 3.50,
        subsequentHalfHour: 1.75,
      },
      {
        start: "17:00",
        end: "08:00",
        perEntry: 5.00,
      },
    ],
    sundayAndPh: [
      {
        start: "08:00",
        end: "17:00",
        firstHour: 3.50,
        subsequentHalfHour: 1.75,
      },
      {
        start: "17:00",
        end: "08:00",
        perEntry: 5.00,
      },
    ],
    remarks: "$4.50 per entry after 5:00 PM (Mon–Fri). Spacious basement parking.",
  },
  {
    id: "SUNTEC_CITY",
    keywords: ["SUNTEC CITY", "SUNTEC", "3 TEMASEK BOULEVARD"],
    name: "Suntec City",
    address: "3 Temasek Boulevard, Singapore 038983",
    entranceLat: 1.29571,
    entranceLng: 103.85855,
    entranceLabel: "Enter via Temasek Blvd / Raffles Blvd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "17:00",
        firstHour: 2.60,
        subsequentHalfHour: 1.30,
      },
      {
        start: "17:00",
        end: "07:00",
        perEntry: 3.60,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "07:00",
        firstFourHours: 3.60,
        subsequentHalfHour: 1.30,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "07:00",
        firstFourHours: 3.60,
        subsequentHalfHour: 1.30,
      },
    ],
    remarks: "Weekdays: $3.60 per entry after 5:00 PM. Weekends: First 4 hours flat $3.60.",
  },
  {
    id: "MARINA_SQUARE",
    keywords: ["MARINA SQUARE", "6 RAFFLES BOULEVARD"],
    name: "Marina Square",
    address: "6 Raffles Boulevard, Singapore 039594",
    entranceLat: 1.29104,
    entranceLng: 103.85762,
    entranceLabel: "Enter via Raffles Blvd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "17:00",
        firstTwoHours: 3.00,
        subsequentHalfHour: 1.20,
      },
      {
        start: "17:00",
        end: "07:00",
        perEntry: 3.20,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "07:00",
        firstTwoHours: 3.20,
        subsequentHalfHour: 1.20,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "07:00",
        firstTwoHours: 3.20,
        subsequentHalfHour: 1.20,
      },
    ],
    remarks: "$3.20 per entry after 5:00 PM (Mon–Fri).",
  },
  {
    id: "BUGIS_JUNCTION",
    keywords: ["BUGIS JUNCTION", "200 VICTORIA STREET"],
    name: "Bugis Junction",
    address: "200 Victoria Street, Singapore 188021",
    entranceLat: 1.29955,
    entranceLng: 103.85585,
    entranceLabel: "Enter via Middle Rd / North Bridge Rd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "08:00",
        end: "17:00",
        firstHour: 2.20,
        subsequentHalfHour: 1.10,
      },
      {
        start: "17:00",
        end: "08:00",
        perEntry: 3.50,
      },
    ],
    saturday: [
      {
        start: "08:00",
        end: "17:00",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.30,
      },
      {
        start: "17:00",
        end: "08:00",
        perEntry: 3.50,
      },
    ],
    sundayAndPh: [
      {
        start: "08:00",
        end: "17:00",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.30,
      },
      {
        start: "17:00",
        end: "08:00",
        perEntry: 3.50,
      },
    ],
    remarks: "$3.50 per entry after 5:00 PM daily.",
  },
  {
    id: "BUGIS_PLUS",
    keywords: ["BUGIS+", "BUGIS PLUS", "201 VICTORIA STREET"],
    name: "Bugis+",
    address: "201 Victoria Street, Singapore 188067",
    entranceLat: 1.30076,
    entranceLng: 103.85485,
    entranceLabel: "Enter via Queen St",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "08:00",
        end: "17:00",
        firstHour: 2.20,
        subsequentHalfHour: 1.10,
      },
      {
        start: "17:00",
        end: "08:00",
        perEntry: 3.50,
      },
    ],
    saturday: [
      {
        start: "08:00",
        end: "17:00",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.30,
      },
      {
        start: "17:00",
        end: "08:00",
        perEntry: 3.50,
      },
    ],
    sundayAndPh: [
      {
        start: "08:00",
        end: "17:00",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.30,
      },
      {
        start: "17:00",
        end: "08:00",
        perEntry: 3.50,
      },
    ],
    remarks: "$3.50 per entry after 5:00 PM daily.",
  },
  {
    id: "PLAZA_SINGAPURA",
    keywords: ["PLAZA SINGAPURA", "68 ORCHARD ROAD"],
    name: "Plaza Singapura",
    address: "68 Orchard Road, Singapore 238839",
    entranceLat: 1.30042,
    entranceLng: 103.84535,
    entranceLabel: "Enter via Handy Rd / Orchard Rd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "00:00",
        end: "17:59",
        firstHour: 2.20,
        subsequentHalfHour: 1.00,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 3.50,
      },
    ],
    saturday: [
      {
        start: "00:00",
        end: "17:59",
        firstTwoHours: 3.20,
        subsequentHalfHour: 1.00,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 3.50,
      },
    ],
    sundayAndPh: [
      {
        start: "00:00",
        end: "17:59",
        firstTwoHours: 3.20,
        subsequentHalfHour: 1.00,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 3.50,
      },
    ],
    remarks: "$3.50 per entry after 6:00 PM daily. Direct connection to Dhoby Ghaut MRT.",
  },
  {
    id: "JEWEL_CHANGI",
    keywords: ["JEWEL", "JEWEL CHANGI", "78 AIRPORT BOULEVARD"],
    name: "Jewel Changi Airport",
    address: "78 Airport Boulevard, Singapore 819666",
    entranceLat: 1.3612,
    entranceLng: 103.98975,
    entranceLabel: "Enter via Airport Blvd (T1 / Jewel B2–B5)",
    region: "East",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "00:00",
        end: "23:59",
        firstHour: 2.40,
        subsequentHalfHour: 1.20,
      },
    ],
    saturday: [
      {
        start: "00:00",
        end: "23:59",
        firstHour: 2.40,
        subsequentHalfHour: 1.20,
      },
    ],
    sundayAndPh: [
      {
        start: "00:00",
        end: "23:59",
        firstHour: 2.40,
        subsequentHalfHour: 1.20,
      },
    ],
    remarks: "General parking (B3-B5): $0.04/min ($2.40/hr).",
  },
  {
    id: "WESTGATE",
    keywords: ["WESTGATE", "3 GATEWAY DRIVE"],
    name: "Westgate",
    address: "3 Gateway Drive, Singapore 608532",
    entranceLat: 1.33428,
    entranceLng: 103.74287,
    entranceLabel: "Enter via Gateway Dr",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "00:00",
        end: "17:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 3.00,
      },
    ],
    saturday: [
      {
        start: "00:00",
        end: "17:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 3.00,
      },
    ],
    sundayAndPh: [
      {
        start: "00:00",
        end: "17:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 3.00,
      },
    ],
    remarks: "$3.00 per entry after 6:00 PM daily.",
  },
  {
    id: "JEM",
    keywords: ["JEM", "50 JURONG GATEWAY ROAD"],
    name: "Jem",
    address: "50 Jurong Gateway Road, Singapore 608549",
    entranceLat: 1.33305,
    entranceLng: 103.74343,
    entranceLabel: "Enter via Jurong Gateway Rd",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "06:00",
        end: "17:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    saturday: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    sundayAndPh: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    remarks: "$3.00 per entry after 6:00 PM daily.",
  },
  {
    id: "JURONG_POINT",
    keywords: ["JURONG POINT", "1 JURONG WEST CENTRAL 2"],
    name: "Jurong Point",
    address: "1 Jurong West Central 2, Singapore 648886",
    entranceLat: 1.33945,
    entranceLng: 103.70669,
    entranceLabel: "Enter via Jurong West Central 2 / Boon Lay Way",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 2.50,
        subsequentHalfHour: 1.20,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 3.00,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 1.20,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 3.50,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 1.20,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 3.50,
      },
    ],
    remarks: "Free parking 12pm–2pm Mon–Thu (excluding PH). $3.00 per entry after 5pm weekdays.",
  },
  {
    id: "NEX",
    keywords: ["NEX", "23 SERANGOON CENTRAL"],
    name: "NEX Mall",
    address: "23 Serangoon Central, Singapore 556083",
    entranceLat: 1.35105,
    entranceLng: 103.8726,
    entranceLabel: "Enter via Serangoon Central",
    region: "North-East",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "16:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 3.00,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 3.00,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 3.00,
      },
    ],
    remarks: "$3.00 per entry after 5:00 PM daily.",
  },
  {
    id: "TAMPINES_MALL",
    keywords: ["TAMPINES MALL", "4 TAMPINES CENTRAL 5"],
    name: "Tampines Mall",
    address: "4 Tampines Central 5, Singapore 529510",
    entranceLat: 1.35262,
    entranceLng: 103.94425,
    entranceLabel: "Enter via Tampines Central 5",
    region: "East",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "06:00",
        end: "17:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    saturday: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    sundayAndPh: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    remarks: "$3.00 per entry after 6:00 PM daily.",
  },
  {
    id: "WATERWAY_POINT",
    keywords: ["WATERWAY POINT", "83 PUNGGOL CENTRAL"],
    name: "Waterway Point",
    address: "83 Punggol Central, Singapore 828761",
    entranceLat: 1.40685,
    entranceLng: 103.90225,
    entranceLabel: "Enter via Punggol Central",
    region: "North-East",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "16:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 2.80,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 2.80,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 2.80,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 2.80,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 2.80,
      },
    ],
    remarks: "$2.80 per entry after 5:00 PM daily.",
  },
  {
    id: "NORTHPOINT_CITY",
    keywords: ["NORTHPOINT CITY", "NORTHPOINT", "930 YISHUN AVE 2"],
    name: "Northpoint City",
    address: "930 Yishun Avenue 2, Singapore 769098",
    entranceLat: 1.42815,
    entranceLng: 103.83645,
    entranceLabel: "Enter via Yishun Central / Northpoint Dr",
    region: "North",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "16:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 2.80,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 2.80,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 2.80,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 2.80,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 2.80,
      },
    ],
    remarks: "$2.80 per entry after 5:00 PM daily.",
  },
  {
    id: "CAUSEWAY_POINT",
    keywords: ["CAUSEWAY POINT", "1 WOODLANDS SQUARE"],
    name: "Causeway Point",
    address: "1 Woodlands Square, Singapore 738099",
    entranceLat: 1.43662,
    entranceLng: 103.78605,
    entranceLabel: "Enter via Woodlands Sq",
    region: "North",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "16:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 2.80,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 2.80,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 2.80,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 2.80,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 2.80,
      },
    ],
    remarks: "$2.80 per entry after 5:00 PM daily.",
  },
  {
    id: "JUNCTION_8",
    keywords: ["JUNCTION 8", "9 BISHAN PLACE"],
    name: "Junction 8",
    address: "9 Bishan Place, Singapore 579837",
    entranceLat: 1.35052,
    entranceLng: 103.84825,
    entranceLabel: "Enter via Bishan Pl",
    region: "North",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "06:00",
        end: "17:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    saturday: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    sundayAndPh: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 3.00,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    remarks: "$3.00 per entry after 6:00 PM daily.",
  },
  {
    id: "PAYA_LEBAR_QUARTER",
    keywords: ["PAYA LEBAR QUARTER", "PLQ MALL", "10 PAYA LEBAR ROAD"],
    name: "PLQ Mall",
    address: "10 Paya Lebar Road, Singapore 409057",
    entranceLat: 1.31772,
    entranceLng: 103.89232,
    entranceLabel: "Enter via Sims Ave / Paya Lebar Rd",
    region: "East",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "06:00",
        end: "17:59",
        firstHour: 1.50,
        subsequentHalfHour: 0.75,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    saturday: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 1.80,
        subsequentHalfHour: 0.90,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    sundayAndPh: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 1.80,
        subsequentHalfHour: 0.90,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.00,
      },
    ],
    remarks: "$3.00 per entry after 6:00 PM daily.",
  },
  {
    id: "MARINA_BAY_SANDS",
    keywords: ["MARINA BAY SANDS", "MBS", "10 BAYFRONT AVENUE"],
    name: "Marina Bay Sands",
    address: "10 Bayfront Avenue, Singapore 018956",
    entranceLat: 1.28399,
    entranceLng: 103.85945,
    entranceLabel: "Enter via Bayfront Ave (North / South Carpark)",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "18:59",
        firstHour: 4.00,
        subsequentHalfHour: 2.00,
        maxCap: 35.00,
      },
      {
        start: "19:00",
        end: "06:59",
        perEntry: 9.00,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "18:59",
        firstHour: 5.00,
        subsequentHalfHour: 2.50,
        maxCap: 40.00,
      },
      {
        start: "19:00",
        end: "06:59",
        perEntry: 10.00,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "18:59",
        firstHour: 5.00,
        subsequentHalfHour: 2.50,
        maxCap: 40.00,
      },
      {
        start: "19:00",
        end: "06:59",
        perEntry: 10.00,
      },
    ],
    remarks: "Sands Rewards Lifestyle members can redeem parking privileges.",
  },
  {
    id: "GREAT_WORLD",
    keywords: ["GREAT WORLD", "GREAT WORLD CITY", "1 KIM SENG PROMENADE"],
    name: "Great World",
    address: "1 Kim Seng Promenade, Singapore 237994",
    entranceLat: 1.29315,
    entranceLng: 103.83193,
    entranceLabel: "Enter via Kim Seng Promenade / Zion Rd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "06:00",
        end: "16:59",
        firstHour: 2.00,
        subsequentHalfHour: 1.00,
      },
      {
        start: "17:00",
        end: "05:59",
        perEntry: 3.50,
      },
    ],
    saturday: [
      {
        start: "06:00",
        end: "16:59",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.00,
      },
      {
        start: "17:00",
        end: "05:59",
        perEntry: 3.50,
      },
    ],
    sundayAndPh: [
      {
        start: "06:00",
        end: "16:59",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.00,
      },
      {
        start: "17:00",
        end: "05:59",
        perEntry: 3.50,
      },
    ],
    remarks: "$3.50 per entry after 5:00 PM daily.",
  },
  {
    id: "PARAGON",
    keywords: ["PARAGON", "290 ORCHARD ROAD"],
    name: "Paragon Shopping Centre",
    address: "290 Orchard Road, Singapore 238859",
    entranceLat: 1.30372,
    entranceLng: 103.83524,
    entranceLabel: "Enter via Bideford Rd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "03:00",
        end: "16:59",
        firstHour: 3.20,
        subsequentHalfHour: 1.60,
      },
      {
        start: "17:00",
        end: "02:59",
        perEntry: 4.50,
      },
    ],
    saturday: [
      {
        start: "03:00",
        end: "16:59",
        firstTwoHours: 4.50,
        subsequentHalfHour: 1.80,
      },
      {
        start: "17:00",
        end: "02:59",
        perEntry: 4.50,
      },
    ],
    sundayAndPh: [
      {
        start: "03:00",
        end: "16:59",
        firstTwoHours: 4.50,
        subsequentHalfHour: 1.80,
      },
      {
        start: "17:00",
        end: "02:59",
        perEntry: 4.50,
      },
    ],
    remarks: "$4.50 per entry after 5:00 PM daily.",
  },
  {
    id: "SOMERSET_313",
    keywords: ["313@SOMERSET", "313 SOMERSET", "313 ORCHARD ROAD"],
    name: "313@Somerset",
    address: "313 Orchard Road, Singapore 238895",
    entranceLat: 1.30139,
    entranceLng: 103.83768,
    entranceLabel: "Enter via Somerset Rd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "06:00",
        end: "17:59",
        firstHour: 2.50,
        subsequentHalfHour: 1.25,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 4.00,
      },
    ],
    saturday: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 4.00,
        subsequentHalfHour: 1.50,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 4.00,
      },
    ],
    sundayAndPh: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 4.00,
        subsequentHalfHour: 1.50,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 4.00,
      },
    ],
    remarks: "$4.00 per entry after 6:00 PM daily.",
  },
  {
    id: "RAFFLES_CITY",
    keywords: ["RAFFLES CITY", "252 NORTH BRIDGE ROAD", "252 NORTH BRIDGE"],
    name: "Raffles City",
    address: "252 North Bridge Road, Singapore 179103",
    entranceLat: 1.29389,
    entranceLng: 103.85312,
    entranceLabel: "Enter via Bras Basah Rd / North Bridge Rd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "08:00",
        end: "17:59",
        firstHour: 2.60,
        subsequentHalfHour: 1.30,
      },
      {
        start: "18:00",
        end: "07:59",
        perEntry: 3.25,
      },
    ],
    saturday: [
      {
        start: "08:00",
        end: "07:59",
        firstTwoHours: 2.60,
        subsequentHalfHour: 1.30,
      },
    ],
    sundayAndPh: [
      {
        start: "08:00",
        end: "07:59",
        firstTwoHours: 2.60,
        subsequentHalfHour: 1.30,
      },
    ],
    remarks: "Weekdays: $3.25 per entry after 6:00 PM. Weekends: $2.60 for first 2 hours.",
  },
  {
    id: "IMM_BUILDING",
    keywords: ["IMM", "IMM BUILDING", "2 JURONG EAST STREET 21"],
    name: "IMM Building",
    address: "2 Jurong East Street 21, Singapore 609601",
    entranceLat: 1.33492,
    entranceLng: 103.74688,
    entranceLabel: "Enter via Jurong East St 21",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "00:00",
        end: "23:59",
        firstHour: 0.00,
        subsequentHalfHour: 0.80,
      },
    ],
    saturday: [
      {
        start: "00:00",
        end: "23:59",
        firstHour: 1.20,
        subsequentHalfHour: 0.80,
      },
    ],
    sundayAndPh: [
      {
        start: "00:00",
        end: "23:59",
        firstHour: 1.20,
        subsequentHalfHour: 0.80,
      },
    ],
    remarks: "Weekdays: 1st hour free parking (excluding PH). 10-min grace period.",
  },
  {
    id: "THE_STAR_VISTA",
    keywords: ["THE STAR VISTA", "STAR VISTA", "1 VISTA EXCHANGE GREEN"],
    name: "The Star Vista",
    address: "1 Vista Exchange Green, Singapore 138617",
    entranceLat: 1.30697,
    entranceLng: 103.78842,
    entranceLabel: "Enter via Vista Exchange Green",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "06:00",
        end: "23:59",
        firstHour: 1.90,
        subsequentHalfHour: 0.95,
      },
      {
        start: "00:00",
        end: "05:59",
        perEntry: 2.00,
      },
    ],
    saturday: [
      {
        start: "06:00",
        end: "23:59",
        firstHour: 1.90,
        subsequentHalfHour: 0.95,
        maxCap: 10.00,
      },
      {
        start: "00:00",
        end: "05:59",
        perEntry: 2.00,
      },
    ],
    sundayAndPh: [
      {
        start: "06:00",
        end: "23:59",
        firstHour: 2.30,
        subsequentHalfHour: 1.15,
        maxCap: 10.00,
      },
      {
        start: "00:00",
        end: "05:59",
        perEntry: 2.00,
      },
    ],
    remarks: "Saturdays & Sundays capped at $10.00 between 6:00 AM and 11:59 PM.",
  },
  {
    id: "MILLENIA_WALK",
    keywords: ["MILLENIA WALK", "9 RAFFLES BOULEVARD"],
    name: "Millenia Walk",
    address: "9 Raffles Boulevard, Singapore 039596",
    entranceLat: 1.29205,
    entranceLng: 103.8599,
    entranceLabel: "Enter via Temasek Blvd / Raffles Blvd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "17:59",
        firstHour: 3.90,
        subsequentHalfHour: 1.95,
      },
      {
        start: "18:00",
        end: "06:59",
        perEntry: 3.00,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "06:59",
        firstTwoHours: 2.80,
        subsequentHalfHour: 0.70,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "06:59",
        firstTwoHours: 2.80,
        subsequentHalfHour: 0.70,
      },
    ],
    remarks: "$3.00 per entry after 6:00 PM weekdays. Weekends: $2.80 for first 2 hours.",
  },
  {
    id: "WISMA_ATRIA",
    keywords: ["WISMA ATRIA", "435 ORCHARD ROAD"],
    name: "Wisma Atria",
    address: "435 Orchard Road, Singapore 238877",
    entranceLat: 1.3037,
    entranceLng: 103.83319,
    entranceLabel: "Enter via Orchard Rd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "00:00",
        end: "16:59",
        firstHour: 2.60,
        subsequentHalfHour: 1.70,
      },
      {
        start: "17:00",
        end: "23:59",
        perEntry: 5.00,
      },
    ],
    saturday: [
      {
        start: "00:00",
        end: "16:59",
        firstHour: 2.70,
        subsequentHalfHour: 1.70,
      },
      {
        start: "17:00",
        end: "23:59",
        perEntry: 5.00,
      },
    ],
    sundayAndPh: [
      {
        start: "00:00",
        end: "16:59",
        firstHour: 2.70,
        subsequentHalfHour: 1.70,
      },
      {
        start: "17:00",
        end: "23:59",
        perEntry: 5.00,
      },
    ],
    remarks: "$5.00 per entry after 5:00 PM daily. Direct underground Orchard MRT link.",
  },
  {
    id: "FUNAN_MALL",
    keywords: ["FUNAN", "FUNAN MALL", "107 NORTH BRIDGE ROAD"],
    name: "Funan Mall",
    address: "107 North Bridge Road, Singapore 179105",
    entranceLat: 1.29134,
    entranceLng: 103.85015,
    entranceLabel: "Enter via Hill St / Coleman St",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "00:00",
        end: "17:59",
        firstHour: 2.40,
        subsequentHalfHour: 1.30,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 3.30,
      },
    ],
    saturday: [
      {
        start: "00:00",
        end: "17:59",
        firstTwoHours: 2.60,
        subsequentHalfHour: 1.30,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 3.30,
      },
    ],
    sundayAndPh: [
      {
        start: "00:00",
        end: "17:59",
        firstTwoHours: 2.60,
        subsequentHalfHour: 1.30,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 3.30,
      },
    ],
    remarks: "$3.30 per entry after 6:00 PM daily. Indoor bicycle track & drive-through click & collect.",
  },
  {
    id: "HARBOURFRONT_CENTRE",
    keywords: ["HARBOURFRONT CENTRE", "1 MARITIME SQUARE"],
    name: "HarbourFront Centre",
    address: "1 Maritime Square, Singapore 099253",
    entranceLat: 1.2638,
    entranceLng: 103.82022,
    entranceLabel: "Enter via Maritime Sq / Telok Blangah Rd",
    region: "South",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "17:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "06:59",
        perEntry: 3.20,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "17:59",
        firstHour: 1.80,
        subsequentHalfHour: 0.90,
      },
      {
        start: "18:00",
        end: "06:59",
        perEntry: 3.50,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "17:59",
        firstHour: 1.80,
        subsequentHalfHour: 0.90,
      },
      {
        start: "18:00",
        end: "06:59",
        perEntry: 3.50,
      },
    ],
    remarks: "$3.20 per entry after 6:00 PM weekdays ($3.50 weekends). Adjacent to VivoCity.",
  },
  {
    id: "ORCHARD_CENTRAL",
    keywords: ["ORCHARD CENTRAL", "181 ORCHARD ROAD"],
    name: "Orchard Central",
    address: "181 Orchard Road, Singapore 238896",
    entranceLat: 1.30072,
    entranceLng: 103.83969,
    entranceLabel: "Enter via Killiney Rd / Orchard Rd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "00:00",
        end: "17:59",
        firstHour: 2.80,
        subsequentHalfHour: 1.40,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 4.20,
      },
    ],
    saturday: [
      {
        start: "00:00",
        end: "17:59",
        firstHour: 3.00,
        subsequentHalfHour: 1.50,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 4.50,
      },
    ],
    sundayAndPh: [
      {
        start: "00:00",
        end: "17:59",
        firstHour: 3.00,
        subsequentHalfHour: 1.50,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 4.50,
      },
    ],
    remarks: "ShopFarEast rewards parking redemptions available. Connects to 313@Somerset.",
  },
  {
    id: "FAR_EAST_PLAZA",
    keywords: ["FAR EAST PLAZA", "14 SCOTTS ROAD"],
    name: "Far East Plaza",
    address: "14 Scotts Road, Singapore 228213",
    entranceLat: 1.30731,
    entranceLng: 103.83394,
    entranceLabel: "Enter via Scotts Rd / Mount Elizabeth",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "08:00",
        end: "16:59",
        firstHour: 2.20,
        subsequentHalfHour: 1.10,
      },
      {
        start: "17:00",
        end: "07:59",
        perEntry: 3.80,
      },
    ],
    saturday: [
      {
        start: "08:00",
        end: "16:59",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.20,
      },
      {
        start: "17:00",
        end: "07:59",
        perEntry: 4.00,
      },
    ],
    sundayAndPh: [
      {
        start: "08:00",
        end: "16:59",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.20,
      },
      {
        start: "17:00",
        end: "07:59",
        perEntry: 4.00,
      },
    ],
    remarks: "Popular central alternative along Scotts Road. $3.80 per entry after 5:00 PM.",
  },
  {
    id: "THE_CENTREPOINT",
    keywords: ["THE CENTREPOINT", "CENTREPOINT", "176 ORCHARD ROAD"],
    name: "The Centrepoint",
    address: "176 Orchard Road, Singapore 238843",
    entranceLat: 1.30198,
    entranceLng: 103.83976,
    entranceLabel: "Enter via Cuppage Rd",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "16:59",
        firstHour: 2.50,
        subsequentHalfHour: 1.25,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 4.00,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.30,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 4.00,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.30,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 4.00,
      },
    ],
    remarks: "$4.00 per entry after 5:00 PM daily. FRx rewards accepted.",
  },
  {
    id: "BUKIT_PANJANG_PLAZA",
    keywords: ["BUKIT PANJANG PLAZA", "1 JELEBU ROAD"],
    name: "Bukit Panjang Plaza",
    address: "1 Jelebu Road, Singapore 677743",
    entranceLat: 1.37992,
    entranceLng: 103.76432,
    entranceLabel: "Enter via Jelebu Rd",
    region: "West",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "00:00",
        end: "17:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 2.80,
      },
    ],
    saturday: [
      {
        start: "00:00",
        end: "17:59",
        firstTwoHours: 2.80,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 2.80,
      },
    ],
    sundayAndPh: [
      {
        start: "00:00",
        end: "17:59",
        firstTwoHours: 2.80,
        subsequentHalfHour: 0.80,
      },
      {
        start: "18:00",
        end: "23:59",
        perEntry: 2.80,
      },
    ],
    remarks: "$2.80 per entry after 6:00 PM daily.",
  },
  {
    id: "THE_ESPLANADE",
    keywords: ["ESPLANADE", "THE ESPLANADE", "1 ESPLANADE DRIVE"],
    name: "The Esplanade Mall",
    address: "1 Esplanade Drive, Singapore 038981",
    entranceLat: 1.28951,
    entranceLng: 103.85567,
    entranceLabel: "Enter via Esplanade Dr",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "06:00",
        end: "17:59",
        firstHour: 2.30,
        subsequentHalfHour: 1.15,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.50,
      },
    ],
    saturday: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.20,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.50,
      },
    ],
    sundayAndPh: [
      {
        start: "06:00",
        end: "17:59",
        firstTwoHours: 3.50,
        subsequentHalfHour: 1.20,
      },
      {
        start: "18:00",
        end: "05:59",
        perEntry: 3.50,
      },
    ],
    remarks: "$3.50 per entry after 6:00 PM daily. Over 700 basement parking spaces.",
  },
  {
    id: "CLARKE_QUAY",
    keywords: ["CLARKE QUAY", "CQ @ CLARKE QUAY", "3 RIVER VALLEY ROAD"],
    name: "CQ @ Clarke Quay",
    address: "3 River Valley Road, Singapore 179024",
    entranceLat: 1.2906,
    entranceLng: 103.84655,
    entranceLabel: "Enter via River Valley Rd / Tan Tye Pl",
    region: "Central",
    gracePeriodMins: 10,
    weekday: [
      {
        start: "07:00",
        end: "16:59",
        firstHour: 1.60,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 4.00,
      },
    ],
    saturday: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 3.20,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 4.50,
      },
    ],
    sundayAndPh: [
      {
        start: "07:00",
        end: "16:59",
        firstTwoHours: 3.20,
        subsequentHalfHour: 0.80,
      },
      {
        start: "17:00",
        end: "06:59",
        perEntry: 4.50,
      },
    ],
    remarks: "$4.00 per entry after 5:00 PM weekdays ($4.50 weekends).",
  },
]

export const mallRatesData: MallRateConfig[] = [
  ...coreMallRatesData,
  ...eastMallsData,
  ...northEastMallsData,
  ...northMallsData,
  ...westMallsData,
  ...centralOrchardMallsData,
  ...centralSouthMallsData,
  ...publicHospitalsData,
  ...privateHospitalsData,
  ...polyclinicsData,
]
