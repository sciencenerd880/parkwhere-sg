"use client"

import { useState, useEffect, useRef } from "react"
import { useParkingStore } from "@/store/useParkingStore"
import { filterCarparks } from "@/lib/carpark-utils"
import MapView from "@/components/map/MapView"
import MapTip from "@/components/map/MapTip"
import SearchBar from "@/components/search/SearchBar"
import ParkingTimeControls from "@/components/search/ParkingTimeControls"
import LocationBanner from "@/components/search/LocationBanner"
import CarparkList from "@/components/carpark/CarparkList"
import CarparkDetail from "@/components/carpark/CarparkDetail"
import FavouriteList from "@/components/carpark/FavouriteList"
import AuthButton from "@/components/auth/AuthButton"
import OnboardingModal from "@/components/onboarding/OnboardingModal"
import ParkedCarBanner from "@/components/parked/ParkedCarBanner"
import ParkedCarCaptureModal from "@/components/parked/ParkedCarCaptureModal"
import ParkedCarPassModal from "@/components/parked/ParkedCarPassModal"
import { useAuthStore } from "@/store/useAuthStore"
import { CompassBeaconIcon, ParkWhereAppIcon } from "@/components/icons"
import { cn } from "@/lib/utils"
import { ChevronUp } from "lucide-react"

const POPULAR_DESTINATIONS = [
  { name: "Orchard Road", address: "ION Orchard, 2 Orchard Turn", lat: 1.304, lng: 103.8318 },
  { name: "Marina Bay Sands", address: "10 Bayfront Ave", lat: 1.2838, lng: 103.8591 },
  { name: "Jewel Changi", address: "78 Airport Blvd", lat: 1.3602, lng: 103.9897 },
  { name: "Bugis Junction", address: "200 Victoria St", lat: 1.2998, lng: 103.8554 },
]

function Logo() {
  const clearDestination = useParkingStore((s) => s.clearDestination)
  const setSearchQuery = useParkingStore((s) => s.setSearchQuery)

  const handleClick = () => {
    clearDestination()
    setSearchQuery("")
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Go home"
      className="flex items-center gap-2 active:scale-95 transition-all"
    >
      <ParkWhereAppIcon className="h-6 w-6 shrink-0 shadow-sm" />
      <span className="text-[16px] font-black tracking-widest text-neutral-900 uppercase flex items-center gap-1.5">
        PARKWHERE
        <span className="text-[9px] font-bold text-white bg-neutral-900 px-1.5 py-0.5 rounded tracking-wider">
          SG
        </span>
      </span>
    </button>
  )
}

function SidebarEmptyState() {
  const { user, isAuthLoading, signInWithGoogle } = useAuthStore()
  const { setDestination, setSearchQuery } = useParkingStore()

  const handleQuickSelect = (item: (typeof POPULAR_DESTINATIONS)[number]) => {
    setSearchQuery(item.name)
    setDestination(item)
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-8 py-6">
      <CompassBeaconIcon className="h-12 w-12 mb-4 text-neutral-400" />
      <p className="text-[15px] font-semibold text-neutral-900 mb-1">
        Where are you heading?
      </p>
      <p className="text-xs font-normal text-neutral-500 max-w-[260px] leading-relaxed mb-5">
        Search any destination or postal code for live lot counts and pricing.
      </p>

      <div className="w-full max-w-[280px]">
        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">
          Popular Destinations
        </p>
        <div className="flex flex-wrap gap-1.5 justify-center">
          {POPULAR_DESTINATIONS.map((dest) => (
            <button
              key={dest.name}
              type="button"
              onClick={() => handleQuickSelect(dest)}
              className="text-[11px] font-medium px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200/80 text-neutral-700 active:scale-95 transition-all"
            >
              {dest.name}
            </button>
          ))}
        </div>
      </div>

      {!isAuthLoading && !user && (
        <button
          type="button"
          onClick={() => signInWithGoogle()}
          className="mt-6 text-[12px] font-medium text-[#007AFF] hover:text-[#0056C6] active:scale-95 transition-all"
        >
          Sign in to sync saved places
        </button>
      )}
    </div>
  )
}

