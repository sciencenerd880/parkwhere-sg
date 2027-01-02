import { useCallback } from "react"
import { useParkingStore } from "@/store/useParkingStore"
import { fetchAllLtaCarparks } from "@/lib/lta-api"
import { mapToCarparkWithDistance } from "@/lib/carpark-utils"
import {
  attachEvChargingToCarparks,
  fetchNearbyEvStations,
} from "@/lib/ev-charging"
import { getNowInSgt } from "@/lib/sgt-time"

export function useNearbyCarparks() {
  const destination = useParkingStore((s) => s.destination)
  const setCarparks = useParkingStore((s) => s.setCarparks)
  const setIsLoading = useParkingStore((s) => s.setIsLoading)
  const setError = useParkingStore((s) => s.setError)
  const setSelectedCarpark = useParkingStore((s) => s.setSelectedCarpark)

  const loadNearbyCarparks = useCallback(
    async (options?: { silent?: boolean }) => {
      if (!destination) return
      const silent = Boolean(options?.silent)

      if (!silent) {
        setIsLoading(true)
        setError(null)
        setSelectedCarpark(null)
      }

      try {
        const [allCarparks, evData] = await Promise.all([
          fetchAllLtaCarparks(),
          fetchNearbyEvStations(destination.lat, destination.lng, 1.2),
        ])

        const {
          arrivalTime,
          parkingDurationMinutes,
          dayTypeOverride,
          selectedCarpark,
        } = useParkingStore.getState()
        const arrDate = arrivalTime ? new Date(arrivalTime) : getNowInSgt()
        const nearby = mapToCarparkWithDistance(
          allCarparks,
          destination.lat,
          destination.lng,
          arrDate,
          parkingDurationMinutes,
          dayTypeOverride,
        )
        const withEv = attachEvChargingToCarparks(
          nearby,
          evData.stations,
          evData.lastUpdated,
        )
        setCarparks(withEv)

        // Preserve and refresh the currently selected carpark during silent polling
        if (silent && selectedCarpark) {
          const refreshedSelected = withEv.find(
            (c) => c.carparkNo === selectedCarpark.carparkNo,
          )
          if (refreshedSelected) {
            setSelectedCarpark(refreshedSelected)
          }
        }
      } catch (err) {
        if (!silent) {
          setError(
            err instanceof Error ? err.message : "Failed to load parking data",
          )
          setCarparks([])
        }
      } finally {
        if (!silent) {
          setIsLoading(false)
        }
      }
    },
    [destination, setCarparks, setIsLoading, setError, setSelectedCarpark],
  )

  return { loadNearbyCarparks }
}
