const DISPLAY_TIME_ZONE = 'Asia/Kolkata'

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/

function formatUtcCalendarDate(year: number, month: number, day: number): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

/** Formats a date-only ISO value (`yyyy-MM-dd`) without shifting the calendar day. */
export function formatDate(isoDate: string): string {
  const match = DATE_ONLY.exec(isoDate)
  if (!match) {
    return isoDate
  }
  return formatUtcCalendarDate(Number(match[1]), Number(match[2]), Number(match[3]))
}

/** Formats an ISO-8601 timestamp in Asia/Kolkata as `Dec 18, 2026 5:53 PM`. */
export function formatDateTime(isoTimestamp: string): string {
  const date = new Date(isoTimestamp)
  if (Number.isNaN(date.getTime())) {
    return isoTimestamp
  }
  const datePart = new Intl.DateTimeFormat('en-US', {
    timeZone: DISPLAY_TIME_ZONE,
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
  const timePart = new Intl.DateTimeFormat('en-US', {
    timeZone: DISPLAY_TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)
  return `${datePart} ${timePart}`
}