function PanelHeader({ count }: { count: number }) {
  const clearDestination = useParkingStore((s) => s.clearDestination)
  const sortBy = useParkingStore((s) => s.sortBy)
  const setSortBy = useParkingStore((s) => s.setSortBy)
  const hideFull = useParkingStore((s) => s.hideFull)
  const setHideFull = useParkingStore((s) => s.setHideFull)
  const evOnly = useParkingStore((s) => s.evOnly)
  const setEvOnly = useParkingStore((s) => s.setEvOnly)

  const sortOptions: Array<{ label: string; value: "nearest" | "cheapest" | "most_lots" }> = [
    { label: "Nearest", value: "nearest" },
    { label: "Cheapest", value: "cheapest" },
    { label: "Most Lots", value: "most_lots" },
  ]

  return (
    <div className="shrink-0 border-b border-neutral-100">
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
          Nearby Carparks ({count})
        </p>
        <button
          type="button"
          onClick={clearDestination}
          className="text-[11px] font-semibold text-neutral-500 hover:text-neutral-900 active:scale-95 transition-all"
        >
          Clear
        </button>
      </div>
      <div className="flex items-center gap-1.5 px-4 pb-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {sortOptions.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setSortBy(opt.value)}
            className={cn(
              "shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all active:scale-95 border",
              sortBy === opt.value
                ? "bg-neutral-900 text-white border-neutral-900"
                : "bg-neutral-100/80 text-neutral-600 border-transparent hover:bg-neutral-200/70",
            )}
          >
            {opt.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setEvOnly(!evOnly)}
          className={cn(
            "shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all active:scale-95 border",
            evOnly
              ? "bg-teal-600 text-white border-teal-600"
              : "bg-white text-teal-700 border-teal-200/80 hover:bg-teal-50",
          )}
        >
          ⚡ EV
        </button>
        <button
          type="button"
          onClick={() => setHideFull(!hideFull)}
          className={cn(
            "shrink-0 ml-auto px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all active:scale-95 border",
            hideFull
              ? "bg-[#007AFF] text-white border-[#007AFF]"
              : "bg-white text-neutral-600 border-neutral-200/80 hover:bg-neutral-100",
          )}
        >
          Hide Full
        </button>
      </div>
    </div>
  )
}

