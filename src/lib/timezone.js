import { parse, format } from "date-fns";
import { fromZonedTime } from "date-fns-tz";

// The creator's timezone.
// This is Eastern Time, including daylight-saving adjustments.
const SCHEDULE_TIMEZONE = "America/New_York";

export function formatLocalTime(date, time) {
  if (!date || !time) return "";

  // Parse the event's date and time as wall-clock time.
  const parsed = parse(
    `${date} ${time}`,
    "yyyy-MM-dd h:mm a",
    new Date()
  );

  // Convert from the creator's timezone to an actual instant.
  const utcDate = fromZonedTime(parsed, SCHEDULE_TIMEZONE);

  // format() uses the visitor's browser-local timezone.
  return format(utcDate, "h:mm a");
}