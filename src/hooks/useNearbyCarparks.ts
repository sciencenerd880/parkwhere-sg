import { useCallback } from "react"
import { useParkingStore } from "@/store/useParkingStore"
import { fetchAllLtaCarparks } from "@/lib/lta-api"
import { mapToCarparkWithDistance } from "@/lib/carpark-utils"
import { getNowInSgt } from "@/lib/sgt-time"

export function useNearbyCarparks() {
  const destination = useParkingStore((s) => s.destination)
  const setCarparks = useParkingStore((s) => s.setCarparks)
  const setIsLoading = useParkingStore((s) => s.setIsLoading)
  const setError = useParkingStore((s) => s.setError)
  const setSelectedCarpark = useParkingStore((s) => s.setSelectedCarpark)

  const loadNearbyCarparks = useCallback(async () => {
    if (!destination) return

    setIsLoading(true)
    setError(null)
    setSelectedCarpark(null)

    try {
      const allCarparks = await fetchAllLtaCarparks()
      const { arrivalTime, parkingDurationMinutes, dayTypeOverride } =
        useParkingStore.getState()
      const arrDate = arrivalTime ? new Date(arrivalTime) : getNowInSgt()
      const nearby = mapToCarparkWithDistance(
        allCarparks,
        destination.lat,
        destination.lng,
        arrDate,
        parkingDurationMinutes,
        dayTypeOverride,
      )
      setCarparks(nearby)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load parking data",
      )
      setCarparks([])
    } finally {
      setIsLoading(false)
    }
  }, [destination, setCarparks, setIsLoading, setError, setSelectedCarpark])

  return { loadNearbyCarparks }
}
