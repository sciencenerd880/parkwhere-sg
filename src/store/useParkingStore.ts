import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type {
  Destination,
  CarparkWithDistance,
  CarparkSortBy,
  DayTypeOverride,
  MapViewState,
  UserLocation,
  LocationPermission,
  ParkedCarSession,
} from "@/types"
import { useAuthStore } from "@/store/useAuthStore"
import { addFavorite, removeFavorite } from "@/lib/favorites"
import { trackEvent } from "@/lib/analytics"
import { enrichCarparksWithRates } from "@/lib/carpark-utils"
import { getNowInSgt } from "@/lib/sgt-time"

// Per-carpark in-flight guard. While a favourite mutation for `carparkNo`
// is pending, a second `toggleFavorite` for the same carpark early-returns
// instead of racing the first call's DB write. Prevents the TOCTOU bug
// where two synchronous taps both read the same `wasFavorite` and both
// issue a (now-duplicate) insert that would unique-violate.
const inFlightFavorites = new Set<string>()

const safeStorage = {
  getItem: (name: string): string | null => {
    if (typeof window === "undefined") return null
    try {
      return window.localStorage.getItem(name)
    } catch {
      return null
    }
  },
  setItem: (name: string, value: string): void => {
    if (typeof window === "undefined") return
    try {
      window.localStorage.setItem(name, value)
    } catch {}
  },
  removeItem: (name: string): void => {
    if (typeof window === "undefined") return
    try {
      window.localStorage.removeItem(name)
    } catch {}
  },
}

interface ParkingStore {
  destination: Destination | null
  selectedCarpark: CarparkWithDistance | null
  carparks: CarparkWithDistance[]
  isLoading: boolean
  isSearching: boolean
  isRefreshing: boolean
  error: string | null
  mapView: MapViewState
  userLocation: UserLocation | null
  locationPermission: LocationPermission
  favorites: string[]
  searchQuery: string
  arrivalTime: string | null
  dayTypeOverride: DayTypeOverride
  parkingDurationMinutes: number
  sortBy: CarparkSortBy
  hideFull: boolean
  evOnly: boolean
  preferredNavApp: "google" | "waze" | "apple"
  parkedCar: ParkedCarSession | null
  isParkedPassOpen: boolean
  isParkedCaptureOpen: boolean

  setDestination: (dest: Destination | null) => void
  setSelectedCarpark: (cp: CarparkWithDistance | null) => void
  setCarparks: (carparks: CarparkWithDistance[]) => void
  setIsLoading: (v: boolean) => void
  setIsSearching: (v: boolean) => void
  setIsRefreshing: (v: boolean) => void
  setError: (err: string | null) => void
  setMapView: (view: MapViewState) => void
  setUserLocation: (loc: UserLocation | null) => void
  setLocationPermission: (status: LocationPermission) => void
  toggleFavorite: (carparkNo: string) => void
  setFavorites: (favorites: string[]) => void
  setSearchQuery: (q: string) => void
  setArrivalTime: (time: string | null) => void
  setDayTypeOverride: (dayType: DayTypeOverride) => void
  setParkingDurationMinutes: (minutes: number) => void
  setSortBy: (sortBy: CarparkSortBy) => void
  setHideFull: (hideFull: boolean) => void
  setEvOnly: (evOnly: boolean) => void
  setPreferredNavApp: (app: "google" | "waze" | "apple") => void
  clearDestination: () => void
  setParkedCar: (session: ParkedCarSession | null) => void
  adjustParkedTime: (deltaMinutes: number) => void
  clearParkedCar: () => void
  setIsParkedPassOpen: (open: boolean) => void
  setIsParkedCaptureOpen: (open: boolean) => void
}