export default function Home() {
  const { destination, error, selectedCarpark, carparks, favorites, sortBy, hideFull, evOnly } =
    useParkingStore()
  const [drawerExpanded, setDrawerExpanded] = useState(false)
  const prevSelectedRef = useRef(selectedCarpark)

  useEffect(() => {
    if (selectedCarpark && !prevSelectedRef.current) {
      setDrawerExpanded(false)
    }
    prevSelectedRef.current = selectedCarpark
  }, [selectedCarpark])

  const visibleCount = filterCarparks(carparks, { sortBy, hideFull, evOnly }).length
  const isPeek = !!selectedCarpark && !drawerExpanded

  return (
    <div className="h-dvh w-full flex flex-col bg-white overflow-hidden">
      <OnboardingModal />
      <ParkedCarCaptureModal />
      <ParkedCarPassModal />
      <header className="h-14 shrink-0 bg-white border-b border-neutral-100 flex items-center justify-between px-4 md:px-5 z-30">
        <Logo />
        <div className="flex items-center gap-2 md:gap-3 min-w-0">
          <ParkedCarBanner />
          <AuthButton />
        </div>
      </header>

      <div className="flex-1 flex min-h-0">
        <div className="flex-1 relative min-w-0">
          <div className="absolute inset-0">
            <MapView drawerExpanded={drawerExpanded} />
          </div>

          <div className="absolute top-0 left-0 right-0 z-30 bg-white/90 backdrop-blur-2xl md:bg-transparent border-b border-neutral-100 md:border-b-0 px-4 py-3 md:p-0 md:top-4 md:left-4 md:right-auto md:w-[400px]">
            <SearchBar />
            <ParkingTimeControls />
            <LocationBanner />
          </div>

          {error && (
            <div className="absolute top-20 left-4 right-4 md:right-auto md:w-[400px] z-20 bg-white text-neutral-700 text-xs px-4 py-3 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-neutral-200/80 text-center font-medium">
              {error}
            </div>
          )}

          {!destination && !error && (
            <div className="md:hidden absolute inset-0 z-10 flex items-center justify-center pointer-events-none px-4">
              <div className="w-full max-w-xs px-6 py-6 rounded-3xl bg-white/90 backdrop-blur-2xl border border-neutral-200/80 shadow-[0_12px_40px_rgba(0,0,0,0.08)] text-center">
                <CompassBeaconIcon className="h-12 w-12 mx-auto mb-3 text-neutral-400" />
                <p className="text-[15px] font-semibold text-neutral-900 mb-1">
                  Where are you heading?
                </p>
                <p className="text-xs font-normal text-neutral-500 max-w-xs mx-auto leading-relaxed">
                  Search any destination or postal code for live lot counts and pricing.
                </p>
              </div>
            </div>
          )}

          {!destination && favorites.length > 0 && (
            <div className="md:hidden absolute bottom-4 left-4 right-4 z-20">
              <div className="bg-white rounded-[28px] shadow-[0_12px_48px_rgba(0,0,0,0.14)] overflow-hidden border-[0.5px] border-black/5 max-h-[26vh] flex flex-col">
                <div className="flex items-center justify-center pt-3 pb-1 shrink-0">
                  <div className="w-10 h-1.5 rounded-full bg-neutral-300/80" />
                </div>
                <FavouriteList />
              </div>
            </div>
          )}

          {!destination && (
            <div className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
              <MapTip />
            </div>
          )}

          {destination && (
            <div className="md:hidden absolute bottom-4 left-4 right-4 z-20">
              <div
                data-testid="carpark-panel"
                className={cn(
                  "bg-white rounded-[28px] shadow-[0_12px_48px_rgba(0,0,0,0.14)] overflow-hidden border-[0.5px] border-black/5 flex flex-col transition-[max-height] duration-300 ease-out",
                  isPeek
                    ? "max-h-[38vh]"
                    : drawerExpanded
                      ? "max-h-[76vh]"
                      : "max-h-[30vh]",
                )}
              >
                {isPeek ? (
                  <div className="flex flex-col flex-1 overflow-hidden">
                    <div className="flex items-center justify-center pt-3 pb-1 shrink-0">
                      <div className="w-10 h-1.5 rounded-full bg-neutral-300/80" />
                    </div>
                    <div className="flex-1 overflow-y-auto scrollbar-hide px-2 pb-2">
                      <CarparkDetail />
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setDrawerExpanded((v) => !v)}
                      className="flex items-center justify-center pt-3 pb-1.5 shrink-0 active:scale-95 transition-all"
                    >
                      <div className="w-10 h-1.5 rounded-full bg-neutral-300/80" />
                    </button>
                    <PanelHeader count={visibleCount} />
                    <div className="flex-1 overflow-y-auto scrollbar-hide">
                      {drawerExpanded && selectedCarpark && (
                        <div className="sticky top-0 z-10 bg-white px-2 pb-2">
                          <CarparkDetail />
                        </div>
                      )}
                      <CarparkList
                        excludeCarparkNo={
                          drawerExpanded ? selectedCarpark?.carparkNo : undefined
                        }
                      />
                    </div>
                    {!drawerExpanded && visibleCount > 1 && (
                      <button
                        type="button"
                        onClick={() => setDrawerExpanded(true)}
                        className="py-2 text-[11px] font-medium text-neutral-500 hover:text-neutral-900 border-t border-neutral-100 bg-neutral-50/80 hover:bg-neutral-100 flex items-center justify-center gap-1 active:scale-[0.99] transition-all shrink-0"
                      >
                        <span>Swipe up or tap for all {visibleCount} carparks</span>
                        <ChevronUp className="h-3 w-3 text-neutral-400" />
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        <aside className="hidden md:flex w-[400px] shrink-0 border-l border-neutral-100 bg-white flex-col z-20">
          {!destination ? (
            <>
              <FavouriteList />
              {favorites.length === 0 && <SidebarEmptyState />}
            </>
          ) : (
            <div className="flex flex-col flex-1 min-h-0" data-testid="carpark-panel">
              <PanelHeader count={visibleCount} />
              {selectedCarpark && <CarparkDetail />}
              <div className="flex-1 overflow-y-auto scrollbar-hide">
                <CarparkList excludeCarparkNo={selectedCarpark?.carparkNo} />
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
