import { Navigation } from "lucide-react"
import { useParkingStore } from "@/store/useParkingStore"

const QUICK_DESTINATIONS = [
  { name: "Orchard Road", address: "ION Orchard, 2 Orchard Turn", lat: 1.304, lng: 103.8318 },
  { name: "i12 Katong", address: "112 East Coast Road, Singapore 428802", lat: 1.30544, lng: 103.90521 },
  { name: "Bedok Mall", address: "311 New Upper Changi Road, Singapore 467360", lat: 1.32436, lng: 103.9296 },
  { name: "Jewel Changi", address: "78 Airport Blvd", lat: 1.3602, lng: 103.9897 },
]

export default function MapTip() {
  const setSearchQuery = useParkingStore((s) => s.setSearchQuery)
  const setDestination = useParkingStore((s) => s.setDestination)

  const handleQuickSelect = (dest: (typeof QUICK_DESTINATIONS)[number]) => {
    setSearchQuery(dest.name)
    setDestination(dest)
  }

  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-xl border border-neutral-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
      <Navigation className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
      <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mr-1">
        Quick:
      </span>
      <div className="flex items-center gap-1.5">
        {QUICK_DESTINATIONS.map((dest) => (
          <button
            key={dest.name}
            type="button"
            onClick={() => handleQuickSelect(dest)}
            className="text-[11px] font-semibold text-neutral-700 hover:text-neutral-900 bg-neutral-100/80 hover:bg-neutral-200/80 px-2.5 py-0.5 rounded-full transition-all active:scale-95"
          >
            {dest.name}
          </button>
        ))}
      </div>
    </div>
  )
}