export const useParkingStore = create<ParkingStore>()(
  persist(
    (set, get) => ({
  destination: null,
  selectedCarpark: null,
  carparks: [],
  isLoading: false,
  isSearching: false,
  isRefreshing: false,
  error: null,
  mapView: {
    latitude: 1.3521,
    longitude: 103.8198,
    zoom: 11,
  },
  userLocation: null,
  locationPermission: "prompt",
  favorites: [],
  searchQuery: "",
  arrivalTime: null,
  dayTypeOverride: "auto",
  parkingDurationMinutes: 120,
  sortBy: "smart",
  hideFull: false,
  evOnly: false,
  preferredNavApp: "google",

  setDestination: (dest) => set({ destination: dest, selectedCarpark: null }),
  setSelectedCarpark: (cp) => {
    if (cp) {
      trackEvent("carpark_selected", {
        carparkNo: cp.carparkNo,
        agency: cp.agency,
        lotsAvailable: cp.lotsAvailable,
        distanceKm: cp.distance,
      })
    }
    set({ selectedCarpark: cp })
  },
  setCarparks: (carparks) => set({ carparks }),
  setIsLoading: (v) => set({ isLoading: v }),
  setIsSearching: (v) => set({ isSearching: v }),
  setIsRefreshing: (v) => set({ isRefreshing: v }),
  setError: (err) => set({ error: err }),
  setMapView: (view) => set({ mapView: view }),
  setUserLocation: (loc) => set({ userLocation: loc }),
  setLocationPermission: (status) => set({ locationPermission: status }),
  setArrivalTime: (time) => {
    const { carparks, selectedCarpark, parkingDurationMinutes, dayTypeOverride } = get()
    const arrDate = time ? new Date(time) : getNowInSgt()
    const updatedCarparks = enrichCarparksWithRates(
      carparks,
      arrDate,
      parkingDurationMinutes,
      dayTypeOverride,
    )
    const updatedSelected = selectedCarpark
      ? updatedCarparks.find((c) => c.carparkNo === selectedCarpark.carparkNo) ?? null
      : null
    set({
      arrivalTime: time,
      carparks: updatedCarparks,
      selectedCarpark: updatedSelected,
    })
  },
  setDayTypeOverride: (dayType) => {
    const { carparks, selectedCarpark, arrivalTime, parkingDurationMinutes } = get()
    const arrDate = arrivalTime ? new Date(arrivalTime) : getNowInSgt()
    const updatedCarparks = enrichCarparksWithRates(
      carparks,
      arrDate,
      parkingDurationMinutes,
      dayType,
    )
    const updatedSelected = selectedCarpark
      ? updatedCarparks.find((c) => c.carparkNo === selectedCarpark.carparkNo) ?? null
      : null
    set({
      dayTypeOverride: dayType,
      carparks: updatedCarparks,
      selectedCarpark: updatedSelected,
    })
  },
  setParkingDurationMinutes: (minutes) => {
    const { carparks, selectedCarpark, arrivalTime, dayTypeOverride } = get()
    const arrDate = arrivalTime ? new Date(arrivalTime) : getNowInSgt()
    const updatedCarparks = enrichCarparksWithRates(
      carparks,
      arrDate,
      minutes,
      dayTypeOverride,
    )
    const updatedSelected = selectedCarpark
      ? updatedCarparks.find((c) => c.carparkNo === selectedCarpark.carparkNo) ?? null
      : null
    set({
      parkingDurationMinutes: minutes,
      carparks: updatedCarparks,
      selectedCarpark: updatedSelected,
    })
  },
  setSortBy: (sortBy) => set({ sortBy }),
  setHideFull: (hideFull) => set({ hideFull }),
  setEvOnly: (evOnly) => set({ evOnly }),
  setPreferredNavApp: (app) => set({ preferredNavApp: app }),
  toggleFavorite: (carparkNo) => {
    const user = useAuthStore.getState().user
    if (!user) {
      useAuthStore.getState().signInWithGoogle()
      return
    }

    // Drop the second (and any subsequent) tap on the same carpark while
    // an earlier mutation is still in flight. The in-flight flag is
    // released in `.finally()` below.
    if (inFlightFavorites.has(carparkNo)) return
    inFlightFavorites.add(carparkNo)

    const wasFavorite = get().favorites.includes(carparkNo)
    set((s) => ({
      favorites: wasFavorite
        ? s.favorites.filter((n) => n !== carparkNo)
        : [...s.favorites, carparkNo],
    }))

    const mutation = wasFavorite
      ? removeFavorite(user.id, carparkNo)
      : addFavorite(user.id, carparkNo)

    mutation
      .catch(() => {
        set((s) => ({
          favorites: wasFavorite
            ? [...s.favorites, carparkNo]
            : s.favorites.filter((n) => n !== carparkNo),
          error: "Couldn't update favourites. Please try again.",
        }))
      })
      .finally(() => inFlightFavorites.delete(carparkNo))
  },
  setFavorites: (favorites) => set({ favorites }),
  setSearchQuery: (q) => set({ searchQuery: q }),
  parkedCar: null,
  isParkedPassOpen: false,
  isParkedCaptureOpen: false,
  setParkedCar: (session) => {
    if (session) {
      trackEvent("carpark_saved_parked", {
        carparkNo: session.carparkNo,
        deck: session.deck,
      })
    }
    set({ parkedCar: session })
  },
  adjustParkedTime: (deltaMinutes) => {
    const current = get().parkedCar
    if (!current) return
    const nextMs = Math.min(
      Date.now(),
      new Date(current.parkedAt).getTime() + deltaMinutes * 60_000,
    )
    set({
      parkedCar: {
        ...current,
        parkedAt: new Date(nextMs).toISOString(),
      },
    })
  },
  clearParkedCar: () => {
    trackEvent("carpark_ended_parked")
    set({ parkedCar: null, isParkedPassOpen: false })
  },
  setIsParkedPassOpen: (open) => set({ isParkedPassOpen: open }),
  setIsParkedCaptureOpen: (open) => set({ isParkedCaptureOpen: open }),
  clearDestination: () =>
    set({
      destination: null,
      selectedCarpark: null,
      carparks: [],
      searchQuery: "",
      error: null,
    }),
    }),
    {
      name: "parkwhere-session",
      storage: createJSONStorage(() => safeStorage),
      partialize: (state) => ({
        parkedCar: state.parkedCar,
        preferredNavApp: state.preferredNavApp,
      }),
    },
  ),
)
