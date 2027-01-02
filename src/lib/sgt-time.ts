/**
 * Singapore Time (SGT, Asia/Singapore, UTC+8) helpers.
 *
 * Ensures that parking rate evaluations and displayed schedules always reflect
 * Singapore wall-clock time regardless of the user's browser or OS timezone.
 */

export function getNowInSgt(referenceDate: Date = new Date()): Date {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Singapore",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(referenceDate)

  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0)

  const hour = get("hour") === 24 ? 0 : get("hour")
  return new Date(
    get("year"),
    get("month") - 1,
    get("day"),
    hour,
    get("minute"),
    get("second"),
  )
}

export function formatSgtTime(date: Date): string {
  return date.toLocaleTimeString("en-SG", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
}

export function formatIsoToSgtTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-SG", {
    timeZone: "Asia/Singapore",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
}
